import { createSlice } from "@reduxjs/toolkit";
import { format, addDays, parseISO, isAfter } from "date-fns";

// Initial state
const initialState = {
  tasks: [],
  selectedTask: null,
  loading: false,
  error: null,
};

// Create the maintenance slice
const maintenanceSlice = createSlice({
  name: "maintenance",
  initialState,
  reducers: {
    setMaintenanceTasks: (state, action) => {
      state.tasks = action.payload;
    },
    setSelectedTask: (state, action) => {
      state.selectedTask = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    addMaintenanceTask: (state, action) => {
      state.tasks.push(action.payload);
    },
    updateMaintenanceTaskState: (state, action) => {
      const index = state.tasks.findIndex(
        (task) => task.id === action.payload.id
      );
      if (index !== -1) {
        state.tasks[index] = { ...state.tasks[index], ...action.payload };
      }
    },
    deleteMaintenanceTask: (state, action) => {
      state.tasks = state.tasks.filter((task) => task.id !== action.payload);
    },
  },
});

// Export actions
export const {
  setMaintenanceTasks,
  setSelectedTask,
  setLoading,
  setError,
  addMaintenanceTask,
  updateMaintenanceTaskState,
  deleteMaintenanceTask,
} = maintenanceSlice.actions;

// Thunk for fetching maintenance tasks
export const fetchMaintenanceTasks = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    // Simulate API call with timeout
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Get current date for determining overdue tasks
    const currentDate = new Date();

    // Mock maintenance tasks data
    const maintenanceTasks = [
      {
        id: "1",
        title: "Forklift Routine Inspection",
        description:
          "Perform routine inspection of forklift including hydraulic system, brakes, and lifting mechanism.",
        equipment: {
          id: "1",
          name: "Forklift #F-2023-01",
          location: "Warehouse A",
        },
        scheduledDate: format(addDays(currentDate, -5), "yyyy-MM-dd"),
        estimatedDuration: 60, // minutes
        priority: "high",
        status: "overdue",
        assignedTo: "John Doe",
        maintenanceType: "inspection",
        instructions:
          "Check hydraulic fluid levels, test brakes, inspect forks for damage, verify all safety features are operational.",
        parts: [{ name: "Hydraulic fluid", quantity: 1, unit: "liter" }],
        history: [
          {
            date: format(addDays(currentDate, -35), "yyyy-MM-dd"),
            notes: "Last inspection completed with no issues.",
          },
        ],
      },
      {
        id: "2",
        title: "Generator Oil Change",
        description: "Perform scheduled oil change for backup generator.",
        equipment: {
          id: "2",
          name: "Generator #G-2022-05",
          location: "Building B",
        },
        scheduledDate: format(addDays(currentDate, 2), "yyyy-MM-dd"),
        estimatedDuration: 45, // minutes
        priority: "medium",
        status: "scheduled",
        assignedTo: "Sarah Johnson",
        maintenanceType: "preventive",
        instructions:
          "Drain old oil, replace oil filter, add new oil, check all fluid levels, run generator for 10 minutes to verify operation.",
        parts: [
          { name: "Engine oil", quantity: 5, unit: "quart" },
          { name: "Oil filter", quantity: 1, unit: "piece" },
        ],
        history: [
          {
            date: format(addDays(currentDate, -90), "yyyy-MM-dd"),
            notes: "Previous oil change completed.",
          },
        ],
      },
      {
        id: "3",
        title: "Drill Press Repair",
        description:
          "Repair motor bearing on drill press that is making unusual noise.",
        equipment: {
          id: "3",
          name: "Drill Press #DP-2021-12",
          location: "Workshop C",
        },
        scheduledDate: format(currentDate, "yyyy-MM-dd"),
        estimatedDuration: 120, // minutes
        priority: "high",
        status: "in-progress",
        assignedTo: "Mike Wilson",
        maintenanceType: "repair",
        instructions:
          "Disassemble motor housing, replace bearings, reassemble and test operation.",
        parts: [
          { name: "Motor bearing", quantity: 2, unit: "piece" },
          { name: "Bearing grease", quantity: 1, unit: "tube" },
        ],
        history: [
          {
            date: format(addDays(currentDate, -5), "yyyy-MM-dd"),
            notes: "Unusual noise reported during operation.",
          },
        ],
      },
      {
        id: "4",
        title: "HVAC Filter Replacement",
        description: "Replace air filters in main building HVAC system.",
        equipment: {
          id: "4",
          name: "HVAC System #HVAC-2020-03",
          location: "Main Building",
        },
        scheduledDate: format(addDays(currentDate, 7), "yyyy-MM-dd"),
        estimatedDuration: 90, // minutes
        priority: "medium",
        status: "scheduled",
        assignedTo: "Lisa Chen",
        maintenanceType: "preventive",
        instructions:
          "Replace all air filters, clean filter housings, check system operation.",
        parts: [{ name: "Air filters", quantity: 12, unit: "piece" }],
        history: [
          {
            date: format(addDays(currentDate, -90), "yyyy-MM-dd"),
            notes: "Previous filter replacement completed.",
          },
        ],
      },
      {
        id: "5",
        title: "Conveyor Belt Inspection",
        description: "Inspect conveyor belt for wear and proper tension.",
        equipment: {
          id: "5",
          name: "Conveyor Belt #CB-2021-08",
          location: "Production Line A",
        },
        scheduledDate: format(addDays(currentDate, -2), "yyyy-MM-dd"),
        estimatedDuration: 60, // minutes
        priority: "low",
        status: "completed",
        completedDate: format(addDays(currentDate, -2), "yyyy-MM-dd"),
        assignedTo: "Robert Taylor",
        maintenanceType: "inspection",
        instructions:
          "Check belt for wear, verify proper tension, inspect rollers and drive mechanism.",
        parts: [],
        history: [
          {
            date: format(addDays(currentDate, -60), "yyyy-MM-dd"),
            notes: "Previous inspection found minor wear, no action needed.",
          },
        ],
        completionNotes:
          "Inspection completed. Belt tension adjusted. No other issues found.",
      },
      {
        id: "6",
        title: "Forklift Battery Replacement",
        description: "Replace battery in electric forklift.",
        equipment: {
          id: "1",
          name: "Forklift #F-2023-01",
          location: "Warehouse A",
        },
        scheduledDate: format(addDays(currentDate, 14), "yyyy-MM-dd"),
        estimatedDuration: 45, // minutes
        priority: "medium",
        status: "scheduled",
        assignedTo: "John Doe",
        maintenanceType: "preventive",
        instructions:
          "Remove old battery, install new battery, verify proper operation.",
        parts: [{ name: "Forklift battery", quantity: 1, unit: "piece" }],
        history: [
          {
            date: format(addDays(currentDate, -365), "yyyy-MM-dd"),
            notes: "Previous battery installed.",
          },
        ],
      },
      {
        id: "7",
        title: "Generator Fuel System Cleaning",
        description: "Clean fuel system and replace fuel filter.",
        equipment: {
          id: "2",
          name: "Generator #G-2022-05",
          location: "Building B",
        },
        scheduledDate: format(addDays(currentDate, -10), "yyyy-MM-dd"),
        estimatedDuration: 120, // minutes
        priority: "high",
        status: "completed",
        completedDate: format(addDays(currentDate, -9), "yyyy-MM-dd"),
        assignedTo: "Sarah Johnson",
        maintenanceType: "preventive",
        instructions:
          "Drain fuel tank, clean fuel lines, replace fuel filter, add fresh fuel.",
        parts: [
          { name: "Fuel filter", quantity: 1, unit: "piece" },
          { name: "Fuel system cleaner", quantity: 1, unit: "bottle" },
        ],
        history: [
          {
            date: format(addDays(currentDate, -180), "yyyy-MM-dd"),
            notes: "Previous fuel system cleaning completed.",
          },
        ],
        completionNotes:
          "Fuel system cleaned and filter replaced. Generator running smoothly.",
      },
    ];

    // Update status based on current date
    const tasksWithUpdatedStatus = maintenanceTasks.map((task) => {
      // If already completed or in progress, keep status
      if (task.status === "completed" || task.status === "in-progress") {
        return task;
      }

      // Check if task is overdue
      const taskDate = parseISO(task.scheduledDate);
      if (isAfter(currentDate, taskDate) && task.status !== "overdue") {
        return { ...task, status: "overdue" };
      }

      return task;
    });

    dispatch(setMaintenanceTasks(tasksWithUpdatedStatus));
    dispatch(setLoading(false));
  } catch (error) {
    console.error("Error fetching maintenance tasks:", error);
    dispatch(setError(error.message || "Failed to fetch maintenance tasks"));
    dispatch(setLoading(false));
  }
};

