import { Metadata } from 'next';
import ProductCard from '@/components/ui/ProductCard';
import Pagination from '@/components/ui/Pagination';
import ShopFilters from '@/components/features/ShopFilters';
import ShopSorter from '@/components/features/ShopSorter';
import { fetchProducts } from '@/lib/api';
import { adaptManyToVelvet } from '@/lib/adapter';
import { Product as VelvetProduct } from '@/data/products';
import { Suspense } from 'react';
import SEOSchema from '@/components/ui/SEOSchema';

export const metadata: Metadata = {
  title: "Shop Luxury Catalog | Velvet & Gilt Curated Gift Hampers",
  description: "Explore our quintessential collection of luxury gift hampers. Bespoke gourmet selections, wellness retreats, and corporate gifting handcrafted in Mayfair, London. Next-day delivery available.",
};

const ITEMS_PER_PAGE = 12;

interface ShopCatalogProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function ShopCatalog(props: ShopCatalogProps) {
  const searchParams = await props.searchParams;
  
  // Parse URL State
  const pageStr = Array.isArray(searchParams.page) ? searchParams.page[0] : searchParams.page;
  const page = parseInt(pageStr || '1');
  const query = (Array.isArray(searchParams.q) ? searchParams.q[0] : searchParams.q) || '';
  const category = (Array.isArray(searchParams.category) ? searchParams.category[0] : searchParams.category) || '';
  const sortBy = (Array.isArray(searchParams.sortBy) ? searchParams.sortBy[0] : searchParams.sortBy) || '';
  const order = (Array.isArray(searchParams.order) ? searchParams.order[0] : searchParams.order) as 'asc' | 'desc' || 'asc';

  const skip = Math.max(0, (page - 1)) * ITEMS_PER_PAGE;

  // Fetch from the Core API Layer
  console.log('ShopCatalog: Fetching products...', { skip, query, category, sortBy, order });
  const data = await fetchProducts({
    skip,
    limit: ITEMS_PER_PAGE,
    search: query,
    category: category,
    sortBy,
    order
  });
  console.log('ShopCatalog: Fetch received.', { total: data.total, count: data.products?.length });

  // Convert to Premium Artisan Maps
  const displayProducts = adaptManyToVelvet(data.products || []);
  console.log('ShopCatalog: Adaptation complete.');
  
  const totalPages = Math.ceil((data.total || 0) / ITEMS_PER_PAGE);

  const breadcrumbs = [
    { name: 'Home', item: '/' },
    { name: 'Shop', item: '/shop' },
  ];
  if (category) {
    breadcrumbs.push({ name: category.charAt(0).toUpperCase() + category.slice(1), item: `/shop?category=${category}` });
  }

  return (
    <>
      <SEOSchema breadcrumbs={breadcrumbs} />
      <main className="max-w-[1440px] mx-auto px-12 py-16">
      {/* Header Section */}
      <header className="mb-16 relative">
        <span className="font-accent text-primary text-2xl mb-2 block">Curated Collections</span>
        <h1 className="font-headline text-5xl md:text-6xl text-on-background italic tracking-tight">The Hamper Edit</h1>
        <div className="absolute -right-4 top-0 opacity-10 hidden lg:block">
          <span className="material-symbols-outlined text-[12rem]">redeem</span>
        </div>
      </header>
      
      <div className="flex flex-col md:flex-row gap-16">
        {/* Sidebar Filter Component */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <Suspense fallback={<div className="h-64 bg-surface-container-low animate-pulse rounded-xl" />}>
            <ShopFilters />
          </Suspense>
        </aside>
        
        {/* Product Grid Area */}
        <div className="flex-1">
          {/* Sorting & Stats */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6 pb-8 border-b border-outline-variant/20">
            <p className="font-body text-sm text-on-surface-variant italic">
              Showing {skip + 1}–{Math.min(skip + ITEMS_PER_PAGE, data.total)} of {data.total} artisan objects
            </p>
            
            <Suspense fallback={<div className="h-10 w-48 bg-surface-container-low animate-pulse rounded-full" />}>
              <ShopSorter />
            </Suspense>
          </div>
          
          {/* 3-Column Grid */}
          {displayProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {displayProducts.map((product: VelvetProduct) => (
                <ProductCard 
                  key={product.id}
                  id={product.id}
                  title={product.title}
                  price={product.price}
                  imageUrl={product.imageUrl}
                  tag={product.badge}
                  altText={`${product.title} - Luxury Gift Hamper by Velvet & Gilt`}
                />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <span className="material-symbols-outlined text-outline text-6xl mb-4">search_off</span>
              <h3 className="font-headline text-2xl text-on-surface italic mb-2">No collections found</h3>
              <p className="font-body text-on-surface-variant">Try refining your concierge search terms.</p>
            </div>
          )}
          
          {/* Pagination Component */}
          {totalPages > 1 && (
            <Suspense fallback={<div className="h-10 w-48 bg-surface-container-low animate-pulse rounded-lg mx-auto" />}>
              <Pagination currentPage={page} totalPages={totalPages} />
            </Suspense>
          )}
        </div>
      </div>
    </main>
    </>
  );
}
