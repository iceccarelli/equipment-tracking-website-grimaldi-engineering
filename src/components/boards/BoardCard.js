import React from 'react';
import { Link } from 'react-router-dom';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Box,
  Chip,
  IconButton,
  Tooltip,
  Divider,
  Avatar,
  AvatarGroup,
  useTheme
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Share as ShareIcon,
  MoreVert as MoreVertIcon,
  ViewKanban as ViewKanbanIcon,
  Description as DescriptionIcon,
  CheckCircle as CheckCircleIcon,
  InsertLink as InsertLinkIcon,
  Image as ImageIcon
} from '@mui/icons-material';
import { format } from 'date-fns';

// Format date
const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  return format(new Date(dateString), 'MMM d, yyyy');
};

// Get board type color
const getBoardTypeColor = (type) => {
  switch (type) {
    case 'planning':
      return 'primary';
    case 'scheduling':
      return 'secondary';
    case 'documentation':
      return 'success';
    default:
      return 'default';
  }
};

// Get item type icon
const getItemTypeIcon = (type) => {
  switch (type) {
    case 'note':
      return <DescriptionIcon fontSize="small" />;
    case 'checklist':
      return <CheckCircleIcon fontSize="small" />;
    case 'file':
      return <ImageIcon fontSize="small" />;
    case 'link':
      return <InsertLinkIcon fontSize="small" />;
    default:
      return null;
  }
};

const BoardCard = ({ board, onEdit, onDelete, onShare }) => {
  const theme = useTheme();
  const {
    id,
    name,
    description,
    type,
    items = [],
    createdBy,
    createdAt,
    updatedAt
  } = board;
  
  // Count items by type
  const itemCounts = items.reduce((acc, item) => {
    acc[item.type] = (acc[item.type] || 0) + 1;
    return acc;
  }, {});
  
  // Get collaborators (demo data)
  const collaborators = [
    { id: 1, name: 'John Doe', avatar: null },
    { id: 2, name: 'Jane Smith', avatar: null },
    { id: 3, name: 'Bob Johnson', avatar: null }
  ];
  
  return (
    <Card 
      sx={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column',
        transition: 'transform 0.2s, box-shadow 0.2s',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 6
        }
      }}
    >
      {/* Board type indicator */}
      <Box 
        sx={{ 
          height: 4, 
          bgcolor: `${getBoardTypeColor(type)}.main`,
          borderTopLeftRadius: theme.shape.borderRadius,
          borderTopRightRadius: theme.shape.borderRadius
        }} 
      />
      
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        {/* Header */}
        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
          <Chip 
            label={type.charAt(0).toUpperCase() + type.slice(1)} 
            color={getBoardTypeColor(type)}
            size="small"
          />
          <Typography variant="caption" color="text.secondary">
            Updated {formatDate(updatedAt)}
          </Typography>
        </Box>
        
        {/* Title */}
        <Typography 
          variant="h6" 
          component={Link} 
          to={`/boards/${id}`}
          sx={{ 
            textDecoration: 'none',
            color: 'text.primary',
            '&:hover': {
              color: 'primary.main'
            }
          }}
        >
          {name}
        </Typography>
        
        {/* Description */}
        <Typography 
          variant="body2" 
          color="text.secondary" 
          sx={{ 
            mb: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden',
            textOverflow: 'ellipsis'
          }}
        >
          {description || 'No description provided'}
        </Typography>
        
        {/* Item counts */}
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mt: 2 }}>
          {Object.entries(itemCounts).map(([type, count]) => (
            <Chip
              key={type}
              icon={getItemTypeIcon(type)}
              label={`${count} ${type}${count !== 1 ? 's' : ''}`}
              size="small"
              variant="outlined"
            />
          ))}
          {Object.keys(itemCounts).length === 0 && (
            <Typography variant="body2" color="text.secondary">
              No items yet
            </Typography>
          )}
        </Box>
      </CardContent>
      
      <Divider />
      
      {/* Footer */}
      <CardActions sx={{ justifyContent: 'space-between', px: 2, py: 1 }}>
        <Box>
          <Tooltip title="Edit">
            <IconButton size="small" onClick={() => onEdit(id)}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="Share">
            <IconButton size="small" onClick={() => onShare(id)}>
              <ShareIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="View Board">
            <IconButton 
              size="small" 
              component={Link} 
              to={`/boards/${id}`}
            >
              <ViewKanbanIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
        
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <AvatarGroup max={3} sx={{ mr: 1 }}>
            {collaborators.map((user) => (
              <Tooltip key={user.id} title={user.name}>
                <Avatar 
                  sx={{ width: 24, height: 24, fontSize: '0.75rem' }}
                  src={user.avatar}
                >
                  {user.name.charAt(0).toUpperCase()}
                </Avatar>
              </Tooltip>
            ))}
          </AvatarGroup>
          
          <Tooltip title="Delete">
            <IconButton size="small" onClick={() => onDelete(id)}>
              <DeleteIcon fontSize="small" />
            </IconButton>
          </Tooltip>
          <Tooltip title="More Options">
            <IconButton size="small">
              <MoreVertIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        </Box>
      </CardActions>
    </Card>
  );
};

export default BoardCard;
