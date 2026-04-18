'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import { useRouter } from 'next/navigation';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { Box, Typography, Button, Card, TextField, MenuItem, Select, RadioGroup, FormControlLabel, Radio, InputAdornment } from '@mui/material';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const ProductSchema = Yup.object().shape({
  title: Yup.string().required('Title is required'),
  slug: Yup.string().required('Slug is required'),
  description: Yup.string().required('Description is required'),
  price: Yup.number().min(0, 'Price must be positive').required('Price is required'),
  category: Yup.string().required('Category is required'),
  imageUrl: Yup.string().url('Invalid URL format').required('Image URL is required'),
  stock: Yup.number().min(0).default(50),
  status: Yup.string().oneOf(['active', 'draft', 'archived']).default('active'),
});

interface ProductFormProps {
  productId?: string;
  initialData?: any;
}

export default function ProductForm({ productId, initialData }: ProductFormProps) {
  const [categories, setCategories] = useState<any[]>([]);
  const { token } = useAuthStore();
  const router = useRouter();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await axios.get(`${API_URL}/categories`);
        setCategories(response.data.categories);
      } catch (err) {
        toast.error('Failed to load categories.');
      }
    };
    fetchCategories();
  }, []);

  return (
    <Box sx={{ p: 2 }}>
      <Card sx={{ p: 2, maxWidth: 'md', width: '100%' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2, pb: 1.5, borderBottom: '1px solid', borderColor: 'divider' }}>
          <Typography variant="subtitle2" sx={{ fontSize: '14px', fontWeight: 600 }}>
            {productId ? 'Edit Product' : 'Create New Product'}
          </Typography>
        </Box>

        <Formik
          initialValues={{
            title: initialData?.title || '',
            slug: initialData?.slug || '',
            description: initialData?.description || '',
            price: initialData?.price || 0,
            category: initialData?.category?._id || initialData?.category || '',
            imageUrl: initialData?.imageUrl || '',
            stock: initialData?.stock || 50,
            status: initialData?.status || 'active',
          }}
          validationSchema={ProductSchema}
          enableReinitialize
          onSubmit={async (values) => {
            const loadingToast = toast.loading('Saving product...');
            try {
              if (productId) {
                await axios.put(`${API_URL}/products/${productId}`, values, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Product updated successfully.', { id: loadingToast });
              } else {
                await axios.post(`${API_URL}/products`, values, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Product created successfully.', { id: loadingToast });
              }
              router.push('/admin/products');
            } catch (err) {
              toast.error('Failed to save product.', { id: loadingToast });
            }
          }}
        >
          {({ errors, touched, setFieldValue, values, handleChange }) => (
            <Form>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: 1.5 }}>
                  <Box>
                    <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Product Title</Typography>
                    <TextField
                      name="title"
                      value={values.title}
                      fullWidth
                      size="small"
                      variant="outlined"
                      error={Boolean(errors.title && touched.title)}
                      onChange={(e) => {
                        handleChange(e);
                        if (!productId) {
                          setFieldValue('slug', e.target.value.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''));
                        }
                      }}
                      slotProps={{ input: { sx: { fontSize: '11px', py: 0 } } }}
                    />
                    <ErrorMessage name="title" component="div" className="text-[9px] text-[#A32D2D] mt-[2px]" />
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>URL Slug</Typography>
                    <TextField
                      name="slug"
                      value={values.slug}
                      onChange={handleChange}
                      fullWidth
                      size="small"
                      variant="outlined"
                      error={Boolean(errors.slug && touched.slug)}
                      slotProps={{ input: { sx: { fontSize: '11px', fontFamily: 'monospace', py: 0 } } }}
                    />
                    <ErrorMessage name="slug" component="div" className="text-[9px] text-[#A32D2D] mt-[2px]" />
                  </Box>

                  <Box sx={{ gridColumn: { sm: 'span 2' } }}>
                    <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Description</Typography>
                    <TextField
                      name="description"
                      value={values.description}
                      onChange={handleChange}
                      fullWidth
                      size="small"
                      variant="outlined"
                      multiline
                      rows={3}
                      error={Boolean(errors.description && touched.description)}
                      slotProps={{ input: { sx: { fontSize: '11px', py: 1 } } }}
                    />
                    <ErrorMessage name="description" component="div" className="text-[9px] text-[#A32D2D] mt-[2px]" />
                  </Box>
                </Box>

                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr 1fr' }, gap: 1.5, pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
                  <Box>
                    <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Price (INR)</Typography>
                    <TextField
                      name="price"
                      type="number"
                      value={values.price}
                      onChange={handleChange}
                      fullWidth
                      size="small"
                      variant="outlined"
                      error={Boolean(errors.price && touched.price)}
                      slotProps={{
                        input: {
                          sx: { fontSize: '11px', py: 0 },
                          startAdornment: (
                            <InputAdornment position="start">
                              <Typography sx={{ fontSize: '11px' }}>₹</Typography>
                            </InputAdornment>
                          ),
                        },
                      }}
                    />
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Category</Typography>
                    <Select
                      name="category"
                      value={values.category}
                      onChange={handleChange}
                      fullWidth
                      size="small"
                      displayEmpty
                      error={Boolean(errors.category && touched.category)}
                      sx={{ fontSize: '11px', '& .MuiSelect-select': { py: 1.15 } }}
                    >
                      <MenuItem value="" disabled sx={{ fontSize: '11px' }}>Select Category</MenuItem>
                      {categories.map((cat) => (
                        <MenuItem key={cat._id} value={cat._id} sx={{ fontSize: '11px' }}>{cat.name}</MenuItem>
                      ))}
                    </Select>
                    <ErrorMessage name="category" component="div" className="text-[9px] text-[#A32D2D] mt-[2px]" />
                  </Box>

                  <Box>
                    <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Stock Quantity</Typography>
                    <TextField
                      name="stock"
                      type="number"
                      value={values.stock}
                      onChange={handleChange}
                      fullWidth
                      size="small"
                      variant="outlined"
                      error={Boolean(errors.stock && touched.stock)}
                      slotProps={{ input: { sx: { fontSize: '11px', py: 0 } } }}
                    />
                  </Box>
                </Box>

                <Box sx={{ pt: 1, borderTop: '1px solid', borderColor: 'divider' }}>
                  <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Image URL</Typography>
                  <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                    <Box sx={{ flex: 1 }}>
                      <TextField
                        name="imageUrl"
                        value={values.imageUrl}
                        onChange={handleChange}
                        fullWidth
                        size="small"
                        variant="outlined"
                        error={Boolean(errors.imageUrl && touched.imageUrl)}
                        slotProps={{ input: { sx: { fontSize: '11px', py: 0 } } }}
                      />
                      <ErrorMessage name="imageUrl" component="div" className="text-[9px] text-[#A32D2D] mt-[2px]" />
                    </Box>
                    {values.imageUrl && (
                      <Box sx={{ width: 40, height: 40, borderRadius: 1, border: '1px solid', borderColor: 'divider', overflow: 'hidden', flexShrink: 0 }}>
                        <img src={values.imageUrl} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      </Box>
                    )}
                  </Box>
                </Box>

                <Box sx={{ pt: 1.5, borderTop: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>Status:</Typography>
                    <RadioGroup row name="status" value={values.status} onChange={handleChange}>
                      {['active', 'draft', 'archived'].map((s) => (
                        <FormControlLabel
                          key={s}
                          value={s}
                          control={<Radio size="small" sx={{ color: 'text.secondary', '&.Mui-checked': { color: 'primary.main' } }} />}
                          label={<Typography sx={{ fontSize: '10px', fontWeight: 500, color: 'text.primary', textTransform: 'capitalize' }}>{s}</Typography>}
                          sx={{ m: 0, mr: 1.5 }}
                        />
                      ))}
                    </RadioGroup>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button variant="outlined" color="inherit" onClick={() => router.back()} sx={{ fontSize: '11px', py: 0.75 }}>
                      Cancel
                    </Button>
                    <Button type="submit" variant="contained" sx={{ fontSize: '11px', py: 0.75, boxShadow: 'none' }}>
                      Save Product
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Form>
          )}
        </Formik>
      </Card>
    </Box>
  );
}
