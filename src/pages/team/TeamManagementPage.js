import React, { useState } from "react";
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  TextField,
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  ListItemSecondaryAction,
  IconButton,
  Tabs,
  Tab,
  Badge,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { useThemeContext } from "../../contexts/ThemeContext";
import {
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Person as PersonIcon,
  Group as GroupIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
  Work as WorkIcon,
  AdminPanelSettings as AdminIcon,
  SupervisorAccount as ManagerIcon,
  Engineering as TechnicianIcon,
  AccountCircle as UserIcon,
  MoreVert as MoreVertIcon,
  Search as SearchIcon,
} from "@mui/icons-material";

const TeamManagementPage = () => {
  const { theme } = useThemeContext();
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [openAddDialog, setOpenAddDialog] = useState(false);
  const [openEditDialog, setOpenEditDialog] = useState(false);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [menuAnchorEl, setMenuAnchorEl] = useState(null);

  // Mock team data
  const [teamMembers, setTeamMembers] = useState([
    {
      id: 1,
      name: "John Smith",
      email: "john.smith@example.com",
      phone: "+1 (555) 123-4567",
      position: "Maintenance Manager",
      department: "Operations",
      role: "admin",
      status: "active",
      avatar: "https://via.placeholder.com/40?text=JS",
    },
    {
      id: 2,
      name: "Sarah Johnson",
      email: "sarah.johnson@example.com",
      phone: "+1 (555) 234-5678",
      position: "Maintenance Technician",
      department: "Operations",
      role: "technician",
      status: "active",
      avatar: "https://via.placeholder.com/40?text=SJ",
    },
    {
      id: 3,
      name: "Mike Williams",
      email: "mike.williams@example.com",
      phone: "+1 (555) 345-6789",
      position: "Equipment Specialist",
      department: "Operations",
      role: "technician",
      status: "active",
      avatar: "https://via.placeholder.com/40?text=MW",
    },
    {
      id: 4,
      name: "Emily Davis",
      email: "emily.davis@example.com",
      phone: "+1 (555) 456-7890",
      position: "Operations Director",
      department: "Management",
      role: "manager",
      status: "active",
      avatar: "https://via.placeholder.com/40?text=ED",
    },
    {
      id: 5,
      name: "Robert Brown",
      email: "robert.brown@example.com",
      phone: "+1 (555) 567-8901",
      position: "Inventory Specialist",
      department: "Warehouse",
      role: "user",
      status: "inactive",
      avatar: "https://via.placeholder.com/40?text=RB",
    },
  ]);

  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    phone: "",
    position: "",
    department: "",
    role: "user",
  });

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleAddDialogOpen = () => {
    setOpenAddDialog(true);
  };

  const handleAddDialogClose = () => {
    setOpenAddDialog(false);
    setNewUser({
      name: "",
      email: "",
      phone: "",
      position: "",
      department: "",
      role: "user",
    });
  };

  const handleEditDialogOpen = (user) => {
    setSelectedUser(user);
    setOpenEditDialog(true);
    setMenuAnchorEl(null);
  };

  const handleEditDialogClose = () => {
    setOpenEditDialog(false);
    setSelectedUser(null);
  };

  const handleDeleteDialogOpen = (user) => {
    setSelectedUser(user);
    setOpenDeleteDialog(true);
    setMenuAnchorEl(null);
  };

  const handleDeleteDialogClose = () => {
    setOpenDeleteDialog(false);
    setSelectedUser(null);
  };

  const handleMenuOpen = (event, user) => {
    setMenuAnchorEl(event.currentTarget);
    setSelectedUser(user);
  };

  const handleMenuClose = () => {
    setMenuAnchorEl(null);
  };

  const handleNewUserChange = (e) => {
    const { name, value } = e.target;
    setNewUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleEditUserChange = (e) => {
    const { name, value } = e.target;
    setSelectedUser((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddUser = () => {
    // In a real app, this would call an API to add the user
    const newId = Math.max(...teamMembers.map((user) => user.id)) + 1;
    const nameInitials = newUser.name
      .split(" ")
      .map((n) => n[0])
      .join("");

    const userToAdd = {
      ...newUser,
      id: newId,
      status: "active",
      avatar: `https://via.placeholder.com/40?text=${nameInitials}`,
    };

    setTeamMembers([...teamMembers, userToAdd]);
    handleAddDialogClose();
  };

  const handleUpdateUser = () => {
    // In a real app, this would call an API to update the user
    setTeamMembers(
      teamMembers.map((user) =>
        user.id === selectedUser.id ? selectedUser : user
      )
    );
    handleEditDialogClose();
  };

  const handleDeleteUser = () => {
    // In a real app, this would call an API to delete the user
    setTeamMembers(teamMembers.filter((user) => user.id !== selectedUser.id));
    handleDeleteDialogClose();
  };

  const getFilteredTeamMembers = () => {
    let filtered = [...teamMembers];

    // Filter by tab
    if (tabValue === 1) {
      filtered = filtered.filter(
        (user) => user.role === "admin" || user.role === "manager"
      );
    } else if (tabValue === 2) {
      filtered = filtered.filter((user) => user.role === "technician");
    } else if (tabValue === 3) {
      filtered = filtered.filter((user) => user.role === "user");
    } else if (tabValue === 4) {
      filtered = filtered.filter((user) => user.status === "inactive");
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query) ||
          user.position.toLowerCase().includes(query) ||
          user.department.toLowerCase().includes(query)
      );
    }

    return filtered;
  };

  const getRoleIcon = (role) => {
    switch (role) {
      case "admin":
        return <AdminIcon color="error" />;
      case "manager":
        return <ManagerIcon color="warning" />;
      case "technician":
        return <TechnicianIcon color="info" />;
      case "user":
        return <UserIcon color="action" />;
      default:
        return <UserIcon color="action" />;
    }
  };

  const getRoleChip = (role) => {
    switch (role) {
      case "admin":
        return <Chip label="Admin" size="small" color="error" />;
      case "manager":
        return <Chip label="Manager" size="small" color="warning" />;
      case "technician":
        return <Chip label="Technician" size="small" color="info" />;
      case "user":
        return <Chip label="User" size="small" color="default" />;
      default:
        return <Chip label="User" size="small" color="default" />;
    }
  };

  const getStatusChip = (status) => {
    return status === "active" ? (
      <Chip label="Active" size="small" color="success" variant="outlined" />
    ) : (
      <Chip label="Inactive" size="small" color="default" variant="outlined" />
    );
  };

  const filteredTeamMembers = getFilteredTeamMembers();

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
        <Typography variant="h4" component="h1">
          Team Management
        </Typography>

        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={handleAddDialogOpen}
        >
          Add Team Member
        </Button>
      </Box>

      {/* Tabs and Search */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Tabs
          value={tabValue}
          onChange={handleTabChange}
          aria-label="team tabs"
        >
          <Tab label="All Members" />
          <Tab label="Admins & Managers" />
          <Tab label="Technicians" />
          <Tab label="Users" />
          <Tab label="Inactive" />
        </Tabs>

        <TextField
          placeholder="Search team members..."
          size="small"
          value={searchQuery}
          onChange={handleSearchChange}
          sx={{ minWidth: 250 }}
          InputProps={{
            startAdornment: (
              <SearchIcon
                fontSize="small"
                sx={{ mr: 1, color: "text.secondary" }}
              />
            ),
          }}
        />
      </Box>

      {/* Team Members Table */}
      <Paper elevation={2} sx={{ borderRadius: 2 }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Position</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredTeamMembers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center" }}>
                      <Avatar
                        src={user.avatar}
                        alt={user.name}
                        sx={{ mr: 2, width: 40, height: 40 }}
                      />
                      <Typography variant="body1">{user.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{user.position}</TableCell>
                  <TableCell>{user.department}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>{getRoleChip(user.role)}</TableCell>
                  <TableCell>{getStatusChip(user.status)}</TableCell>
                  <TableCell>
                    <IconButton onClick={(e) => handleMenuOpen(e, user)}>
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}

              {filteredTeamMembers.length === 0 && (
                <TableRow>
                  <TableCell colSpan={7} align="center" sx={{ py: 3 }}>
                    <Typography variant="body1" color="text.secondary">
                      No team members found
                    </Typography>
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mb: 2 }}
                    >
                      {searchQuery
                        ? "Try adjusting your search"
                        : "Add team members to get started"}
                    </Typography>
                    {!searchQuery && (
                      <Button
                        variant="contained"
                        startIcon={<AddIcon />}
                        onClick={handleAddDialogOpen}
                      >
                        Add Team Member
                      </Button>
                    )}
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* User Action Menu */}
      <Menu
        anchorEl={menuAnchorEl}
        open={Boolean(menuAnchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={() => handleEditDialogOpen(selectedUser)}>
          <ListItemIcon>
            <EditIcon fontSize="small" />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => {
            setTeamMembers(
              teamMembers.map((user) =>
                user.id === selectedUser.id
                  ? {
                      ...user,
                      status: user.status === "active" ? "inactive" : "active",
                    }
                  : user
              )
            );
            handleMenuClose();
          }}
        >
          <ListItemIcon>
            {selectedUser && selectedUser.status === "active" ? (
              <BlockIcon fontSize="small" />
            ) : (
              <CheckCircleIcon fontSize="small" />
            )}
          </ListItemIcon>
          <ListItemText>
            {selectedUser && selectedUser.status === "active"
              ? "Deactivate"
              : "Activate"}
          </ListItemText>
        </MenuItem>
        <MenuItem
          onClick={() => handleDeleteDialogOpen(selectedUser)}
          sx={{ color: "error.main" }}
        >
          <ListItemIcon>
            <DeleteIcon fontSize="small" color="error" />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </Menu>

      {/* Add User Dialog */}
      <Dialog
        open={openAddDialog}
        onClose={handleAddDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Add Team Member</DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={newUser.name}
                onChange={handleNewUserChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={newUser.email}
                onChange={handleNewUserChange}
                required
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Phone"
                name="phone"
                value={newUser.phone}
                onChange={handleNewUserChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Position"
                name="position"
                value={newUser.position}
                onChange={handleNewUserChange}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Department"
                name="department"
                value={newUser.department}
                onChange={handleNewUserChange}
              />
            </Grid>
            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Role</InputLabel>
                <Select
                  name="role"
                  value={newUser.role}
                  onChange={handleNewUserChange}
                  label="Role"
                >
                  <MenuItem value="admin">Admin</MenuItem>
                  <MenuItem value="manager">Manager</MenuItem>
                  <MenuItem value="technician">Technician</MenuItem>
                  <MenuItem value="user">User</MenuItem>
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleAddDialogClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleAddUser}
            disabled={!newUser.name || !newUser.email}
          >
            Add
          </Button>
        </DialogActions>
      </Dialog>

      {/* Edit User Dialog */}
      <Dialog
        open={openEditDialog}
        onClose={handleEditDialogClose}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle>Edit Team Member</DialogTitle>
        <DialogContent>
          {selectedUser && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Full Name"
                  name="name"
                  value={selectedUser.name}
                  onChange={handleEditUserChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Email"
                  name="email"
                  type="email"
                  value={selectedUser.email}
                  onChange={handleEditUserChange}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Phone"
                  name="phone"
                  value={selectedUser.phone}
                  onChange={handleEditUserChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Position"
                  name="position"
                  value={selectedUser.position}
                  onChange={handleEditUserChange}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Department"
                  name="department"
                  value={selectedUser.department}
                  onChange={handleEditUserChange}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Role</InputLabel>
                  <Select
                    name="role"
                    value={selectedUser.role}
                    onChange={handleEditUserChange}
                    label="Role"
                  >
                    <MenuItem value="admin">Admin</MenuItem>
                    <MenuItem value="manager">Manager</MenuItem>
                    <MenuItem value="technician">Technician</MenuItem>
                    <MenuItem value="user">User</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <FormControl fullWidth>
                  <InputLabel>Status</InputLabel>
                  <Select
                    name="status"
                    value={selectedUser.status}
                    onChange={handleEditUserChange}
                    label="Status"
                  >
                    <MenuItem value="active">Active</MenuItem>
                    <MenuItem value="inactive">Inactive</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleEditDialogClose}>Cancel</Button>
          <Button
            variant="contained"
            onClick={handleUpdateUser}
            disabled={
              !selectedUser || !selectedUser.name || !selectedUser.email
            }
          >
            Update
          </Button>
        </DialogActions>
      </Dialog>

      {/* Delete User Dialog */}
      <Dialog open={openDeleteDialog} onClose={handleDeleteDialogClose}>
        <DialogTitle>Delete Team Member</DialogTitle>
        <DialogContent>
          <Typography variant="body1">
            Are you sure you want to delete {selectedUser?.name}? This action
            cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>Cancel</Button>
          <Button variant="contained" color="error" onClick={handleDeleteUser}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

// Import these icons for the user menu
const BlockIcon = () => <span>🚫</span>;
const CheckCircleIcon = () => <span>✅</span>;

export default TeamManagementPage;
