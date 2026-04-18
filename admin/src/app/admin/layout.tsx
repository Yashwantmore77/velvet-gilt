import AdminGuard from '@/components/AdminGuard';
import AdminSidebar from '@/components/AdminSidebar';
import TopBar from '@/components/TopBar';
import { Toaster } from 'react-hot-toast';
import MuiProvider from '@/components/MuiProvider';
import GlobalLoader from '@/components/GlobalLoader';
import { Box } from '@mui/material';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminGuard>
      <MuiProvider>
        <GlobalLoader />
        <Box sx={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
          <Toaster position="top-right" toastOptions={{
            style: {
              background: '#fff',
              color: '#111827',
              borderRadius: '6px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
              fontSize: '12px',
              border: '1px solid #e5e7eb'
            }
          }} />
          
          {/* Fixed 200px Sidebar */}
          <Box sx={{ width: 200, flexShrink: 0, bgcolor: 'background.paper', borderRight: '1px solid', borderColor: 'divider', zIndex: 1200, display: 'flex', flexDirection: 'column' }}>
            <AdminSidebar />
          </Box>
          
          {/* Main Content Area */}
          <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, bgcolor: 'background.default' }}>
            <TopBar />
            <Box component="main" sx={{ flex: 1, p: 3, overflowY: 'auto' }}>
              <Box sx={{ width: '100%', maxWidth: 1536, mx: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
                {children}
              </Box>
            </Box>
          </Box>
        </Box>
      </MuiProvider>
    </AdminGuard>
  );
}
