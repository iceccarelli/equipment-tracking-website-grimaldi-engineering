import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Button,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Paper,
  Divider,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Close as CloseIcon,
  Save as SaveIcon,
  Download as DownloadIcon,
  Upload as UploadIcon,
  ContentCopy as ContentCopyIcon,
  Print as PrintIcon
} from '@mui/icons-material';
import { toPng } from 'html-to-image';

const BoardTemplates = ({ 
  templates = [], 
  onCreateFromTemplate,
  onSaveAsTemplate,
  onDeleteTemplate,
  currentBoard = null
}) => {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [templateName, setTemplateName] = useState('');
  const [templateDescription, setTemplateDescription] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [previewDialogOpen, setPreviewDialogOpen] = useState(false);
  const previewRef = useRef(null);
  
  // Handle dialog open
  const handleOpen = () => {
    setOpen(true);
  };
  
  // Handle dialog close
  const handleClose = () => {
    setOpen(false);
  };
  
  // Handle save dialog open
  const handleSaveDialogOpen = () => {
    if (!currentBoard) return;
    
    setTemplateName(currentBoard.name ? `${currentBoard.name} Template` : '');
    setTemplateDescription('');
    setSaveDialogOpen(true);
  };
  
  // Handle save dialog close
  const handleSaveDialogClose = () => {
    setSaveDialogOpen(false);
  };
  
  // Handle save as template
  const handleSaveAsTemplate = () => {
    if (!currentBoard || !templateName) return;
    
    const newTemplate = {
      id: `template-${Date.now()}`,
      name: templateName,
      description: templateDescription,
      boardType: currentBoard.type,
      items: currentBoard.items,
      createdAt: new Date().toISOString(),
      thumbnail: null // Will be generated after saving
    };
    
    if (onSaveAsTemplate) {
      onSaveAsTemplate(newTemplate);
    }
    
    handleSaveDialogClose();
    setOpen(false);
  };
  
  // Handle create from template
  const handleCreateFromTemplate = (template) => {
    if (onCreateFromTemplate) {
      onCreateFromTemplate(template);
    }
    handleClose();
  };
  
  // Handle delete template
  const handleDeleteTemplate = (templateId, event) => {
    event.stopPropagation();
    
    if (onDeleteTemplate) {
      onDeleteTemplate(templateId);
    }
  };
  
  // Handle preview template
  const handlePreviewTemplate = (template) => {
    setSelectedTemplate(template);
    setPreviewDialogOpen(true);
  };
  
  // Handle preview dialog close
  const handlePreviewDialogClose = () => {
    setPreviewDialogOpen(false);
    setSelectedTemplate(null);
  };
  
  // Handle download template
  const handleDownloadTemplate = () => {
    if (!selectedTemplate) return;
    
    const templateData = JSON.stringify(selectedTemplate, null, 2);
    const blob = new Blob([templateData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    
    link.href = url;
    link.download = `${selectedTemplate.name.replace(/\s+/g, '-').toLowerCase()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
  
  // Handle download preview image
  const handleDownloadPreviewImage = () => {
    if (!previewRef.current) return;
    
    toPng(previewRef.current)
      .then((dataUrl) => {
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `${selectedTemplate.name.replace(/\s+/g, '-').toLowerCase()}-preview.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      })
      .catch((error) => {
        console.error('Error generating preview image:', error);
      });
  };
  
  // Handle print preview
  const handlePrintPreview = () => {
    if (!previewRef.current) return;
    
    toPng(previewRef.current)
      .then((dataUrl) => {
        const printWindow = window.open('', '_blank');
        
        if (printWindow) {
          printWindow.document.write(`
            <html>
              <head>
                <title>Board Template: ${selectedTemplate.name}</title>
                <style>
                  body {
                    font-family: Arial, sans-serif;
                    margin: 0;
                    padding: 20px;
                    text-align: center;
                  }
                  .container {
                    max-width: 800px;
                    margin: 0 auto;
                  }
                  .preview-image {
                    max-width: 100%;
                    height: auto;
                    border: 1px solid #ccc;
                    border-radius: 8px;
                    margin: 20px 0;
                  }
                  .template-info {
                    text-align: left;
                    margin-bottom: 20px;
                  }
                  @media print {
                    body {
                      padding: 0;
                    }
                    .print-button {
                      display: none;
                    }
                  }
                </style>
              </head>
              <body>
                <div class="container">
                  <h2>Board Template: ${selectedTemplate.name}</h2>
                  <div class="template-info">
                    <p><strong>Description:</strong> ${selectedTemplate.description || 'No description provided'}</p>
                    <p><strong>Board Type:</strong> ${selectedTemplate.boardType || 'N/A'}</p>
                    <p><strong>Created:</strong> ${new Date(selectedTemplate.createdAt).toLocaleDateString()}</p>
                    <p><strong>Items:</strong> ${selectedTemplate.items?.length || 0}</p>
                  </div>
                  <img src="${dataUrl}" alt="Template Preview" class="preview-image" />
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
      })
      .catch((error) => {
        console.error('Error generating preview image for print:', error);
      });
  };
  
  // Render template preview
  const renderTemplatePreview = (template) => {
    if (!template || !template.items) return null;
    
    // Create a simplified visual representation of the template
    return (
      <Box 
        ref={previewRef}
        sx={{ 
          width: '100%', 
          height: 400, 
          bgcolor: theme.palette.background.default,
          borderRadius: 1,
          position: 'relative',
          overflow: 'hidden',
          border: `1px solid ${theme.palette.divider}`
        }}
      >
        {/* Background grid */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            backgroundImage: `linear-gradient(${theme.palette.divider} 1px, transparent 1px), 
                             linear-gradient(90deg, ${theme.palette.divider} 1px, transparent 1px)`,
            backgroundSize: '20px 20px',
            opacity: 0.5
          }}
        />
        
        {/* Template items */}
        {template.items.map((item, index) => {
          // Determine color based on item type
          let bgColor;
          switch (item.type) {
            case 'note':
              bgColor = theme.palette.primary.light;
              break;
            case 'checklist':
              bgColor = theme.palette.secondary.light;
              break;
            case 'file':
              bgColor = theme.palette.info.light;
              break;
            case 'link':
              bgColor = theme.palette.success.light;
              break;
            default:
              bgColor = theme.palette.grey[300];
          }
          
          return (
            <Box
              key={index}
              sx={{
                position: 'absolute',
                left: `${item.position?.x || (50 + index * 30)}px`,
                top: `${item.position?.y || (50 + index * 20)}px`,
                width: item.type === 'note' ? 200 : 150,
                height: item.type === 'checklist' ? 150 : 100,
                bgcolor: bgColor,
                borderRadius: 1,
                boxShadow: 2,
                p: 1,
                overflow: 'hidden'
              }}
            >
              <Typography variant="subtitle2" noWrap>
                {item.content?.title || `${item.type.charAt(0).toUpperCase() + item.type.slice(1)} ${index + 1}`}
              </Typography>
              
              {item.type === 'note' && item.content?.text && (
                <Typography 
                  variant="body2" 
                  sx={{ 
                    mt: 1,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical'
                  }}
                >
                  {item.content.text}
                </Typography>
              )}
              
              {item.type === 'checklist' && item.content?.items && (
                <Box sx={{ mt: 1 }}>
                  {item.content.items.slice(0, 3).map((checkItem, idx) => (
                    <Box key={idx} sx={{ display: 'flex', alignItems: 'center', mb: 0.5 }}>
                      <Box 
                        sx={{ 
                          width: 12, 
                          height: 12, 
                          borderRadius: '50%', 
                          border: `1px solid ${theme.palette.text.secondary}`,
                          mr: 1,
                          bgcolor: checkItem.checked ? theme.palette.success.main : 'transparent'
                        }} 
                      />
                      <Typography variant="caption" noWrap>
                        {checkItem.text}
                      </Typography>
                    </Box>
                  ))}
                  {item.content.items.length > 3 && (
                    <Typography variant="caption" color="text.secondary">
                      +{item.content.items.length - 3} more items
                    </Typography>
                  )}
                </Box>
              )}
            </Box>
          );
        })}
      </Box>
    );
  };
  
  return (
    <>
      <Button
        variant="outlined"
        startIcon={<ContentCopyIcon />}
        onClick={handleOpen}
        size="small"
      >
        Templates
      </Button>
      
      {/* Templates Dialog */}
      <Dialog
        open={open}
        onClose={handleClose}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">Board Templates</Typography>
            <IconButton onClick={handleClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        
        <DialogContent>
          <Box sx={{ mb: 3, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="body1">
              Use templates to quickly create boards with predefined layouts and items.
            </Typography>
            
            {currentBoard && (
              <Button
                variant="contained"
                startIcon={<SaveIcon />}
                onClick={handleSaveDialogOpen}
              >
                Save Current as Template
              </Button>
            )}
          </Box>
          
          <Divider sx={{ mb: 3 }} />
          
          {templates.length > 0 ? (
            <Grid container spacing={3}>
              {templates.map((template) => (
                <Grid item xs={12} sm={6} md={4} key={template.id}>
                  <Paper 
                    sx={{ 
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      cursor: 'pointer',
                      transition: 'transform 0.2s, box-shadow 0.2s',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 6
                      }
                    }}
                    onClick={() => handlePreviewTemplate(template)}
                  >
                    {/* Template thumbnail */}
                    <Box 
                      sx={{ 
                        height: 120, 
                        bgcolor: theme.palette.background.default,
                        borderTopLeftRadius: theme.shape.borderRadius,
                        borderTopRightRadius: theme.shape.borderRadius,
                        overflow: 'hidden',
                        position: 'relative'
                      }}
                    >
                      {template.thumbnail ? (
                        <img 
                          src={template.thumbnail} 
                          alt={template.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      ) : (
                        <Box
                          sx={{
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundImage: `linear-gradient(${theme.palette.divider} 1px, transparent 1px), 
                                           linear-gradient(90deg, ${theme.palette.divider} 1px, transparent 1px)`,
                            backgroundSize: '10px 10px',
                            opacity: 0.7
                          }}
                        >
                          <Typography variant="caption" color="text.secondary">
                            Preview not available
                          </Typography>
                        </Box>
                      )}
                      
                      {/* Template type badge */}
                      {template.boardType && (
                        <Chip
                          label={template.boardType}
                          size="small"
                          sx={{
                            position: 'absolute',
                            top: 8,
                            right: 8,
                            bgcolor: 'rgba(255, 255, 255, 0.8)',
                            color: 'text.primary'
                          }}
                        />
                      )}
                    </Box>
                    
                    <Box sx={{ p: 2, flexGrow: 1 }}>
                      <Typography variant="subtitle1" gutterBottom>
                        {template.name}
                      </Typography>
                      
                      <Typography 
                        variant="body2" 
                        color="text.secondary"
                        sx={{
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          mb: 1
                        }}
                      >
                        {template.description || 'No description provided'}
                      </Typography>
                      
                      <Typography variant="caption" color="text.secondary">
                        {template.items?.length || 0} items
                      </Typography>
                    </Box>
                    
                    <Divider />
                    
                    <Box sx={{ p: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <Button
                        size="small"
                        startIcon={<AddIcon />}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCreateFromTemplate(template);
                        }}
                      >
                        Use Template
                      </Button>
                      
                      <Tooltip title="Delete Template">
                        <IconButton 
                          size="small" 
                          color="error"
                          onClick={(e) => handleDeleteTemplate(template.id, e)}
                        >
                          <DeleteIcon fontSize="small" />
                        </IconButton>
                      </Tooltip>
                    </Box>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          ) : (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography variant="h6" color="text.secondary" gutterBottom>
                No templates available
              </Typography>
              <Typography variant="body2" color="text.secondary" paragraph>
                Save your current board as a template to reuse it later.
              </Typography>
              {currentBoard && (
                <Button
                  variant="outlined"
                  startIcon={<SaveIcon />}
                  onClick={handleSaveDialogOpen}
                >
                  Save Current as Template
                </Button>
              )}
            </Box>
          )}
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleClose}>Close</Button>
        </DialogActions>
      </Dialog>
      
      {/* Save as Template Dialog */}
      <Dialog
        open={saveDialogOpen}
        onClose={handleSaveDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Save as Template</DialogTitle>
        
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 0.5 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Template Name"
                value={templateName}
                onChange={(e) => setTemplateName(e.target.value)}
                required
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description"
                value={templateDescription}
                onChange={(e) => setTemplateDescription(e.target.value)}
                multiline
                rows={3}
                placeholder="Describe the purpose and use case for this template"
              />
            </Grid>
          </Grid>
        </DialogContent>
        
        <DialogActions>
          <Button onClick={handleSaveDialogClose} color="inherit">
            Cancel
          </Button>
          <Button 
            onClick={handleSaveAsTemplate} 
            variant="contained"
            disabled={!templateName}
          >
            Save Template
          </Button>
        </DialogActions>
      </Dialog>
      
      {/* Template Preview Dialog */}
      {selectedTemplate && (
        <Dialog
          open={previewDialogOpen}
          onClose={handlePreviewDialogClose}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography variant="h6">Template Preview: {selectedTemplate.name}</Typography>
              <IconButton onClick={handlePreviewDialogClose} size="small">
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>
          </DialogTitle>
          
          <DialogContent>
            <Grid container spacing={3}>
              <Grid item xs={12} md={8}>
                {renderTemplatePreview(selectedTemplate)}
              </Grid>
              
              <Grid item xs={12} md={4}>
                <Typography variant="subtitle1" gutterBottom>
                  Template Details
                </Typography>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Description
                  </Typography>
                  <Typography variant="body1">
                    {selectedTemplate.description || 'No description provided'}
                  </Typography>
                </Box>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Board Type
                  </Typography>
                  <Typography variant="body1">
                    {selectedTemplate.boardType || 'Not specified'}
                  </Typography>
                </Box>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Created
                  </Typography>
                  <Typography variant="body1">
                    {new Date(selectedTemplate.createdAt).toLocaleDateString()}
                  </Typography>
                </Box>
                
                <Box sx={{ mb: 2 }}>
                  <Typography variant="body2" color="text.secondary" gutterBottom>
                    Items
                  </Typography>
                  <Typography variant="body1">
                    {selectedTemplate.items?.length || 0} items
                  </Typography>
                </Box>
                
                <Box sx={{ mt: 3 }}>
                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<AddIcon />}
                    onClick={() => {
                      handleCreateFromTemplate(selectedTemplate);
                      handlePreviewDialogClose();
                    }}
                    sx={{ mb: 1 }}
                  >
                    Use This Template
                  </Button>
                  
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={handleDownloadTemplate}
                    sx={{ mb: 1 }}
                  >
                    Download Template
                  </Button>
                  
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<PrintIcon />}
                    onClick={handlePrintPreview}
                    sx={{ mb: 1 }}
                  >
                    Print Preview
                  </Button>
                  
                  <Button
                    fullWidth
                    variant="outlined"
                    startIcon={<DownloadIcon />}
                    onClick={handleDownloadPreviewImage}
                  >
                    Download Preview Image
                  </Button>
                </Box>
              </Grid>
            </Grid>
          </DialogContent>
          
          <DialogActions>
            <Button 
              color="error" 
              startIcon={<DeleteIcon />}
              onClick={() => {
                handleDeleteTemplate(selectedTemplate.id, { stopPropagation: () => {} });
                handlePreviewDialogClose();
              }}
            >
              Delete Template
            </Button>
            <Button onClick={handlePreviewDialogClose}>Close</Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};

export default BoardTemplates;
