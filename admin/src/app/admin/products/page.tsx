'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/useUIStore';
import Link from 'next/link';
import {
  Box, Typography, Button, Card,
  Table, TableHead, TableBody, TableRow, TableCell,
  Chip, TablePagination
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function ProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const { token } = useAuthStore();
  const { startRequest, endRequest } = useUIStore();

  useEffect(() => {
    fetchProducts();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage]);

  const fetchProducts = async () => {
    try {
      startRequest();
      setLoading(true);
      const response = await axios.get(`${API_URL}/products/admin/list`, {
        params: { page: page + 1, limit: rowsPerPage },
        headers: { Authorization: `Bearer ${token}` }
      });
      setProducts(response.data.products);
      setTotal(response.data.total);
    } catch (err: any) {
      console.error(err);
    } finally {
      setLoading(false);
      endRequest();
    }
  };

  const handleChangePage = (_: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const toggleStatus = async (id: string, currentStatus: string) => {
    try {
      const newStatus = currentStatus === 'active' ? 'draft' : 'active';
      await axios.put(`${API_URL}/products/${id}`, { status: newStatus }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      fetchProducts();
    } catch {
      alert('Failed to update status');
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontSize: '16px', fontWeight: 500 }}>Products Catalog</Typography>
        <Button
          component={Link}
          href="/admin/products/new"
          variant="contained"
          size="small"
          startIcon={<AddIcon sx={{ fontSize: 16 }} />}
          sx={{ fontSize: '11px', px: 1.5, py: 0.75, boxShadow: 'none' }}
        >
          Add Product
        </Button>
      </Box>

      <Card sx={{ width: '100%' }}>
        {loading ? (
          <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
            <Typography variant="body2" color="text.secondary">Loading catalog...</Typography>
          </Box>
        ) : (
          <>
            <Table size="small" sx={{ '& .MuiTableCell-root': { py: 1, px: 2 } }}>
              <TableHead>
                <TableRow>
                  <TableCell>Product</TableCell>
                  <TableCell>Category</TableCell>
                  <TableCell>Price</TableCell>
                  <TableCell>Stock</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {products.map((product) => (
                  <TableRow key={product._id} hover>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ width: 32, height: 32, borderRadius: 1, bgcolor: 'action.hover', overflow: 'hidden', flexShrink: 0 }}>
                          <img src={product.imageUrl} alt={product.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </Box>
                        <Box>
                          <Typography sx={{ fontWeight: 500, fontSize: '11px', maxWidth: 150, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {product.title}
                          </Typography>
                          <Typography sx={{ fontSize: '9px', color: 'text.secondary', fontFamily: 'monospace' }}>
                            {product.slug}
                          </Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '11px' }}>
                      {product.category?.name || 'Uncategorized'}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 500, fontSize: '11px' }}>
                      ₹{product.price.toLocaleString()}
                    </TableCell>
                    <TableCell sx={{ fontSize: '11px' }}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 500, color: product.stock < 10 ? '#A32D2D' : 'text.primary' }}>
                        {product.stock}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      <Box component="span" onClick={() => toggleStatus(product._id, product.status)} sx={{ cursor: 'pointer' }}>
                        <Chip
                          label={product.status}
                          size="small"
                          sx={{
                            height: 18,
                            fontSize: '9px',
                            fontWeight: 500,
                            bgcolor: product.status === 'active' ? '#EAF3DE' : product.status === 'archived' ? '#FCEBEB' : '#FAEEDA',
                            color: product.status === 'active' ? '#3B6D11' : product.status === 'archived' ? '#A32D2D' : '#854F0B',
                            '&:hover': { opacity: 0.8 }
                          }}
                        />
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Typography component={Link} href={`/admin/products/edit/${product._id}`} sx={{ fontSize: '10px', color: 'primary.dark', mr: 1.5, textDecoration: 'none', '&:hover': { textDecoration: 'underline' } }}>
                        Edit
                      </Typography>
                      <Typography component="span" sx={{ fontSize: '10px', color: '#A32D2D', cursor: 'pointer', '&:hover': { textDecoration: 'underline' } }}>
                        Delete
                      </Typography>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <TablePagination
              rowsPerPageOptions={[10, 25, 50]}
              component="div"
              count={total}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{
                borderTop: '1px solid',
                borderColor: 'divider',
                '& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows': {
                  fontSize: '11px',
                  color: 'text.secondary'
                },
                '& .MuiTablePagination-select': { fontSize: '11px' }
              }}
            />
          </>
        )}
      </Card>
    </Box>
  );
}
