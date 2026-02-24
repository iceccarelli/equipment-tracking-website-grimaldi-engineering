import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Paper,
  Grid,
  IconButton,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  QrCode as QrCodeIcon,
  Print as PrintIcon,
  Download as DownloadIcon,
  Share as ShareIcon,
  Close as CloseIcon
} from '@mui/icons-material';
import QRCode from 'qrcode';

const EquipmentQRCode = ({ equipment, baseUrl = 'https://equipment-tracker.com/equipment/' }) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  
  // Generate QR code data URL
  const generateQRCode = async () => {
    if (!equipment || !equipment.id) return;
    
    setIsGenerating(true);
    
    try {
      // Create equipment URL
      const equipmentUrl = `${baseUrl}${equipment.id}`;
      
      // Generate QR code as data URL
      const dataUrl = await QRCode.toDataURL(equipmentUrl, {
        width: 300,
        margin: 2,
        color: {
          dark: theme.palette.mode === 'dark' ? '#fff' : '#000',
          light: '#fff'
        }
      });
      
      setQrCodeDataUrl(dataUrl);
    } catch (error) {
      console.error('Error generating QR code:', error);
    } finally {
      setIsGenerating(false);
    }
  };
  
  // Handle dialog open
  const handleOpen = async () => {
    setOpen(true);
    if (!qrCodeDataUrl) {
      await generateQRCode();
    }
  };
  
  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
  };
  
  // Handle QR code download
  const handleDownload = () => {
    if (!qrCodeDataUrl) return;
    
    const link = document.createElement('a');
    link.href = qrCodeDataUrl;
    link.download = `${equipment.name.replace(/\s+/g, '-').toLowerCase()}-qrcode.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  
  // Handle QR code print
  const handlePrint = () => {
    if (!qrCodeDataUrl) return;
    
    const printWindow = window.open('', '_blank');
    
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>Equipment QR Code - ${equipment.name}</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                margin: 0;
                padding: 20px;
                text-align: center;
              }
              .container {
                max-width: 400px;
                margin: 0 auto;
                padding: 20px;
                border: 1px solid #ccc;
                border-radius: 8px;
              }
              .qr-code {
                margin: 20px 0;
              }
              .qr-code img {
                max-width: 100%;
                height: auto;
              }
              .equipment-info {
                margin-top: 20px;
                text-align: left;
              }
              .equipment-info p {
                margin: 5px 0;
              }
              @media print {
                body {
                  padding: 0;
                }
                .container {
                  border: none;
                }
                .print-button {
                  display: none;
                }
              }
            </style>
          </head>
          <body>
            <div class="container">
              <h2>Equipment QR Code</h2>
              <div class="qr-code">
                <img src="${qrCodeDataUrl}" alt="Equipment QR Code" />
              </div>
              <div class="equipment-info">
                <h3>${equipment.name}</h3>
                <p><strong>Manufacturer:</strong> ${equipment.manufacturer || 'N/A'}</p>
                <p><strong>Model:</strong> ${equipment.model || 'N/A'}</p>
                <p><strong>Serial Number:</strong> ${equipment.serialNumber || 'N/A'}</p>
                <p><strong>ID:</strong> ${equipment.id}</p>
              </div>
              <button class="print-button" onclick="window.print(); setTimeout(window.close, 500);">Print</button>
            </div>
            <script>
              setTimeout(() => {
                window.print();
                setTimeout(() => window.close(), 500);
              }, 500);
            </script>
          </body>
        </html>
      `);
      
      printWindow.document.close();
    }
  };
  
  // Handle QR code share
  const handleShare = async () => {
    if (!qrCodeDataUrl || !equipment || !equipment.id) return;
    
    const equipmentUrl = `${baseUrl}${equipment.id}`;
    
    // Check if Web Share API is available
    if (navigator.share) {
      try {
        // Convert data URL to Blob
        const response = await fetch(qrCodeDataUrl);
        const blob = await response.blob();
        const file = new File([blob], `${equipment.name}-qrcode.png`, { type: 'image/png' });
        
        await navigator.share({
          title: `QR Code for ${equipment.name}`,
          text: `Scan this QR code to view details for ${equipment.name}`,
          url: equipmentUrl,
          files: [file]
        });
      } catch (error) {
        console.error('Error sharing QR code:', error);
        
        // Fallback to sharing just the URL
        try {
          await navigator.share({
            title: `QR Code for ${equipment.name}`,
            text: `View details for ${equipment.name}`,
            url: equipmentUrl
          });
        } catch (fallbackError) {
          console.error('Error sharing URL:', fallbackError);
        }
      }
    } else {
      // Fallback for browsers that don't support Web Share API
      try {
        await navigator.clipboard.writeText(equipmentUrl);
        alert('Equipment URL copied to clipboard!');
      } catch (error) {
        console.error('Error copying to clipboard:', error);
        prompt('Copy this URL:', equipmentUrl);
      }
    }
  };
  
  return (
    <>
      <Button
        variant="outlined"
        startIcon={<QrCodeIcon />}
        onClick={handleOpen}
        size="small"
      >
        QR Code
      </Button>
      
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Equipment QR Code</Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <Box sx={{ textAlign: 'center' }}>
                {isGenerating ? (
                  <Box sx={{ p: 4, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      Generating QR code...
                    </Typography>
                  </Box>
                ) : qrCodeDataUrl ? (
                  <Paper 
                    elevation={2} 
                    sx={{ 
                      p: 3, 
                      display: 'inline-block',
                      bgcolor: 'background.paper'
                    }}
                  >
                    <img 
                      src={qrCodeDataUrl} 
                      alt="Equipment QR Code" 
                      style={{ 
                        width: '100%', 
                        maxWidth: 200,
                        height: 'auto' 
                      }} 
                    />
                  </Paper>
                ) : (
                  <Box sx={{ p: 4, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <Typography variant="body2" color="text.secondary">
                      QR code not generated
                    </Typography>
                  </Box>
                )}
              </Box>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>
                {equipment.name}
              </Typography>
              
              <Typography variant="body2" color="text.secondary" paragraph>
                Scan this QR code to quickly access equipment details, maintenance history, and documentation.
              </Typography>
              
              <Box sx={{ mt: 2 }}>
                <Typography variant="body2" gutterBottom>
                  <strong>Manufacturer:</strong> {equipment.manufacturer || 'N/A'}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Model:</strong> {equipment.model || 'N/A'}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Serial Number:</strong> {equipment.serialNumber || 'N/A'}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>ID:</strong> {equipment.id}
                </Typography>
              </Box>
              
              <Box sx={{ mt: 3, display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  variant="outlined"
                  startIcon={<PrintIcon />}
                  onClick={handlePrint}
                  disabled={!qrCodeDataUrl}
                  fullWidth
                >
                  Print QR Code
                </Button>
                
                <Button
                  variant="outlined"
                  startIcon={<DownloadIcon />}
                  onClick={handleDownload}
                  disabled={!qrCodeDataUrl}
                  fullWidth
                >
                  Download QR Code
                </Button>
                
                <Button
                  variant="outlined"
                  startIcon={<ShareIcon />}
                  onClick={handleShare}
                  disabled={!qrCodeDataUrl}
                  fullWidth
                >
                  Share QR Code
                </Button>
              </Box>
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default EquipmentQRCode;
