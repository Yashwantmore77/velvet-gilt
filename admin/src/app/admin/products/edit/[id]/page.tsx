'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'next/navigation';
import { useAuthStore } from '@/store/useAuthStore';
import { Box, Typography } from '@mui/material';
import ProductForm from '@/components/ProductForm';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function EditProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { token } = useAuthStore();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await axios.get(`${API_URL}/products/admin/list`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        const found = response.data.products.find((p: any) => p._id === id);
        if (found) {
          // Normalize for form
          setProduct({
            ...found,
            category: found.category?._id || ''
          });
        }
      } catch (err) {
        console.error('Failed to fetch product for editing');
      } finally {
        setLoading(false);
      }
    };

    if (id && token) fetchProduct();
  }, [id, token]);

  if (loading) {
    return (
      <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
        <Typography variant="body2" sx={{ color: 'text.secondary', fontWeight: 500 }}>Loading product...</Typography>
      </Box>
    );
  }

  if (!product) {
    return (
      <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
        <Typography variant="body2" sx={{ color: 'error.main', fontWeight: 500 }}>Product not found.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <ProductForm productId={id as string} initialData={product} />
    </Box>
  );
}
