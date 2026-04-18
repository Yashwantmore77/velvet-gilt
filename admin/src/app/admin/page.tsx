'use client';

import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuthStore } from '@/store/useAuthStore';
import { useUIStore } from '@/store/useUIStore';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, PieChart, Pie, Cell 
} from 'recharts';
import { Box, Typography, Card, Grid, Chip, Table, TableBody, TableCell, TableHead, TableRow, Avatar } from '@mui/material';
import PaymentsIcon from '@mui/icons-material/Payments';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CategoryIcon from '@mui/icons-material/Category';
import WarningIcon from '@mui/icons-material/Warning';
import SellIcon from '@mui/icons-material/Sell';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const trafficData = [
  { name: 'Organic', value: 38, color: '#7F77DD' },
  { name: 'Direct', value: 23, color: '#1D9E75' },
  { name: 'Social', value: 16, color: '#EF9F27' },
  { name: 'Paid', value: 12, color: '#D85A30' },
  { name: 'Other', value: 11, color: '#B4B2A9' },
];

export default function AdminDashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const { token } = useAuthStore();
  const { startRequest, endRequest } = useUIStore();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        startRequest();
        const response = await axios.get(`${API_URL}/admin/stats`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setData(response.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data');
      } finally {
        setLoading(false);
        endRequest();
      }
    };

    if (token) fetchStats();
  }, [token, startRequest, endRequest]);

  if (loading || !data) {
    return (
       <Box sx={{ p: 4, display: 'flex', justifyContent: 'center' }}>
          <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>Loading metrics...</Typography>
       </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.75 }}>
      
      {/* Range Bar */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.25 }}>
        <Typography sx={{ fontSize: '11px', color: 'text.secondary' }}>Period:</Typography>
        <Chip label="Today" size="small" sx={{ height: 20, fontSize: '10px', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }} />
        <Chip label="7 days" size="small" sx={{ height: 20, fontSize: '10px', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }} />
        <Chip label="30 days" size="small" sx={{ height: 20, fontSize: '10px', bgcolor: 'primary.light', color: 'primary.dark', border: '1px solid', borderColor: 'primary.light', borderRadius: 1.5, fontWeight: 500 }} />
        <Chip label="90 days" size="small" sx={{ height: 20, fontSize: '10px', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: 1.5 }} />
      </Box>

      {/* KPI Grid */}
      <Grid container spacing={1.25}>
        {/* Gross Revenue */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ p: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>Gross revenue</Typography>
              <Box sx={{ width: 24, height: 24, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#EEEDFE', color: '#534AB7' }}>
                <PaymentsIcon sx={{ fontSize: 14 }} />
              </Box>
            </Box>
            <Typography variant="h5" sx={{ fontSize: '20px', fontWeight: 500, mb: 0.5 }}>₹{data.kpis.revenue.value}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
               <Chip label="+18.3%" size="small" sx={{ height: 16, fontSize: '9px', fontWeight: 500, bgcolor: '#EAF3DE', color: '#3B6D11', borderRadius: 1 }} />
               <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>vs last period</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: 22, mt: 1 }}>
               {[40, 55, 50, 70, 65, 80, 100].map((h, i) => (
                 <Box key={i} sx={{ flex: 1, height: `${h}%`, bgcolor: i >= 5 ? '#7F77DD' : '#AFA9EC', borderTopLeftRadius: 2, borderTopRightRadius: 2 }} />
               ))}
            </Box>
          </Card>
        </Grid>

        {/* Total Orders */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ p: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>Total orders</Typography>
              <Box sx={{ width: 24, height: 24, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#E1F5EE', color: '#0F6E56' }}>
                <ShoppingBagIcon sx={{ fontSize: 14 }} />
              </Box>
            </Box>
            <Typography variant="h5" sx={{ fontSize: '20px', fontWeight: 500, mb: 0.5 }}>{data.kpis.orders.value}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
               <Chip label="+9.6%" size="small" sx={{ height: 16, fontSize: '9px', fontWeight: 500, bgcolor: '#EAF3DE', color: '#3B6D11', borderRadius: 1 }} />
               <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>vs last period</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: 22, mt: 1 }}>
               {[50, 60, 55, 75, 80, 90, 100].map((h, i) => (
                 <Box key={i} sx={{ flex: 1, height: `${h}%`, bgcolor: i >= 4 ? '#5DCAA5' : '#9FE1CB', borderTopLeftRadius: 2, borderTopRightRadius: 2, ...(i === 6 && { bgcolor: '#1D9E75' }) }} />
               ))}
            </Box>
          </Card>
        </Grid>

        {/* Total Products */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ p: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>Total products</Typography>
              <Box sx={{ width: 24, height: 24, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#FAEEDA', color: '#854F0B' }}>
                <Inventory2Icon sx={{ fontSize: 14 }} />
              </Box>
            </Box>
            <Typography variant="h5" sx={{ fontSize: '20px', fontWeight: 500, mb: 0.5 }}>{data.kpis.products.value}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
               <Chip label="-2.1%" size="small" sx={{ height: 16, fontSize: '9px', fontWeight: 500, bgcolor: '#FCEBEB', color: '#A32D2D', borderRadius: 1 }} />
               <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>vs last period</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: 22, mt: 1 }}>
               {[80, 85, 75, 70, 72, 65, 60].map((h, i) => (
                 <Box key={i} sx={{ flex: 1, height: `${h}%`, bgcolor: i >= 4 ? '#EF9F27' : '#FAC775', borderTopLeftRadius: 2, borderTopRightRadius: 2, ...(i === 6 && { bgcolor: '#BA7517' }) }} />
               ))}
            </Box>
          </Card>
        </Grid>

        {/* Total Categories */}
        <Grid size={{ xs: 12, sm: 6, md: 3 }}>
          <Card sx={{ p: 1.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>Total categories</Typography>
              <Box sx={{ width: 24, height: 24, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#FAECE7', color: '#993C1D' }}>
                <CategoryIcon sx={{ fontSize: 14 }} />
              </Box>
            </Box>
            <Typography variant="h5" sx={{ fontSize: '20px', fontWeight: 500, mb: 0.5 }}>{data.kpis.categories.value}</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
               <Chip label="+0.8%" size="small" sx={{ height: 16, fontSize: '9px', fontWeight: 500, bgcolor: '#EAF3DE', color: '#3B6D11', borderRadius: 1 }} />
               <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>vs last period</Typography>
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', gap: '2px', height: 22, mt: 1 }}>
               {[55, 60, 65, 70, 75, 80, 100].map((h, i) => (
                 <Box key={i} sx={{ flex: 1, height: `${h}%`, bgcolor: i >= 4 ? '#D85A30' : '#F5C4B3', borderTopLeftRadius: 2, borderTopRightRadius: 2, ...(i === 6 && { bgcolor: '#993C1D' }) }} />
               ))}
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Main Charts Row */}
      <Grid container spacing={1.25}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ p: 1.75, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
              <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>Revenue vs orders — last 30 days</Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ display: 'flex', gap: 1 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '10px', color: 'text.secondary' }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: 0.5, bgcolor: '#7F77DD' }} /> Revenue
                  </Box>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, fontSize: '10px', color: 'text.secondary' }}>
                    <Box sx={{ width: 8, height: 8, borderRadius: 0.5, bgcolor: '#1D9E75', opacity: 0.7 }} /> Orders
                  </Box>
                </Box>
                <Typography sx={{ fontSize: '10px', color: 'primary.dark', cursor: 'pointer' }}>Export</Typography>
              </Box>
            </Box>
            <Box sx={{ height: 160, width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[
                  { day: 'Mon', rev: 4000 }, { day: 'Tue', rev: 3500 }, { day: 'Wed', rev: 6000 }, 
                  { day: 'Thu', rev: 4500 }, { day: 'Fri', rev: 8000 }, { day: 'Sat', rev: 7200 }, { day: 'Sun', rev: 9000 }
                ]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(0,0,0,0.04)" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 8, fill: '#999' }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 8, fill: '#999' }} />
                  <Tooltip contentStyle={{ fontSize: '10px', borderRadius: '4px' }} />
                  <Line type="monotone" dataKey="rev" stroke="#7F77DD" strokeWidth={1.5} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </Box>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 1.75, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
               <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>Traffic sources</Typography>
               <Typography sx={{ fontSize: '10px', color: 'primary.dark', cursor: 'pointer' }}>Details</Typography>
            </Box>
            <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center' }}>
               <Box sx={{ position: 'relative', width: 90, height: 90, flexShrink: 0 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={trafficData} innerRadius={30} outerRadius={45} dataKey="value" stroke="none" paddingAngle={2}>
                        {trafficData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
               </Box>
               <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.8, flex: 1, mt: 1 }}>
                 {trafficData.map((t) => (
                   <Box key={t.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: '10px', color: 'text.secondary' }}>
                      <Box sx={{ width: 7, height: 7, borderRadius: 0.5, bgcolor: t.color }} />
                      {t.name}
                      <Box sx={{ flex: 1, height: 2, borderRadius: 0.5, bgcolor: 'background.default', overflow: 'hidden', maxWidth: 50, ml: 1 }}>
                         <Box sx={{ height: '100%', borderRadius: 0.5, width: `${t.value}%`, bgcolor: t.color }} />
                      </Box>
                      <Typography sx={{ ml: 'auto', fontWeight: 500, color: 'text.primary', fontSize: '10px' }}>{t.value}%</Typography>
                   </Box>
                 ))}
               </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>

      {/* Orders and Alerts Row */}
      <Grid container spacing={1.25}>
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ p: 1.75, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
               <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>Recent orders</Typography>
               <Typography sx={{ fontSize: '10px', color: 'primary.dark', cursor: 'pointer' }}>View all</Typography>
            </Box>
            <Table size="small" sx={{ '& .MuiTableCell-root': { py: 1, px: 1, borderBottom: '1px solid', borderColor: 'divider' } }}>
              <TableHead>
                <TableRow>
                  <TableCell>Customer</TableCell>
                  <TableCell>Order</TableCell>
                  <TableCell>Amount</TableCell>
                  <TableCell>Status</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.recentOrders.map((order: any, i: number) => (
                  <TableRow key={i} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <Avatar sx={{ width: 24, height: 24, borderRadius: 1.5, fontSize: '9px', fontWeight: 500, bgcolor: '#EEEDFE', color: '#534AB7' }}>
                          {order.customer[0]}
                        </Avatar>
                        <Box>
                          <Typography sx={{ fontWeight: 500, fontSize: '11px' }}>{order.customer}</Typography>
                          <Typography sx={{ fontSize: '9px', color: 'text.secondary' }}>{order.city || 'Online'}</Typography>
                        </Box>
                      </Box>
                    </TableCell>
                    <TableCell sx={{ color: 'text.secondary', fontSize: '11px' }}>#{order.id.slice(-4)}</TableCell>
                    <TableCell sx={{ fontWeight: 500, fontSize: '11px' }}>₹{order.amount}</TableCell>
                    <TableCell>
                      <Chip 
                        label={order.status} 
                        size="small" 
                        sx={{ 
                          height: 18, 
                          fontSize: '9px', 
                          fontWeight: 500,
                          bgcolor: order.status === 'Delivered' ? '#EAF3DE' : order.status === 'Processing' ? '#FAEEDA' : order.status === 'Cancelled' ? '#FCEBEB' : '#EEEDFE',
                          color: order.status === 'Delivered' ? '#3B6D11' : order.status === 'Processing' ? '#854F0B' : order.status === 'Cancelled' ? '#A32D2D' : '#534AB7'
                        }} 
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </Grid>

        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 1.75, height: '100%' }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
               <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>Alerts & activity</Typography>
               <Typography sx={{ fontSize: '10px', color: 'primary.dark', cursor: 'pointer' }}>Clear all</Typography>
            </Box>
            
            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, p: 1, borderRadius: 1, mb: 0.75, bgcolor: '#FCEBEB' }}>
               <Box sx={{ width: 20, height: 20, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 0.25, flexShrink: 0, bgcolor: '#F09595', color: '#791F1F' }}>
                  <WarningIcon sx={{ fontSize: 12 }} />
               </Box>
               <Box>
                  <Typography sx={{ fontSize: '11px', fontWeight: 500, mb: 0.25, color: '#791F1F' }}>Failed Payments Detected</Typography>
                  <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>3 transactions failed in the last hour.</Typography>
                  <Typography sx={{ fontSize: '9px', color: 'text.disabled', mt: 0.25 }}>10 min ago</Typography>
               </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, p: 1, borderRadius: 1, mb: 0.75, bgcolor: '#FAEEDA' }}>
               <Box sx={{ width: 20, height: 20, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 0.25, flexShrink: 0, bgcolor: '#FAC775', color: '#633806' }}>
                  <Inventory2Icon sx={{ fontSize: 12 }} />
               </Box>
               <Box>
                  <Typography sx={{ fontSize: '11px', fontWeight: 500, mb: 0.25, color: '#633806' }}>Review pending products</Typography>
                  <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>2 new products need description updates.</Typography>
                  <Typography sx={{ fontSize: '9px', color: 'text.disabled', mt: 0.25 }}>35 min ago</Typography>
               </Box>
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, p: 1, borderRadius: 1, mb: 0.75, bgcolor: '#EEEDFE' }}>
               <Box sx={{ width: 20, height: 20, borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', mt: 0.25, flexShrink: 0, bgcolor: '#AFA9EC', color: '#3C3489' }}>
                  <SellIcon sx={{ fontSize: 12 }} />
               </Box>
               <Box>
                  <Typography sx={{ fontSize: '11px', fontWeight: 500, mb: 0.25, color: '#3C3489' }}>New Collection Live</Typography>
                  <Typography sx={{ fontSize: '10px', color: 'text.secondary' }}>The Midnight Soiree is now active.</Typography>
                  <Typography sx={{ fontSize: '9px', color: 'text.disabled', mt: 0.25 }}>2 hr ago</Typography>
               </Box>
            </Box>
          </Card>
        </Grid>
      </Grid>
      
    </Box>
  );
}
