import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Link,
  Button,
  useMediaQuery,
  styled,
  Paper
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import {
  Storage as StorageIcon,
  KeyboardArrowUp as KeyboardArrowUpIcon,
} from '@mui/icons-material';

// Simple footer for the landing page with minimal content
const LandingFooter = React.memo(() => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  
  return (
    <Paper 
      component="footer" 
      elevation={3}
      sx={{
        mt: 'auto',
        py: 3,
        backgroundColor: theme.palette.mode === 'dark' 
          ? theme.palette.background.paper 
          : theme.palette.grey[100],
        borderTop: `1px solid ${theme.palette.divider}`
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          textAlign: 'center',
          gap: 2
        }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <StorageIcon sx={{ mr: 1, color: 'primary.main' }} />
            <Typography variant="h6" fontWeight="bold" color="primary">
              EQUIPMENT TRACKER
            </Typography>
          </Box>
          
          <Box sx={{ display: 'flex', gap: 3 }}>
            <Link component={RouterLink} to="/about" color="text.secondary" underline="hover">
              About
            </Link>
            <Link component={RouterLink} to="/features" color="text.secondary" underline="hover">
              Features
            </Link>
            <Link component={RouterLink} to="/pricing" color="text.secondary" underline="hover">
              Pricing
            </Link>
            <Link component={RouterLink} to="/contact" color="text.secondary" underline="hover">
              Contact
            </Link>
          </Box>
          
          <Button 
            variant="contained" 
            color="primary"
            component={RouterLink}
            to="/signup"
          >
            Get Started
          </Button>
        </Box>
        
        <Box sx={{ 
          display: 'flex', 
          flexDirection: isMobile ? 'column' : 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 3,
          pt: 2,
          borderTop: `1px solid ${theme.palette.divider}`,
          textAlign: 'center',
          gap: 2
        }}>
          <Typography variant="body2" color="text.secondary">
            © {new Date().getFullYear()} Equipment Tracker. All rights reserved.
          </Typography>
          
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Link component={RouterLink} to="/privacy" color="text.secondary" underline="hover" variant="body2">
              Privacy Policy
            </Link>
            <Link component={RouterLink} to="/terms" color="text.secondary" underline="hover" variant="body2">
              Terms of Service
            </Link>
          </Box>
          
          <IconButton 
            onClick={scrollToTop} 
            size="small" 
            color="primary"
            sx={{ 
              display: isMobile ? 'none' : 'flex',
              border: `1px solid ${theme.palette.divider}`,
              '&:hover': {
                backgroundColor: theme.palette.action.hover
              }
            }}
            aria-label="scroll to top"
          >
            <KeyboardArrowUpIcon />
          </IconButton>
        </Box>
      </Container>
    </Paper>
  );
});

export default LandingFooter;
