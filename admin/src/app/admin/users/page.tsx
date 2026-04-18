'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/useUIStore';
import toast from 'react-hot-toast';
import { 
  Box, Typography, Card, Table, TableBody, TableCell, 
  TableHead, TableRow, Avatar, Chip, IconButton, Button,
  TextField, InputAdornment, Tooltip, TablePagination
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import BlockIcon from '@mui/icons-material/Block';
import CheckCircleOutlinedIcon from '@mui/icons-material/CheckCircleOutlined';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MailOutlinedIcon from '@mui/icons-material/MailOutlined';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

export default function UsersPage() {
  const [users, setUsers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [total, setTotal] = useState(0);
  const { token } = useAuthStore();
  const { startRequest, endRequest } = useUIStore();

  useEffect(() => {
    fetchUsers();
  }, [token, page, rowsPerPage]);

  const fetchUsers = async () => {
    try {
      startRequest();
      setLoading(true);
      const response = await axios.get(`${API_URL}/admin/users`, {
        params: {
          page: page + 1,
          limit: rowsPerPage,
          search: search 
        },
        headers: { Authorization: `Bearer ${token}` }
      });
      setUsers(response.data.users);
      setTotal(response.data.total);
    } catch (err) {
      toast.error('Failed to load user directory.');
    } finally {
      setLoading(false);
      endRequest();
    }
  };

  const handleChangePage = (_: any, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleToggleStatus = async (id: string, currentStatus: boolean, role: string) => {
    if (role === 'admin') {
      toast.error('Administrative status is permanent.');
      return;
    }

    const action = currentStatus ? 'Deactivating' : 'Activating';
    const loadingToast = toast.loading(`${action} client account...`);
    startRequest();

    try {
      await axios.patch(`${API_URL}/admin/users/${id}/toggle-status`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      toast.success(`Client account ${currentStatus ? 'deactivated' : 'activated'}.`, { id: loadingToast });
      fetchUsers();
    } catch (err) {
      toast.error('Failed to update account status.', { id: loadingToast });
    } finally {
      endRequest();
    }
  };

  const filteredUsers = users.filter(u => 
    u.firstName.toLowerCase().includes(search.toLowerCase()) || 
    u.lastName.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
      {/* Page Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box>
          <Typography variant="h6" sx={{ fontSize: '18px', fontWeight: 600, color: 'text.primary' }}>Client Directory</Typography>
          <Typography variant="body2" sx={{ fontSize: '11px', color: 'text.secondary', fontStyle: 'italic' }}>Managing the gilded family of Velvet &amp; Gilt.</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <TextField 
            placeholder="Search clients..."
            size="small"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{ 
              width: 240, 
              '& .MuiInputBase-root': { height: 32, fontSize: '12px', bgcolor: 'background.paper' } 
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ fontSize: 16, color: 'text.disabled' }} />
                  </InputAdornment>
                ),
              }
            }}
          />
        </Box>
      </Box>

      {/* Users Table */}
      <Card sx={{ borderRadius: 2, overflow: 'hidden', border: '1px solid', borderColor: 'divider', boxShadow: 'none' }}>
        <Table size="small" sx={{ '& .MuiTableCell-root': { py: 1.5, px: 2, borderBottom: '1px solid', borderColor: 'divider' } }}>
          <TableHead sx={{ bgcolor: 'action.hover' }}>
            <TableRow>
              <TableCell sx={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', color: 'text.secondary' }}>Client</TableCell>
              <TableCell sx={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', color: 'text.secondary' }}>Role</TableCell>
              <TableCell sx={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', color: 'text.secondary' }}>Contact</TableCell>
              <TableCell sx={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', color: 'text.secondary' }}>Joined</TableCell>
              <TableCell sx={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', color: 'text.secondary' }}>Status</TableCell>
              <TableCell align="right" sx={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase', color: 'text.secondary' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>Retrieving directory...</Typography>
                </TableCell>
              </TableRow>
            ) : filteredUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 8 }}>
                  <Typography variant="body2" sx={{ fontSize: '12px', color: 'text.secondary' }}>No clients found matching your search.</Typography>
                </TableCell>
              </TableRow>
            ) : filteredUsers.map((user) => (
              <TableRow key={user._id} sx={{ '&:hover': { bgcolor: 'action.hover' } }}>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <Avatar 
                      src={user.image} 
                      sx={{ width: 32, height: 32, borderRadius: 1.5, bgcolor: 'primary.light', color: 'primary.dark', fontSize: '12px', fontWeight: 600 }}
                    >
                      {user.firstName[0]}{user.lastName[0]}
                    </Avatar>
                    <Box>
                      <Typography sx={{ fontSize: '12px', fontWeight: 600 }}>{user.firstName} {user.lastName}</Typography>
                      <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>@{user.username}</Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip 
                    label={user.role} 
                    size="small" 
                    sx={{ 
                      height: 18, 
                      fontSize: '9px', 
                      fontWeight: 600, 
                      textTransform: 'uppercase',
                      bgcolor: user.role === 'admin' ? '#EEEDFE' : 'transparent',
                      color: user.role === 'admin' ? '#534AB7' : 'text.secondary',
                      border: user.role === 'admin' ? 'none' : '1px solid',
                      borderColor: 'divider'
                    }} 
                  />
                </TableCell>
                <TableCell>
                   <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: 'text.secondary' }}>
                      <MailOutlinedIcon sx={{ fontSize: 12 }} />
                      <Typography sx={{ fontSize: '11px' }}>{user.email}</Typography>
                   </Box>
                </TableCell>
                <TableCell sx={{ fontSize: '11px', color: 'text.secondary' }}>
                  {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </TableCell>
                <TableCell>
                  <Chip 
                    label={user.isActive ? 'Active' : 'Inactive'} 
                    size="small" 
                    sx={{ 
                      height: 18, 
                      fontSize: '9px', 
                      fontWeight: 600,
                      bgcolor: user.isActive ? '#EAF3DE' : '#FCEBEB',
                      color: user.isActive ? '#3B6D11' : '#A32D2D'
                    }} 
                  />
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 0.5 }}>
                    <Tooltip title={user.isActive ? 'Deactivate' : 'Activate'}>
                      <IconButton 
                        size="small" 
                        onClick={() => handleToggleStatus(user._id, user.isActive, user.role)}
                        disabled={user.role === 'admin'}
                        sx={{ color: user.isActive ? 'error.main' : 'success.main', opacity: user.role === 'admin' ? 0.3 : 1 }}
                      >
                        {user.isActive ? <BlockIcon sx={{ fontSize: 16 }} /> : <CheckCircleOutlinedIcon sx={{ fontSize: 16 }} />}
                      </IconButton>
                    </Tooltip>
                    <IconButton size="small">
                      <MoreVertIcon sx={{ fontSize: 16 }} />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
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
            '& .MuiTablePagination-select': {
              fontSize: '11px'
            }
          }}
        />
      </Card>
    </Box>
  );
}
