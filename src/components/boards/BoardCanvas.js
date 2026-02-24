import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  IconButton,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  Tooltip,
  Divider,
  useTheme
} from '@mui/material';
import {
  Add as AddIcon,
  NoteAdd as NoteAddIcon,
  CheckBox as CheckBoxIcon,
  AttachFile as AttachFileIcon,
  Link as LinkIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  Close as CloseIcon,
  Save as SaveIcon,
  ZoomIn as ZoomInIcon,
  ZoomOut as ZoomOutIcon,
  CenterFocusStrong as CenterFocusStrongIcon
} from '@mui/icons-material';

// Board item components
import BoardNote from './BoardItemTypes/BoardNote';
import BoardChecklist from './BoardItemTypes/BoardChecklist';
import BoardFile from './BoardItemTypes/BoardFile';
import BoardLink from './BoardItemTypes/BoardLink';

const BoardCanvas = ({ 
  board, 
  onSave, 
  onAddItem, 
  onUpdateItem, 
  onDeleteItem,
  readOnly = false
}) => {
  const theme = useTheme();
  const canvasRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [selectedItem, setSelectedItem] = useState(null);
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [addMenuAnchorEl, setAddMenuAnchorEl] = useState(null);
  const [itemDialogOpen, setItemDialogOpen] = useState(false);
  const [newItemType, setNewItemType] = useState('');
  const [newItemData, setNewItemData] = useState({
    title: '',
    content: '',
    url: ''
  });
  
  // Handle canvas mouse down for dragging
  const handleCanvasMouseDown = (e) => {
    // Only start dragging if not clicking on an item
    if (e.target === canvasRef.current) {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - position.x,
        y: e.clientY - position.y
      });
    }
  };
  
  // Handle canvas mouse move for dragging
  const handleCanvasMouseMove = (e) => {
    if (isDragging) {
      setPosition({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y
      });
    }
  };
  
  // Handle canvas mouse up to stop dragging
  const handleCanvasMouseUp = () => {
    setIsDragging(false);
  };
  
  // Handle canvas mouse leave to stop dragging
  const handleCanvasMouseLeave = () => {
    setIsDragging(false);
  };
  
  // Handle zoom in
  const handleZoomIn = () => {
    setScale(prevScale => Math.min(prevScale + 0.1, 2));
  };
  
  // Handle zoom out
  const handleZoomOut = () => {
    setScale(prevScale => Math.max(prevScale - 0.1, 0.5));
  };
  
  // Handle reset view
  const handleResetView = () => {
    setScale(1);
    setPosition({ x: 0, y: 0 });
  };
  
  // Handle item selection
  const handleSelectItem = (item) => {
    setSelectedItem(item);
  };
  
  // Handle item context menu
  const handleItemContextMenu = (event, item) => {
    event.preventDefault();
    setSelectedItem(item);
    setMenuAnchorEl(event.currentTarget);
  };
  
  // Handle menu close
  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };
  
  // Handle add menu open
  const handleAddMenuOpen = (event) => {
    setAddMenuAnchorEl(event.currentTarget);
  };
  
  // Handle add menu close
  const handleAddMenuClose = () => {
    setAddMenuAnchorEl(null);
  };
  
  // Handle edit item
  const handleEditItem = () => {
    setNewItemType(selectedItem.type);
    setNewItemData({
      title: selectedItem.content.title || '',
      content: selectedItem.content.text || selectedItem.content.items?.map(i => i.text).join('\n') || '',
      url: selectedItem.content.url || ''
    });
    setItemDialogOpen(true);
    handleMenuClose();
  };
  
  // Handle delete item
  const handleDeleteItem = () => {
    onDeleteItem(selectedItem.id);
    handleMenuClose();
  };
  
  // Handle add new item
  const handleAddNewItem = (type) => {
    setNewItemType(type);
    setNewItemData({
      title: '',
      content: '',
      url: ''
    });
    setItemDialogOpen(true);
    handleAddMenuClose();
  };
  
  // Handle item dialog close
  const handleItemDialogClose = () => {
    setItemDialogOpen(false);
  };
  
  // Handle item dialog save
  const handleItemDialogSave = () => {
    const position = selectedItem ? selectedItem.position : {
      x: Math.random() * 600,
      y: Math.random() * 400
    };
    
    let content;
    switch (newItemType) {
      case 'note':
        content = {
          title: newItemData.title,
          text: newItemData.content
        };
        break;
      case 'checklist':
        content = {
          title: newItemData.title,
          items: newItemData.content.split('\n').map(text => ({
            text,
            checked: false
          }))
        };
        break;
      case 'file':
        content = {
          title: newItemData.title,
          url: newItemData.url
        };
        break;
      case 'link':
        content = {
          title: newItemData.title,
          url: newItemData.url
        };
        break;
      default:
        content = {};
    }
    
    if (selectedItem) {
      // Update existing item
      onUpdateItem({
        ...selectedItem,
        content
      });
    } else {
      // Add new item
      onAddItem({
        id: `item-${Date.now()}`,
        type: newItemType,
        content,
        position
      });
    }
    
    setItemDialogOpen(false);
  };
  
  // Handle item drag
  const handleItemDrag = (id, newPosition) => {
    const item = board.items.find(item => item.id === id);
    if (item) {
      onUpdateItem({
        ...item,
        position: newPosition
      });
    }
  };
  
  // Create board items
  const renderBoardItems = () => {
    if (!board || !board.items) return null;
    
    return board.items.map(item => {
      const isSelected = selectedItem && selectedItem.id === item.id;
      
      // Common props for all item types
      const itemProps = {
        key: item.id,
        item,
        isSelected,
        scale,
        onSelect: () => handleSelectItem(item),
        onContextMenu: (e) => handleItemContextMenu(e, item),
        onDrag: handleItemDrag,
        readOnly
      };
      
      // Render appropriate component based on item type
      switch (item.type) {
        case 'note':
          return <BoardNote {...itemProps} />;
        case 'checklist':
          return <BoardChecklist {...itemProps} />;
        case 'file':
          return <BoardFile {...itemProps} />;
        case 'link':
          return <BoardLink {...itemProps} />;
        default:
          return null;
      }
    });
  };
  
  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      {/* Toolbar */}
      <Paper sx={{ p: 1, mb: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box>
          <Typography variant="h6" component="span" sx={{ mr: 2 }}>
            {board?.name || 'Board Canvas'}
          </Typography>
          <Chip 
            label={board?.type?.charAt(0).toUpperCase() + board?.type?.slice(1) || 'Board'} 
            color="primary"
            size="small"
          />
        </Box>
        
        <Box>
          {!readOnly && (
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddMenuOpen}
              sx={{ mr: 1 }}
            >
              Add Item
            </Button>
          )}
          
          <Tooltip title="Zoom In">
            <IconButton onClick={handleZoomIn} size="small">
              <ZoomInIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Zoom Out">
            <IconButton onClick={handleZoomOut} size="small">
              <ZoomOutIcon />
            </IconButton>
          </Tooltip>
          
          <Tooltip title="Reset View">
            <IconButton onClick={handleResetView} size="small">
              <CenterFocusStrongIcon />
            </IconButton>
          </Tooltip>
          
          {!readOnly && (
            <Button
              variant="outlined"
              startIcon={<SaveIcon />}
              onClick={() => onSave(board)}
              sx={{ ml: 1 }}
            >
              Save Board
            </Button>
          )}
        </Box>
      </Paper>
      
      {/* Canvas */}
      <Paper 
        ref={canvasRef}
        sx={{ 
          flexGrow: 1, 
          position: 'relative', 
          overflow: 'hidden',
          cursor: isDragging ? 'grabbing' : 'grab',
          bgcolor: theme.palette.mode === 'dark' ? 'grey.900' : 'grey.100'
        }}
        onMouseDown={handleCanvasMouseDown}
        onMouseMove={handleCanvasMouseMove}
        onMouseUp={handleCanvasMouseUp}
        onMouseLeave={handleCanvasMouseLeave}
      >
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            transform: `translate(${position.x}px, ${position.y}px) scale(${scale})`,
            transformOrigin: '0 0'
          }}
        >
          {/* Grid background */}
          <Box
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '2000px',
              height: '2000px',
              backgroundImage: `linear-gradient(${theme.palette.divider} 1px, transparent 1px), 
                               linear-gradient(90deg, ${theme.palette.divider} 1px, transparent 1px)`,
              backgroundSize: '20px 20px',
              transform: 'translate(-1000px, -1000px)'
            }}
          />
          
          {/* Board items */}
          {renderBoardItems()}
        </Box>
        
        {/* Empty state */}
        {(!board?.items || board.items.length === 0) && (
          <Box
            sx={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              textAlign: 'center',
              p: 3
            }}
          >
            <Typography variant="h6" color="text.secondary" gutterBottom>
              This board is empty
            </Typography>
            {!readOnly && (
              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={handleAddMenuOpen}
              >
                Add Your First Item
              </Button>
            )}
          </Box>
        )}
      </Paper>
      
      {/* Item context menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEditItem} disabled={readOnly}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem onClick={handleDeleteItem} disabled={readOnly}>
          <ListItemIcon>
            <DeleteIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>
      
      {/* Add item menu */}
      <Menu
        anchorEl={addMenuAnchorEl}
        open={Boolean(addMenuAnchorEl)}
        onClose={handleAddMenuClose}
      >
        <MenuItem onClick={() => handleAddNewItem('note')}>
          <ListItemIcon>
            <NoteAddIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Add Note</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleAddNewItem('checklist')}>
          <ListItemIcon>
            <CheckBoxIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Add Checklist</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleAddNewItem('file')}>
          <ListItemIcon>
            <AttachFileIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Add File</ListItemText>
        </MenuItem>
        <MenuItem onClick={() => handleAddNewItem('link')}>
          <ListItemIcon>
            <LinkIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Add Link</ListItemText>
        </MenuItem>
      </Menu>
      
      {/* Item dialog */}
      <Dialog
        open={itemDialogOpen}
        onClose={handleItemDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <Typography variant="h6">
              {selectedItem ? 'Edit' : 'Add'} {newItemType.charAt(0).toUpperCase() + newItemType.slice(1)}
            </Typography>
            <IconButton onClick={handleItemDialogClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent dividers>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 1 }}>
            {/* Title field for all item types */}
            <TextField
              label="Title"
              fullWidth
              value={newItemData.title}
              onChange={(e) => setNewItemData({ ...newItemData, title: e.target.value })}
            />
            
            {/* Content field for notes and checklists */}
            {(newItemType === 'note' || newItemType === 'checklist') && (
              <TextField
                label={newItemType === 'note' ? 'Content' : 'Items (one per line)'}
                multiline
                rows={5}
                fullWidth
                value={newItemData.content}
                onChange={(e) => setNewItemData({ ...newItemData, content: e.target.value })}
                placeholder={newItemType === 'checklist' ? 'Enter items, one per line' : ''}
              />
            )}
            
            {/* URL field for files and links */}
            {(newItemType === 'file' || newItemType === 'link') && (
              <TextField
                label="URL"
                fullWidth
                value={newItemData.url}
                onChange={(e) => setNewItemData({ ...newItemData, url: e.target.value })}
                placeholder={newItemType === 'file' ? 'File URL' : 'Link URL'}
              />
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleItemDialogClose}>Cancel</Button>
          <Button 
            variant="contained" 
            onClick={handleItemDialogSave}
            disabled={!newItemData.title || ((newItemType === 'file' || newItemType === 'link') && !newItemData.url)}
          >
            {selectedItem ? 'Update' : 'Add'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BoardCanvas;
