import React, { useState, useRef, useEffect } from 'react';
import {
  Paper,
  Typography,
  Box,
  IconButton,
  Checkbox,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useTheme
} from '@mui/material';
import {
  DragIndicator as DragIndicatorIcon,
  Edit as EditIcon
} from '@mui/icons-material';

const BoardChecklist = ({ 
  item, 
  isSelected, 
  scale, 
  onSelect, 
  onContextMenu, 
  onDrag,
  onUpdateItem,
  readOnly = false
}) => {
  const theme = useTheme();
  const checklistRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  
  const { id, content, position } = item;
  const { title, items = [] } = content;
  
  // Handle mouse down for dragging
  const handleMouseDown = (e) => {
    if (readOnly) return;
    
    e.stopPropagation();
    onSelect();
    
    // Only start dragging if clicking on the drag handle
    if (e.target.closest('.drag-handle')) {
      setIsDragging(true);
      const rect = checklistRef.current.getBoundingClientRect();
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
  
  // Handle checkbox toggle
  const handleCheckboxToggle = (index) => {
    if (readOnly || !onUpdateItem) return;
    
    const newItems = [...items];
    newItems[index] = {
      ...newItems[index],
      checked: !newItems[index].checked
    };
    
    const updatedItem = {
      ...item,
      content: {
        ...content,
        items: newItems
      }
    };
    
    onUpdateItem(updatedItem);
  };
  
  // Calculate progress
  const progress = items.length > 0
    ? Math.round((items.filter(item => item.checked).length / items.length) * 100)
    : 0;
  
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
      ref={checklistRef}
      elevation={isSelected ? 8 : 2}
      sx={{
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        width: '280px',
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
          bgcolor: theme.palette.secondary.main,
          color: theme.palette.secondary.contrastText,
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
      
      {/* Progress indicator */}
      <Box sx={{ px: 2, py: 1, bgcolor: theme.palette.background.default }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="caption" color="text.secondary">
            Progress
          </Typography>
          <Typography variant="caption" fontWeight="medium">
            {progress}%
          </Typography>
        </Box>
        <Box
          sx={{
            mt: 0.5,
            height: 4,
            borderRadius: 2,
            bgcolor: theme.palette.divider,
            overflow: 'hidden'
          }}
        >
          <Box
            sx={{
              height: '100%',
              width: `${progress}%`,
              bgcolor: theme.palette.success.main,
              transition: 'width 0.3s'
            }}
          />
        </Box>
      </Box>
      
      <Divider />
      
      {/* Checklist items */}
      <List disablePadding sx={{ maxHeight: '300px', overflow: 'auto' }}>
        {items.map((checkItem, index) => (
          <ListItem 
            key={index} 
            dense 
            disablePadding 
            sx={{ 
              px: 2,
              py: 0.5,
              '&:hover': {
                bgcolor: theme.palette.action.hover
              }
            }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <Checkbox
                edge="start"
                checked={checkItem.checked}
                onChange={() => handleCheckboxToggle(index)}
                disabled={readOnly}
                size="small"
              />
            </ListItemIcon>
            <ListItemText
              primary={checkItem.text}
              primaryTypographyProps={{
                variant: 'body2',
                sx: {
                  textDecoration: checkItem.checked ? 'line-through' : 'none',
                  color: checkItem.checked ? 'text.secondary' : 'text.primary'
                }
              }}
            />
          </ListItem>
        ))}
        
        {items.length === 0 && (
          <ListItem sx={{ py: 2 }}>
            <ListItemText
              primary="No items in this checklist"
              primaryTypographyProps={{
                variant: 'body2',
                align: 'center',
                color: 'text.secondary'
              }}
            />
          </ListItem>
        )}
      </List>
    </Paper>
  );
};

export default BoardChecklist;
