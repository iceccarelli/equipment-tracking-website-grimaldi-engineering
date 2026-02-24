import React, { useState, useRef, useEffect } from 'react';
import {
  Paper,
  Typography,
  Box,
  IconButton,
  useTheme,
  Card,
  CardMedia
} from '@mui/material';
import {
  DragIndicator as DragIndicatorIcon,
  Edit as EditIcon,
  InsertDriveFile as InsertDriveFileIcon,
  PictureAsPdf as PictureAsPdfIcon,
  Image as ImageIcon
} from '@mui/icons-material';

const BoardFile = ({ 
  item, 
  isSelected, 
  scale, 
  onSelect, 
  onContextMenu, 
  onDrag,
  readOnly = false
}) => {
  const theme = useTheme();
  const fileRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const { id, content, position } = item;
  const { title, url } = content;
  
  // Determine file type from URL
  const getFileType = (url) => {
    if (!url) return 'unknown';
    
    const extension = url.split('.').pop().toLowerCase();
    
    if (['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg'].includes(extension)) {
      return 'image';
    } else if (extension === 'pdf') {
      return 'pdf';
    } else {
      return 'document';
    }
  };
  
  const fileType = getFileType(url);
  
  // Get file icon based on type
  const getFileIcon = () => {
    switch (fileType) {
      case 'image':
        return <ImageIcon />;
      case 'pdf':
        return <PictureAsPdfIcon />;
      default:
        return <InsertDriveFileIcon />;
    }
  };
  
  // Handle mouse down for dragging
  const handleMouseDown = (e) => {
    if (readOnly) return;
    
    e.stopPropagation();
    onSelect();
    
    // Only start dragging if clicking on the drag handle
    if (e.target.closest('.drag-handle')) {
      setIsDragging(true);
      const rect = fileRef.current.getBoundingClientRect();
      setDragOffset({
        x: (e.clientX - rect.left) / scale,
        y: (e.clientY - rect.top) / scale
      });
    }
  };
  
  // Handle mouse move for dragging
  const handleMouseMove = (e) => {
    if (isDragging) {
      e.stopPropagation();
      const newPosition = {
        x: (e.clientX / scale) - dragOffset.x,
        y: (e.clientY / scale) - dragOffset.y
      };
      onDrag(id, newPosition);
    }
  };
  
  // Handle mouse up to stop dragging
  const handleMouseUp = (e) => {
    if (isDragging) {
      e.stopPropagation();
      setIsDragging(false);
    }
  };
  
  // Handle file click
  const handleFileClick = (e) => {
    e.stopPropagation();
    if (url) {
      window.open(url, '_blank');
    }
  };
  
  // Add and remove event listeners
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    }
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging]);
  
  return (
    <Paper
      ref={fileRef}
      elevation={isSelected ? 8 : 2}
      sx={{
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '220px',
        borderRadius: 1,
        overflow: 'hidden',
        border: isSelected ? `2px solid ${theme.palette.primary.main}` : 'none',
        transition: 'box-shadow 0.2s',
        zIndex: isSelected ? 10 : 1
      }}
      onMouseDown={handleMouseDown}
      onContextMenu={onContextMenu}
    >
      {/* Header */}
      <Box 
        className="drag-handle"
        sx={{ 
          bgcolor: theme.palette.info.main,
          color: theme.palette.info.contrastText,
          p: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: readOnly ? 'default' : 'move'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {!readOnly && <DragIndicatorIcon fontSize="small" sx={{ mr: 1 }} />}
          <Typography variant="subtitle2" noWrap sx={{ maxWidth: 150 }}>
            {title}
          </Typography>
        </Box>
        {!readOnly && (
          <IconButton 
            size="small" 
            sx={{ color: 'inherit', p: 0.5 }}
            onClick={(e) => {
              e.stopPropagation();
              onContextMenu(e);
            }}
          >
            <EditIcon fontSize="small" />
          </IconButton>
        )}
      </Box>
      
      {/* File content */}
      <Box 
        sx={{ 
          p: 2, 
          display: 'flex', 
          flexDirection: 'column', 
          alignItems: 'center',
          cursor: url ? 'pointer' : 'default'
        }}
        onClick={handleFileClick}
      >
        {fileType === 'image' ? (
          <Card sx={{ width: '100%', mb: 1 }}>
            <CardMedia
              component="img"
              height="120"
              image={url}
              alt={title}
              sx={{ objectFit: 'cover' }}
            />
          </Card>
        ) : (
          <Box 
            sx={{ 
              width: 80, 
              height: 80, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              bgcolor: theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.03)',
              borderRadius: 1,
              mb: 1
            }}
          >
            {getFileIcon()}
          </Box>
        )}
        
        <Typography 
          variant="caption" 
          color="text.secondary" 
          align="center"
        >
          {url ? 'Click to open file' : 'No file attached'}
        </Typography>
      </Box>
    </Paper>
  );
};

export default BoardFile;
