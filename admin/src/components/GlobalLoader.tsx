'use client';

import { useUIStore } from '@/store/useUIStore';
import { Box, LinearProgress, Fade } from '@mui/material';

export default function GlobalLoader() {
  const isGlobalLoading = useUIStore((state) => state.isGlobalLoading);

  return (
    <Box sx={{ 
      position: 'fixed', 
      top: 0, 
      left: 0, 
      right: 0, 
      zIndex: 9999,
      pointerEvents: 'none',
      height: 3,
      opacity: isGlobalLoading ? 1 : 0,
      transition: 'opacity 0.3s ease'
    }}>
      <LinearProgress 
        sx={{ 
          height: 3, 
          bgcolor: 'rgba(127, 119, 221, 0.1)',
          '& .MuiLinearProgress-bar': {
            bgcolor: '#7F77DD', 
            boxShadow: '0 0 8px #7F77DD'
          }
        }} 
      />
    </Box>
  );
}
