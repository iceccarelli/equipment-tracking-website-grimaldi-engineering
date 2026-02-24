import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Tabs,
  Tab,
  IconButton,
  Menu,
  MenuItem,
  Divider,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tooltip,
  Card,
  CardContent,
} from "@mui/material";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  Share as ShareIcon,
  Add as AddIcon,
  ContentCopy as DuplicateIcon,
  Download as DownloadIcon,
  Print as PrintIcon,
  MoreVert as MoreVertIcon,
  Close as CloseIcon,
  NoteAdd as NoteIcon,
  CheckBox as ChecklistIcon,
  AttachFile as FileIcon,
  Link as LinkIcon,
  Image as ImageIcon,
  ArrowBack as ArrowBackIcon,
} from "@mui/icons-material";

const BoardDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { theme } = useThemeContext();
  const [tabValue, setTabValue] = useState(0);
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);
  const [addItemAnchorEl, setAddItemAnchorEl] = useState(null);
  const [shareDialogOpen, setShareDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  // Mock board data
  const board = {
    id,
    name: "Equipment Maintenance Schedule",
    type: "schedule",
    description: "Track maintenance schedules and tasks for all equipment",
    createdBy: "John Smith",
    createdAt: "2023-03-15",
    updatedAt: "2023-04-01",
    color: "#4caf50",
    collaborators: [
      { id: 1, name: "John Smith", email: "john@example.com", role: "owner" },
      {
        id: 2,
        name: "Sarah Johnson",
        email: "sarah@example.com",
        role: "editor",
      },
      {
        id: 3,
        name: "Mike Williams",
        email: "mike@example.com",
        role: "viewer",
      },
    ],
    items: [
      {
        id: 1,
        type: "note",
        title: "Forklift Maintenance",
        content:
          "Schedule monthly maintenance for all forklifts. Check hydraulic systems, brakes, and tires.",
        position: { x: 100, y: 100 },
        color: "#ffeb3b",
        createdAt: "2023-03-20",
      },
      {
        id: 2,
        type: "checklist",
        title: "Generator Inspection",
        items: [
          { id: 1, text: "Check oil levels", completed: true },
          { id: 2, text: "Inspect fuel system", completed: true },
          { id: 3, text: "Test battery", completed: false },
          { id: 4, text: "Run load test", completed: false },
        ],
        position: { x: 400, y: 150 },
        color: "#90caf9",
        createdAt: "2023-03-22",
      },
      {
        id: 3,
        type: "file",
        title: "Maintenance Manual",
        fileType: "pdf",
        fileName: "hvac_maintenance_guide.pdf",
        fileSize: "2.4 MB",
        position: { x: 200, y: 350 },
        color: "#f48fb1",
        createdAt: "2023-03-25",
      },
      {
        id: 4,
        type: "link",
        title: "Vendor Portal",
        url: "https://vendor.example.com",
        description: "Order parts and schedule service appointments",
        position: { x: 500, y: 400 },
        color: "#ce93d8",
        createdAt: "2023-03-28",
      },
      {
        id: 5,
        type: "image",
        title: "Equipment Diagram",
        imageUrl: "https://via.placeholder.com/300",
        position: { x: 700, y: 200 },
        color: "#80deea",
        createdAt: "2023-03-30",
      },
    ],
  };

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleMenuOpen = (event) => {
    setMenuAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const handleAddItemOpen = (event) => {
    setAddItemAnchorEl(event.currentTarget);
  };

  const handleAddItemClose = () => {
    setAddItemAnchorEl(null);
  };

  const handleShareDialogOpen = () => {
    handleMenuClose();
    setShareDialogOpen(true);
  };

  const handleShareDialogClose = () => {
    setShareDialogOpen(false);
  };

  const handleDeleteDialogOpen = () => {
    handleMenuClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteDialogClose = () => {
    setDeleteDialogOpen(false);
  };

  const handleDeleteBoard = () => {
    // In a real app, this would delete the board via API
    console.log("Deleting board:", id);
    handleDeleteDialogClose();
    navigate("/boards");
  };

  const handleAddItem = (type) => {
    // In a real app, this would add a new item to the board
    console.log("Adding item of type:", type);
    handleAddItemClose();
  };

  const renderBoardItem = (item) => {
    switch (item.type) {
      case "note":
        return (
          <Card
            sx={{
              width: 250,
              position: "absolute",
              top: item.position.y,
              left: item.position.x,
              bgcolor: item.color,
              color: theme.palette.getContrastText(item.color),
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                {item.title}
              </Typography>
              <Typography variant="body2">{item.content}</Typography>
            </CardContent>
          </Card>
        );

      case "checklist":
        return (
          <Card
            sx={{
              width: 250,
              position: "absolute",
              top: item.position.y,
              left: item.position.x,
              bgcolor: item.color,
              color: theme.palette.getContrastText(item.color),
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                {item.title}
              </Typography>
              {item.items.map((checkItem) => (
                <Box
                  key={checkItem.id}
                  sx={{ display: "flex", alignItems: "center", mb: 1 }}
                >
                  <Box
                    sx={{
                      width: 16,
                      height: 16,
                      border: "1px solid currentColor",
                      borderRadius: 0.5,
                      mr: 1,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.8rem",
                    }}
                  >
                    {checkItem.completed && "✓"}
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      textDecoration: checkItem.completed
                        ? "line-through"
                        : "none",
                      opacity: checkItem.completed ? 0.7 : 1,
                    }}
                  >
                    {checkItem.text}
                  </Typography>
                </Box>
              ))}
            </CardContent>
          </Card>
        );

      case "file":
        return (
          <Card
            sx={{
              width: 250,
              position: "absolute",
              top: item.position.y,
              left: item.position.x,
              bgcolor: item.color,
              color: theme.palette.getContrastText(item.color),
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                {item.title}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <FileIcon sx={{ mr: 1 }} />
                <Box>
                  <Typography variant="body2">{item.fileName}</Typography>
                  <Typography variant="caption">
                    {item.fileSize} • {item.fileType.toUpperCase()}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        );

      case "link":
        return (
          <Card
            sx={{
              width: 250,
              position: "absolute",
              top: item.position.y,
              left: item.position.x,
              bgcolor: item.color,
              color: theme.palette.getContrastText(item.color),
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                {item.title}
              </Typography>
              <Typography variant="body2" gutterBottom>
                {item.description}
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <LinkIcon sx={{ mr: 1, fontSize: "0.9rem" }} />
                <Typography
                  variant="caption"
                  component="a"
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {item.url}
                </Typography>
              </Box>
            </CardContent>
          </Card>
        );

      case "image":
        return (
          <Card
            sx={{
              width: 250,
              position: "absolute",
              top: item.position.y,
              left: item.position.x,
              bgcolor: item.color,
              color: theme.palette.getContrastText(item.color),
              boxShadow: 3,
            }}
          >
            <CardContent>
              <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                {item.title}
              </Typography>
              <Box
                component="img"
                src={item.imageUrl}
                alt={item.title}
                sx={{
                  width: "100%",
                  height: 150,
                  objectFit: "cover",
                  borderRadius: 1,
                }}
              />
            </CardContent>
          </Card>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Button
            component={RouterLink}
            to="/boards"
            startIcon={<ArrowBackIcon />}
            sx={{ mr: 2 }}
          >
            Back to Boards
          </Button>

          <Box>
            <Typography variant="h4" component="h1" gutterBottom>
              {board.name}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Created by {board.createdBy} • Last updated {board.updatedAt}
            </Typography>
          </Box>
        </Box>

        <Box>
          <Button
            variant="outlined"
            startIcon={<ShareIcon />}
            onClick={handleShareDialogOpen}
            sx={{ mr: 1 }}
          >
            Share
          </Button>

          <Button
            variant="outlined"
            startIcon={<EditIcon />}
            component={RouterLink}
            to={`/boards/edit/${id}`}
            sx={{ mr: 1 }}
          >
            Edit
          </Button>

          <Button variant="outlined" onClick={handleMenuOpen}>
            <MoreVertIcon />
          </Button>
          <Menu
            anchorEl={menuAnchorEl}
            open={Boolean(menuAnchorEl)}
            onClose={handleMenuClose}
          >
            <MenuItem onClick={handleMenuClose}>
              <DuplicateIcon fontSize="small" sx={{ mr: 1 }} />
              Duplicate
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <DownloadIcon fontSize="small" sx={{ mr: 1 }} />
              Export
            </MenuItem>
            <MenuItem onClick={handleMenuClose}>
              <PrintIcon fontSize="small" sx={{ mr: 1 }} />
              Print
            </MenuItem>
            <Divider />
            <MenuItem
              onClick={handleDeleteDialogOpen}
              sx={{ color: "error.main" }}
            >
              <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
              Delete
            </MenuItem>
          </Menu>
        </Box>
      </Box>

      {/* Tabs */}
      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 3 }}>
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="board tabs"
        >
          <Tab label="Board" />
          <Tab label="Activity" />
          <Tab label="Settings" />
        </Tabs>
      </Box>

      {/* Board Canvas */}
      {tabValue === 0 && (
        <>
          <Box sx={{ mb: 2 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleAddItemOpen}
            >
              Add Item
            </Button>
            <Menu
              anchorEl={addItemAnchorEl}
              open={Boolean(addItemAnchorEl)}
              onClose={handleAddItemClose}
            >
              <MenuItem onClick={() => handleAddItem("note")}>
                <NoteIcon fontSize="small" sx={{ mr: 1 }} />
                Note
              </MenuItem>
              <MenuItem onClick={() => handleAddItem("checklist")}>
                <ChecklistIcon fontSize="small" sx={{ mr: 1 }} />
                Checklist
              </MenuItem>
              <MenuItem onClick={() => handleAddItem("file")}>
                <FileIcon fontSize="small" sx={{ mr: 1 }} />
                File
              </MenuItem>
              <MenuItem onClick={() => handleAddItem("link")}>
                <LinkIcon fontSize="small" sx={{ mr: 1 }} />
                Link
              </MenuItem>
              <MenuItem onClick={() => handleAddItem("image")}>
                <ImageIcon fontSize="small" sx={{ mr: 1 }} />
                Image
              </MenuItem>
            </Menu>
          </Box>

          <Paper
            elevation={0}
            sx={{
              height: "calc(100vh - 250px)",
              position: "relative",
              overflow: "auto",
              bgcolor:
                theme.palette.mode === "dark"
                  ? "rgba(255,255,255,0.05)"
                  : "rgba(0,0,0,0.03)",
              borderRadius: 2,
            }}
          >
            {board.items.map((item) => (
              <Box key={item.id} sx={{ position: "absolute", top: 0, left: 0 }}>
                {renderBoardItem(item)}
              </Box>
            ))}
          </Paper>
        </>
      )}

      {/* Activity Tab */}
      {tabValue === 1 && (
        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Activity Log
          </Typography>

          <Box sx={{ mb: 3 }}>
            <Typography variant="subtitle2" color="text.secondary">
              April 1, 2023
            </Typography>
            <Box sx={{ ml: 2, mt: 1 }}>
              <Box sx={{ display: "flex", mb: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  JS
                </Box>
                <Box>
                  <Typography variant="body2">
                    <strong>John Smith</strong> added a new checklist item "Run
                    load test"
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    2:45 PM
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex", mb: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "secondary.main",
                    color: "secondary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  SJ
                </Box>
                <Box>
                  <Typography variant="body2">
                    <strong>Sarah Johnson</strong> marked "Check oil levels" as
                    complete
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    11:20 AM
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>

          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              March 30, 2023
            </Typography>
            <Box sx={{ ml: 2, mt: 1 }}>
              <Box sx={{ display: "flex", mb: 2 }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "primary.main",
                    color: "primary.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  JS
                </Box>
                <Box>
                  <Typography variant="body2">
                    <strong>John Smith</strong> added "Equipment Diagram" image
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    4:15 PM
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ display: "flex" }}>
                <Box
                  sx={{
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    bgcolor: "error.main",
                    color: "error.contrastText",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    mr: 2,
                  }}
                >
                  MW
                </Box>
                <Box>
                  <Typography variant="body2">
                    <strong>Mike Williams</strong> added "Vendor Portal" link
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    10:30 AM
                  </Typography>
                </Box>
              </Box>
            </Box>
          </Box>
        </Paper>
      )}

      {/* Settings Tab */}
      {tabValue === 2 && (
        <Paper
          elevation={2}
          sx={{
            p: 3,
            borderRadius: 2,
          }}
        >
          <Typography variant="h6" gutterBottom>
            Board Settings
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Board Name"
                value={board.name}
                margin="normal"
              />

              <TextField
                fullWidth
                label="Description"
                value={board.description}
                multiline
                rows={3}
                margin="normal"
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Typography variant="subtitle1" gutterBottom>
                Collaborators
              </Typography>

              {board.collaborators.map((collaborator) => (
                <Box
                  key={collaborator.id}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    mb: 2,
                    p: 2,
                    borderRadius: 1,
                    bgcolor:
                      theme.palette.mode === "dark"
                        ? "rgba(255,255,255,0.05)"
                        : "rgba(0,0,0,0.03)",
                  }}
                >
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Box
                      sx={{
                        width: 40,
                        height: 40,
                        borderRadius: "50%",
                        bgcolor: "primary.main",
                        color: "primary.contrastText",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        mr: 2,
                      }}
                    >
                      {collaborator.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </Box>
                    <Box>
                      <Typography variant="body2">
                        {collaborator.name}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {collaborator.email}
                      </Typography>
                    </Box>
                  </Box>

                  <Box>
                    <Typography
                      variant="caption"
                      sx={{
                        textTransform: "uppercase",
                        fontWeight: "bold",
                        color:
                          collaborator.role === "owner"
                            ? "primary.main"
                            : collaborator.role === "editor"
                            ? "success.main"
                            : "text.secondary",
                      }}
                    >
                      {collaborator.role}
                    </Typography>
                  </Box>
                </Box>
              ))}

              <Button
                variant="outlined"
                startIcon={<AddIcon />}
                onClick={handleShareDialogOpen}
                sx={{ mt: 1 }}
              >
                Add Collaborator
              </Button>
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />

              <Typography variant="subtitle1" color="error" gutterBottom>
                Danger Zone
              </Typography>

              <Button
                variant="outlined"
                color="error"
                startIcon={<DeleteIcon />}
                onClick={handleDeleteDialogOpen}
              >
                Delete Board
              </Button>
            </Grid>
          </Grid>
        </Paper>
      )}

      {/* Share Dialog */}
      <Dialog
        open={shareDialogOpen}
        onClose={handleShareDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            Share Board
            <IconButton onClick={handleShareDialogClose} size="small">
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>
        </DialogTitle>
        <DialogContent>
          <Typography variant="subtitle2" gutterBottom>
            Share Link
          </Typography>
          <TextField
            fullWidth
            value={`https://equipment-tracker.example.com/boards/shared/${id}`}
            InputProps={{
              readOnly: true,
              endAdornment: (
                <Button variant="contained" size="small">
                  Copy
                </Button>
              ),
            }}
            sx={{ mb: 3 }}
          />

          <Typography variant="subtitle2" gutterBottom>
            Add People
          </Typography>
          <TextField
            fullWidth
            placeholder="Enter email addresses"
            helperText="Separate multiple emails with commas"
            sx={{ mb: 3 }}
          />

          <Typography variant="subtitle2" gutterBottom>
            Permission
          </Typography>
          <TextField
            select
            fullWidth
            defaultValue="view"
            helperText="Choose what people can do with this board"
          >
            <MenuItem value="view">Can view</MenuItem>
            <MenuItem value="comment">Can comment</MenuItem>
            <MenuItem value="edit">Can edit</MenuItem>
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleShareDialogClose}>Cancel</Button>
          <Button variant="contained" onClick={handleShareDialogClose}>
            Share
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteDialogOpen} onClose={handleDeleteDialogClose}>
        <DialogTitle>Delete Board</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to delete "{board.name}"? This action cannot
            be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleDeleteBoard}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default BoardDetailPage;
