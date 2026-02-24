import React, { useState, useRef, useEffect } from 'react';
import {
  Paper,
  Typography,
  Box,
  IconButton,
  Link,
  Tooltip,
  useTheme
} from '@mui/material';
import {
  DragIndicator as DragIndicatorIcon,
  Edit as EditIcon,
  Link as LinkIcon,
  OpenInNew as OpenInNewIcon
} from '@mui/icons-material';

const BoardLink = ({ 
  item, 
  isSelected, 
  scale, 
  onSelect, 
  onContextMenu, 
  onDrag,
  readOnly = false
}) => {
  const theme = useTheme();
  const linkRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const { id, content, position } = item;
  const { title, url } = content;
  
  // Format URL for display
  const formatUrl = (url) => {
    if (!url) return '';
    
    try {
      const urlObj = new URL(url);
      return urlObj.hostname;
    } catch (e) {
      return url;
    }
  };
  
  const displayUrl = formatUrl(url);
  
  // Handle mouse down for dragging
  const handleMouseDown = (e) => {
    if (readOnly) return;
    
    e.stopPropagation();
    onSelect();
    
    // Only start dragging if clicking on the drag handle
    if (e.target.closest('.drag-handle')) {
      setIsDragging(true);
      const rect = linkRef.current.getBoundingClientRect();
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
  
  // Handle link click
  const handleLinkClick = (e) => {
    e.stopPropagation();
    // Don't open link if we're dragging
    if (!isDragging && url) {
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
      ref={linkRef}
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
          bgcolor: theme.palette.success.main,
          color: theme.palette.success.contrastText,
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
      
      {/* Link content */}
      <Box sx={{ p: 2 }}>
        <Box 
          sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            mb: 1.5
          }}
        >
          <LinkIcon color="action" sx={{ fontSize: 40, opacity: 0.7 }} />
        </Box>
        
        {url ? (
          <Tooltip title={url} arrow>
            <Link
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleLinkClick}
              sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textDecoration: 'none',
                color: 'primary.main',
                '&:hover': {
                  textDecoration: 'underline'
                }
              }}
            >
              <Typography 
                variant="body2" 
                noWrap 
                sx={{ maxWidth: '160px', mr: 0.5 }}
              >
                {displayUrl}
              </Typography>
              <OpenInNewIcon fontSize="small" />
            </Link>
          </Tooltip>
        ) : (
          <Typography 
            variant="body2" 
            color="text.secondary" 
            align="center"
          >
            No URL provided
          </Typography>
        )}
      </Box>
    </Paper>
  );
};

export default BoardLink;