// Thunk for fetching a single maintenance task by ID
export const fetchMaintenanceTaskById = (id) => async (dispatch, getState) => {
  try {
    dispatch(setLoading(true));

    // Check if we already have the task in the store
    const { tasks } = getState().maintenance;
    const existingTask = tasks.find((task) => task.id === id);

    if (existingTask) {
      dispatch(setSelectedTask(existingTask));
      dispatch(setLoading(false));
      return;
    }

    // Simulate API call with timeout
    await new Promise((resolve) => setTimeout(resolve, 800));

    // In a real app, this would be an API call to get the specific task
    // For demo, we'll just return a mock task
    const maintenanceTask = {
      id,
      title: `Maintenance Task #${id}`,
      description: "Maintenance task description",
      equipment: {
        id: "1",
        name: "Equipment Name",
        location: "Equipment Location",
      },
      scheduledDate: format(new Date(), "yyyy-MM-dd"),
      estimatedDuration: 60,
      priority: "medium",
      status: "scheduled",
      assignedTo: "Unassigned",
      maintenanceType: "preventive",
      instructions: "Maintenance instructions",
      parts: [],
      history: [],
    };

    dispatch(setSelectedTask(maintenanceTask));
    dispatch(setLoading(false));
  } catch (error) {
    console.error("Error fetching maintenance task by ID:", error);
    dispatch(
      setError(
        error.message || `Failed to fetch maintenance task with ID: ${id}`
      )
    );
    dispatch(setLoading(false));
  }
};

// Thunk for updating a maintenance task
export const updateMaintenanceTask =
  (taskData) => async (dispatch, getState) => {
    try {
      dispatch(setLoading(true));

      // Simulate API call with timeout
      await new Promise((resolve) => setTimeout(resolve, 800));

      // Update task in store
      dispatch(updateMaintenanceTaskState(taskData));

      // If this is the selected task, update it too
      const { selectedTask } = getState().maintenance;
      if (selectedTask && selectedTask.id === taskData.id) {
        dispatch(setSelectedTask({ ...selectedTask, ...taskData }));
      }

      dispatch(setLoading(false));
    } catch (error) {
      console.error("Error updating maintenance task:", error);
      dispatch(setError(error.message || "Failed to update maintenance task"));
      dispatch(setLoading(false));
    }
  };

// Export the reducer
export default maintenanceSlice.reducer;
