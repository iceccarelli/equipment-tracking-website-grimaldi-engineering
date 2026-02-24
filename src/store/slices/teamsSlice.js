import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Sample initial data
const initialTeamMembers = [
  {
    id: "user-1",
    name: "John Doe",
    email: "john.doe@example.com",
    role: "admin",
    avatar: "https://i.pravatar.cc/150?img=1",
    department: "Maintenance",
    joinedAt: "2023-01-15T08:30:00.000Z",
  },
  {
    id: "user-2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    role: "technician",
    avatar: "https://i.pravatar.cc/150?img=2",
    department: "Operations",
    joinedAt: "2023-02-20T09:15:00.000Z",
  },
];

// Async thunks
export const fetchTeamMembers = createAsyncThunk(
  "teams/fetchTeamMembers",
  async (_, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return initialTeamMembers;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addTeamMember = createAsyncThunk(
  "teams/addTeamMember",
  async (memberData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        ...memberData,
        id: `user-${Date.now()}`,
        joinedAt: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const teamsSlice = createSlice({
  name: "teams",
  initialState: {
    members: [],
    loading: false,
    error: null,
  },
  reducers: {
    updateMemberRole: (state, action) => {
      const { memberId, role } = action.payload;
      const member = state.members.find((m) => m.id === memberId);
      if (member) {
        member.role = role;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTeamMembers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeamMembers.fulfilled, (state, action) => {
        state.loading = false;
        state.members = action.payload;
      })
      .addCase(fetchTeamMembers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(addTeamMember.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTeamMember.fulfilled, (state, action) => {
        state.loading = false;
        state.members.push(action.payload);
      })
      .addCase(addTeamMember.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { updateMemberRole } = teamsSlice.actions;
export default teamsSlice.reducer;
