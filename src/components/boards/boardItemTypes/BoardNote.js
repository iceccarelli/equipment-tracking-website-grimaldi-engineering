import React, { useState, useRef, useEffect } from 'react';
import {
  Paper,
  Typography,
  Box,
  IconButton,
  useTheme
} from '@mui/material';
import {
  DragIndicator as DragIndicatorIcon,
  Edit as EditIcon
} from '@mui/icons-material';

const BoardNote = ({ 
  item, 
  isSelected, 
  scale, 
  onSelect, 
  onContextMenu, 
  onDrag,
  readOnly = false
}) => {
  const theme = useTheme();
  const noteRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const { id, content, position } = item;
  const { title, text } = content;
  
  // Handle mouse down for dragging
  const handleMouseDown = (e) => {
    if (readOnly) return;
    
    e.stopPropagation();
    onSelect();
    
    // Only start dragging if clicking on the drag handle
    if (e.target.closest('.drag-handle')) {
      setIsDragging(true);
      const rect = noteRef.current.getBoundingClientRect();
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
      ref={noteRef}
      elevation={isSelected ? 8 : 2}
      sx={{
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '250px',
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
          bgcolor: theme.palette.primary.main,
          color: theme.palette.primary.contrastText,
          p: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: readOnly ? 'default' : 'move'
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          {!readOnly && <DragIndicatorIcon fontSize="small" sx={{ mr: 1 }} />}
          <Typography variant="subtitle2" noWrap sx={{ maxWidth: 180 }}>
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
      
      {/* Content */}
      <Box sx={{ p: 1.5 }}>
        <Typography 
          variant="body2" 
          sx={{ 
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-word'
          }}
        >
          {text}
        </Typography>
      </Box>
    </Paper>
  );
};

export default BoardNote;
