import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

// Sample initial data for boards
const initialBoards = [
  {
    id: "board-1",
    title: "Equipment Maintenance",
    description: "Track maintenance tasks for all equipment",
    type: "maintenance",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    items: [
      {
        id: "item-1",
        type: "note",
        content: "Schedule quarterly maintenance for all heavy machinery",
        position: { x: 100, y: 100 },
        createdAt: new Date().toISOString(),
      },
      {
        id: "item-2",
        type: "checklist",
        title: "Pre-operation checks",
        items: [
          { id: "check-1", text: "Inspect for damage", completed: false },
          { id: "check-2", text: "Check fluid levels", completed: true },
          { id: "check-3", text: "Test safety features", completed: false },
        ],
        position: { x: 400, y: 150 },
        createdAt: new Date().toISOString(),
      },
    ],
  },
  {
    id: "board-2",
    title: "Equipment Inventory",
    description: "Overview of all equipment and status",
    type: "inventory",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    items: [],
  },
];

// Async thunks for API operations
export const fetchBoards = createAsyncThunk(
  "boards/fetchBoards",
  async (_, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      // For now, return demo data
      return initialBoards;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchBoardById = createAsyncThunk(
  "boards/fetchBoardById",
  async (boardId, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      // For now, find in demo data
      const board = initialBoards.find((b) => b.id === boardId);
      if (!board) throw new Error("Board not found");
      return board;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const createBoard = createAsyncThunk(
  "boards/createBoard",
  async (boardData, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      // For now, just return the data with an ID
      return {
        ...boardData,
        id: `board-${Date.now()}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        items: [],
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateBoard = createAsyncThunk(
  "boards/updateBoard",
  async ({ boardId, boardData }, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        ...boardData,
        id: boardId,
        updatedAt: new Date().toISOString(),
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteBoard = createAsyncThunk(
  "boards/deleteBoard",
  async (boardId, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return boardId;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const addBoardItem = createAsyncThunk(
  "boards/addBoardItem",
  async ({ boardId, item }, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        boardId,
        item: {
          ...item,
          id: `item-${Date.now()}`,
          createdAt: new Date().toISOString(),
        },
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateBoardItem = createAsyncThunk(
  "boards/updateBoardItem",
  async ({ boardId, itemId, itemData }, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return {
        boardId,
        itemId,
        itemData: {
          ...itemData,
          updatedAt: new Date().toISOString(),
        },
      };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteBoardItem = createAsyncThunk(
  "boards/deleteBoardItem",
  async ({ boardId, itemId }, { rejectWithValue }) => {
    try {
      // In a real app, this would be an API call
      return { boardId, itemId };
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const boardsSlice = createSlice({
  name: "boards",
  initialState: {
    boards: [],
    currentBoard: null,
    loading: false,
    error: null,
  },
  reducers: {
    setCurrentBoard: (state, action) => {
      state.currentBoard = action.payload;
    },
    clearCurrentBoard: (state) => {
      state.currentBoard = null;
    },
    updateItemPosition: (state, action) => {
      const { boardId, itemId, position } = action.payload;
      const board = state.boards.find((b) => b.id === boardId);
      if (board) {
        const item = board.items.find((i) => i.id === itemId);
        if (item) {
          item.position = position;
        }
      }
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch boards
      .addCase(fetchBoards.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoards.fulfilled, (state, action) => {
        state.loading = false;
        state.boards = action.payload;
      })
      .addCase(fetchBoards.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Fetch board by ID
      .addCase(fetchBoardById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchBoardById.fulfilled, (state, action) => {
        state.loading = false;
        state.currentBoard = action.payload;
      })
      .addCase(fetchBoardById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Create board
      .addCase(createBoard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createBoard.fulfilled, (state, action) => {
        state.loading = false;
        state.boards.push(action.payload);
      })
      .addCase(createBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update board
      .addCase(updateBoard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBoard.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.boards.findIndex((b) => b.id === action.payload.id);
        if (index !== -1) {
          state.boards[index] = {
            ...state.boards[index],
            ...action.payload,
          };
        }
        if (state.currentBoard && state.currentBoard.id === action.payload.id) {
          state.currentBoard = {
            ...state.currentBoard,
            ...action.payload,
          };
        }
      })
      .addCase(updateBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete board
      .addCase(deleteBoard.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteBoard.fulfilled, (state, action) => {
        state.loading = false;
        state.boards = state.boards.filter((b) => b.id !== action.payload);
        if (state.currentBoard && state.currentBoard.id === action.payload) {
          state.currentBoard = null;
        }
      })
      .addCase(deleteBoard.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Add board item
      .addCase(addBoardItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addBoardItem.fulfilled, (state, action) => {
        state.loading = false;
        const { boardId, item } = action.payload;
        const board = state.boards.find((b) => b.id === boardId);
        if (board) {
          board.items.push(item);
        }
        if (state.currentBoard && state.currentBoard.id === boardId) {
          state.currentBoard.items.push(item);
        }
      })
      .addCase(addBoardItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Update board item
      .addCase(updateBoardItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateBoardItem.fulfilled, (state, action) => {
        state.loading = false;
        const { boardId, itemId, itemData } = action.payload;
        const board = state.boards.find((b) => b.id === boardId);
        if (board) {
          const itemIndex = board.items.findIndex((i) => i.id === itemId);
          if (itemIndex !== -1) {
            board.items[itemIndex] = {
              ...board.items[itemIndex],
              ...itemData,
            };
          }
        }
        if (state.currentBoard && state.currentBoard.id === boardId) {
          const itemIndex = state.currentBoard.items.findIndex(
            (i) => i.id === itemId
          );
          if (itemIndex !== -1) {
            state.currentBoard.items[itemIndex] = {
              ...state.currentBoard.items[itemIndex],
              ...itemData,
            };
          }
        }
      })
      .addCase(updateBoardItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Delete board item
      .addCase(deleteBoardItem.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteBoardItem.fulfilled, (state, action) => {
        state.loading = false;
        const { boardId, itemId } = action.payload;
        const board = state.boards.find((b) => b.id === boardId);
        if (board) {
          board.items = board.items.filter((i) => i.id !== itemId);
        }
        if (state.currentBoard && state.currentBoard.id === boardId) {
          state.currentBoard.items = state.currentBoard.items.filter(
            (i) => i.id !== itemId
          );
        }
      })
      .addCase(deleteBoardItem.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setCurrentBoard, clearCurrentBoard, updateItemPosition } =
  boardsSlice.actions;

export default boardsSlice.reducer;
