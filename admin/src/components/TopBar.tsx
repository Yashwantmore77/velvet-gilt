'use client';

import { usePathname } from 'next/navigation';
import { Box, Typography, InputBase, IconButton, Badge } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsOutlinedIcon from '@mui/icons-material/NotificationsOutlined';
import WidgetsOutlinedIcon from '@mui/icons-material/WidgetsOutlined';
import HelpOutlinedIcon from '@mui/icons-material/HelpOutlined';

export default function TopBar() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean);
  const pageTitle = segments[segments.length - 1] || 'Dashboard';

  return (
    <Box 
      component="header" 
      sx={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: 1.5, 
        px: 2.25, 
        py: 1.25, 
        bgcolor: 'background.paper', 
        borderBottom: '1px solid', 
        borderColor: 'divider', 
        position: 'sticky', 
        top: 0, 
        zIndex: 10,
        flexShrink: 0
      }}
    >
      <Box>
        <Typography variant="subtitle2" sx={{ fontSize: '14px', fontWeight: 600, color: 'text.primary', textTransform: 'capitalize' }}>
          {pageTitle}
        </Typography>
        <Typography variant="caption" sx={{ fontSize: '11px', color: 'text.secondary', textTransform: 'capitalize' }}>
          Home / {pageTitle}
        </Typography>
      </Box>
      
      <Box sx={{ flex: 1 }} />
      
      {/* Searchbar */}
      <Box 
        sx={{ 
          display: 'flex', 
          alignItems: 'center', 
          gap: 0.75, 
          bgcolor: 'background.default', 
          border: '1px solid',
          borderColor: 'divider',
          borderRadius: 1, 
          px: 1, 
          py: 0.5, 
          width: 170 
        }}
      >
        <SearchIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
        <InputBase 
          placeholder="Search..." 
          sx={{ ml: 1, flex: 1, fontSize: '11px', color: 'text.primary', '& .MuiInputBase-input': { p: 0 } }} 
        />
      </Box>

      {/* Actions */}
      <IconButton size="small" sx={{ width: 28, height: 28, borderRadius: 1, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <Badge variant="dot" sx={{ '& .MuiBadge-badge': { backgroundColor: '#E24B4A', minWidth: 6, height: 6 } }}>
          <NotificationsOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
        </Badge>
      </IconButton>

      <IconButton size="small" sx={{ width: 28, height: 28, borderRadius: 1, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <WidgetsOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
      </IconButton>
      
      <IconButton size="small" sx={{ width: 28, height: 28, borderRadius: 1, border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper' }}>
        <HelpOutlinedIcon sx={{ fontSize: 16, color: 'text.secondary' }} />
      </IconButton>
    </Box>
  );
}
