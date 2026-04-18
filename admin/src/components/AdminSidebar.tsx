'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Box, List, ListItem, ListItemButton, ListItemIcon, ListItemText, Typography, Chip, Avatar } from '@mui/material';
import GridViewIcon from '@mui/icons-material/GridView';
import InsightsIcon from '@mui/icons-material/Insights';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import Inventory2Icon from '@mui/icons-material/Inventory2';
import CategoryIcon from '@mui/icons-material/Category';
import GroupIcon from '@mui/icons-material/Group';

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Brand Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2, borderBottom: '1px solid', borderColor: 'divider', flexShrink: 0 }}>
        <Box sx={{ width: 26, height: 26, bgcolor: 'primary.main', borderRadius: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
           <svg viewBox="0 0 16 16" style={{ width: 13, height: 13, fill: '#fff' }}>
             <path d="M2 4l6-2 6 2v5c0 3-6 5-6 5S2 12 2 9V4z"/>
           </svg>
        </Box>
        <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>ShopOS</Typography>
        <Chip label="Admin" size="small" sx={{ ml: 'auto', height: 18, fontSize: '9px', bgcolor: 'primary.light', color: 'primary.dark', opacity: 0.8 }} />
      </Box>

      {/* Navigation */}
      <Box sx={{ flex: 1, overflowY: 'auto', p: 1 }}>
        {/* Group: Overview */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" sx={{ px: 2, pb: 1, display: 'block', color: 'text.secondary', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '9px' }}>
            Overview
          </Typography>
          <List disablePadding>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                component={Link} 
                href="/admin" 
                selected={pathname === '/admin'}
                sx={{ 
                  borderRadius: 1, 
                  py: 0.5, 
                  px: 1.5,
                  '&.Mui-selected': { bgcolor: 'primary.light', color: 'primary.dark', '&:hover': { bgcolor: 'primary.light' } }
                }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: pathname === '/admin' ? 'primary.dark' : 'text.secondary' }}>
                  <GridViewIcon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Typography sx={{ fontSize: '11px', fontWeight: pathname === '/admin' ? 600 : 500 }}>
                      Dashboard
                    </Typography>
                  } 
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                component={Link} 
                href="/admin/analytics" 
                selected={pathname.startsWith('/admin/analytics')}
                sx={{ 
                  borderRadius: 1, 
                  py: 0.5, 
                  px: 1.5,
                  '&.Mui-selected': { bgcolor: 'primary.light', color: 'primary.dark', '&:hover': { bgcolor: 'primary.light' } }
                }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: pathname.startsWith('/admin/analytics') ? 'primary.dark' : 'text.secondary' }}>
                  <InsightsIcon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Typography sx={{ fontSize: '11px', fontWeight: pathname.startsWith('/admin/analytics') ? 600 : 500 }}>
                      Analytics
                    </Typography>
                  } 
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>

        {/* Group: Commerce */}
        <Box sx={{ mb: 2 }}>
          <Typography variant="caption" sx={{ px: 2, pb: 1, display: 'block', color: 'text.secondary', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', fontSize: '9px' }}>
            Commerce
          </Typography>
          <List disablePadding>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                component={Link} 
                href="/admin/orders" 
                selected={pathname.startsWith('/admin/orders')}
                sx={{ borderRadius: 1, py: 0.5, px: 1.5, '&.Mui-selected': { bgcolor: 'primary.light', color: 'primary.dark' } }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: pathname.startsWith('/admin/orders') ? 'primary.dark' : 'text.secondary' }}>
                  <ShoppingBagIcon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Typography sx={{ fontSize: '11px', fontWeight: pathname.startsWith('/admin/orders') ? 600 : 500 }}>
                      Orders
                    </Typography>
                  } 
                />
                <Chip label="14" size="small" sx={{ height: 16, fontSize: '9px', bgcolor: '#FAEEDA', color: '#854F0B' }} />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                component={Link} 
                href="/admin/products" 
                selected={pathname.startsWith('/admin/products')}
                sx={{ borderRadius: 1, py: 0.5, px: 1.5, '&.Mui-selected': { bgcolor: 'primary.light', color: 'primary.dark' } }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: pathname.startsWith('/admin/products') ? 'primary.dark' : 'text.secondary' }}>
                  <Inventory2Icon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Typography sx={{ fontSize: '11px', fontWeight: pathname.startsWith('/admin/products') ? 600 : 500 }}>
                      Products
                    </Typography>
                  } 
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                component={Link} 
                href="/admin/categories" 
                selected={pathname.startsWith('/admin/categories')}
                sx={{ borderRadius: 1, py: 0.5, px: 1.5, '&.Mui-selected': { bgcolor: 'primary.light', color: 'primary.dark' } }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: pathname.startsWith('/admin/categories') ? 'primary.dark' : 'text.secondary' }}>
                  <CategoryIcon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Typography sx={{ fontSize: '11px', fontWeight: pathname.startsWith('/admin/categories') ? 600 : 500 }}>
                      Categories
                    </Typography>
                  } 
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton 
                component={Link} 
                href="/admin/users" 
                selected={pathname.startsWith('/admin/users')}
                sx={{ borderRadius: 1, py: 0.5, px: 1.5, '&.Mui-selected': { bgcolor: 'primary.light', color: 'primary.dark' } }}
              >
                <ListItemIcon sx={{ minWidth: 32, color: pathname.startsWith('/admin/users') ? 'primary.dark' : 'text.secondary' }}>
                  <GroupIcon sx={{ fontSize: 16 }} />
                </ListItemIcon>
                <ListItemText 
                  primary={
                    <Typography sx={{ fontSize: '11px', fontWeight: pathname.startsWith('/admin/users') ? 600 : 500 }}>
                      Customers
                    </Typography>
                  } 
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Box>

      {/* User Profile */}
      <Box sx={{ p: 1, borderTop: '1px solid', borderColor: 'divider', flexShrink: 0 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 1, borderRadius: 1, cursor: 'pointer', '&:hover': { bgcolor: 'action.hover' } }}>
          <Avatar sx={{ width: 26, height: 26, bgcolor: 'primary.light', color: 'primary.dark', fontSize: '10px', fontWeight: 600 }}>
            AK
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" sx={{ fontSize: '11px', fontWeight: 600, color: 'text.primary', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Arjun Kapoor</Typography>
            <Typography variant="caption" sx={{ fontSize: '9px', color: 'text.secondary', display: 'block' }}>Super admin</Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
