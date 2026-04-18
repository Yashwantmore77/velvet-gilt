'use client';

import React, { useEffect, useRef } from 'react';
import { useAuthStore } from '@/store/useAuthStore';
import { useCartStore } from '@/store/useCartStore';
import { fetchUserCart, syncUserCart } from '@/lib/api';

export default function CartProvider({ children }: { children: React.ReactNode }) {
  const { isLoggedIn, user } = useAuthStore();
  const { items, setItems } = useCartStore();
  const initialSyncDone = useRef(false);

  // 1. Handle Initial Sync when user logs in
  useEffect(() => {
    async function performInitialSync() {
      if (isLoggedIn && user?.id && !initialSyncDone.current) {
        console.log(`CartProvider: Consolidating shopping bag for ${user.username}...`);
        try {
          const serverCarts = await fetchUserCart(user.id);
          const serverCart = serverCarts[0];
          
          if (serverCart) {
            const serverItems = serverCart.products.map((p) => ({
              id: `server-${p.id}`,
              productId: p.id.toString(),
              quantity: p.quantity,
            }));

            // Merge logic: local items priority
            const mergedItems = [...items];
            serverItems.forEach((sItem: any) => {
              if (!mergedItems.find(lItem => lItem.productId === sItem.productId)) {
                mergedItems.push(sItem);
              }
            });

            setItems(mergedItems);
            
            // Sync merged state back to server
            await syncUserCart(user.id, mergedItems.map(i => ({ 
              id: parseInt(i.productId), 
              quantity: i.quantity 
            })));
          }
          initialSyncDone.current = true;
        } catch (error) {
          console.error("CartProvider: Initial sync failed", error);
        }
      } else if (!isLoggedIn) {
        initialSyncDone.current = false;
      }
    }
    
    performInitialSync();
  }, [isLoggedIn, user, items, setItems]);

  // 2. Persist local changes to server during authenticated session
  useEffect(() => {
    if (isLoggedIn && user?.id && initialSyncDone.current) {
      // Small delay or debounce could be added here in production
      // Filter and map only artisanal products with numeric IDs for DummyJSON sync
      const products = items
        .filter(item => !isNaN(parseInt(item.productId)))
        .map(item => ({
          id: parseInt(item.productId),
          quantity: item.quantity
        }));
      
      if (products.length > 0) {
        syncUserCart(user.id, products).catch(err => {
          console.warn("CartProvider: Background sync failed", err);
        });
      }
    }
  }, [items, isLoggedIn, user]);

  return <>{children}</>;
}
