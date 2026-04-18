'use client';

import { useState, useEffect, ChangeEvent } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import CloudModal from '@/components/CloudModal';
import { useUIStore } from '@/store/useUIStore';
import {
  Box, Typography, Button, Card, List, ListItem,
  Chip, TextField, InputAdornment, TablePagination
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const CategorySchema = Yup.object().shape({
  name: Yup.string().required('Category name is required'),
  slug: Yup.string().required('Slug is required'),
  description: Yup.string().max(200, 'Max 200 chars'),
  icon: Yup.string().required('Icon is required'),
});

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState<any>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const { token } = useAuthStore();
  const { startRequest, endRequest } = useUIStore();

  useEffect(() => {
    fetchCategories();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, rowsPerPage]);

  const fetchCategories = async () => {
    try {
      startRequest();
      setLoading(true);
      const response = await axios.get(`${API_URL}/categories`, {
        params: { page: page + 1, limit: rowsPerPage }
      });
      setCategories(response.data.categories);
      setTotal(response.data.total);
    } catch {
      toast.error('Failed to load categories.');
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

  const handleOpenModal = (cat: any = null) => {
    setEditingCategory(cat);
    setModalOpen(true);
  };

  const handleDelete = async (id: string, type: string) => {
    if (type === 'system') {
      toast.error('System categories cannot be deleted.');
      return;
    }
    if (confirm('Are you sure you want to delete this category?')) {
      const loadingToast = toast.loading('Deleting category...');
      try {
        await axios.delete(`${API_URL}/categories/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        toast.success('Category deleted.', { id: loadingToast });
        fetchCategories();
      } catch {
        toast.error('Failed to delete category.', { id: loadingToast });
      }
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h6" sx={{ fontSize: '16px', fontWeight: 500 }}>
          Top Categories
        </Typography>
        <Button
          onClick={() => handleOpenModal()}
          variant="contained"
          size="small"
          startIcon={<AddIcon sx={{ fontSize: 16 }} />}
          sx={{ fontSize: '11px', px: 1.5, py: 0.75, boxShadow: 'none' }}
        >
          New Category
        </Button>
      </Box>

      {/* List */}
      <Card sx={{ width: '100%' }}>
        {loading ? (
          <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
            <Typography variant="body2" color="text.secondary">Loading categories...</Typography>
          </Box>
        ) : (
          <>
            <List disablePadding>
              {categories.map((cat, index) => (
                <ListItem
                  key={cat._id}
                  sx={{
                    py: 1,
                    px: 2,
                    borderBottom: index !== categories.length - 1 ? '1px solid' : 'none',
                    borderColor: 'divider',
                    display: 'flex',
                    gap: 1.5
                  }}
                >
                  <Box sx={{ width: 26, height: 26, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, bgcolor: 'primary.light', color: 'primary.dark', opacity: 0.9 }}>
                    <span className="material-symbols-outlined text-[12px]">{cat.icon}</span>
                  </Box>

                  <Box sx={{ flex: 1, minWidth: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Typography sx={{ fontSize: '11px', fontWeight: 500 }}>{cat.name}</Typography>
                      {cat.type === 'system' && (
                        <Chip label="SYS" size="small" sx={{ height: 16, fontSize: '9px', bgcolor: 'action.hover', color: 'text.secondary', fontWeight: 500 }} />
                      )}
                    </Box>
                    <Typography sx={{ fontSize: '9px', color: 'text.secondary', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: 300 }}>
                      {cat.description || cat.slug}
                    </Typography>
                  </Box>

                  <Box sx={{ display: 'flex', gap: 0.5, flexShrink: 0 }}>
                    <Typography
                      component="span"
                      onClick={() => handleOpenModal(cat)}
                      sx={{ fontSize: '10px', color: 'primary.dark', cursor: 'pointer', '&:hover': { textDecoration: 'underline' }, px: 0.5 }}
                    >
                      Edit
                    </Typography>
                    <Typography
                      component="span"
                      onClick={() => handleDelete(cat._id, cat.type)}
                      sx={{
                        fontSize: '10px',
                        color: '#A32D2D',
                        cursor: cat.type === 'system' ? 'not-allowed' : 'pointer',
                        opacity: cat.type === 'system' ? 0.3 : 1,
                        '&:hover': { textDecoration: cat.type === 'system' ? 'none' : 'underline' },
                        px: 0.5
                      }}
                    >
                      Delete
                    </Typography>
                  </Box>
                </ListItem>
              ))}
            </List>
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

      {/* Modal Form */}
      <CloudModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingCategory ? 'Edit Category' : 'New Category'}
      >
        <Formik
          initialValues={{
            name: editingCategory?.name || '',
            slug: editingCategory?.slug || '',
            description: editingCategory?.description || '',
            icon: editingCategory?.icon || 'category',
          }}
          validationSchema={CategorySchema}
          enableReinitialize
          onSubmit={async (values) => {
            const loadingToast = toast.loading('Saving...');
            try {
              if (editingCategory) {
                await axios.put(`${API_URL}/categories/${editingCategory._id}`, values, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Category updated.', { id: loadingToast });
              } else {
                await axios.post(`${API_URL}/categories`, values, {
                  headers: { Authorization: `Bearer ${token}` }
                });
                toast.success('Category created.', { id: loadingToast });
              }
              setModalOpen(false);
              fetchCategories();
            } catch {
              toast.error('Failed to save category.', { id: loadingToast });
            }
          }}
        >
          {({ errors, touched, setFieldValue, values, handleChange }) => (
            <Form>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box>
                  <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Category Name</Typography>
                  <TextField
                    name="name"
                    value={values.name}
                    fullWidth
                    size="small"
                    variant="outlined"
                    error={Boolean(errors.name && touched.name)}
                    onChange={(e) => {
                      handleChange(e);
                      if (!editingCategory) {
                        setFieldValue('slug', e.target.value.toLowerCase().replace(/ /g, '-').replace(/[^a-z0-9-]/g, ''));
                      }
                    }}
                    slotProps={{ input: { sx: { fontSize: '11px', py: 0 } } }}
                  />
                  <ErrorMessage name="name" component="div" className="text-[9px] text-[#A32D2D] mt-[2px]" />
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

                <Box>
                  <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Description</Typography>
                  <TextField
                    name="description"
                    value={values.description}
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    variant="outlined"
                    multiline
                    rows={2}
                    slotProps={{ input: { sx: { fontSize: '11px', py: 1 } } }}
                  />
                </Box>

                <Box>
                  <Typography sx={{ fontSize: '10px', color: 'text.secondary', mb: 0.5 }}>Material Icon</Typography>
                  <TextField
                    name="icon"
                    value={values.icon}
                    onChange={handleChange}
                    fullWidth
                    size="small"
                    variant="outlined"
                    error={Boolean(errors.icon && touched.icon)}
                    slotProps={{
                      input: {
                        sx: { fontSize: '11px', py: 0 },
                        startAdornment: (
                          <InputAdornment position="start">
                            <Box sx={{ width: 24, height: 24, borderRadius: 1, bgcolor: 'background.default', border: '1px solid', borderColor: 'divider', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                              <span className="material-symbols-outlined text-[14px] text-[#534AB7]">{values.icon}</span>
                            </Box>
                          </InputAdornment>
                        )
                      }
                    }}
                  />
                </Box>

                <Box sx={{ mt: 1 }}>
                  <Button type="submit" variant="contained" fullWidth sx={{ fontSize: '11px', py: 1, boxShadow: 'none' }}>
                    {editingCategory ? 'Save Changes' : 'Create Category'}
                  </Button>
                </Box>
              </Box>
            </Form>
          )}
        </Formik>
      </CloudModal>
    </Box>
  );
}
