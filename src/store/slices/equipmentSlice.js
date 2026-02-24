import { createSlice } from "@reduxjs/toolkit";

// Initial state
const initialState = {
  items: [],
  loading: false,
  error: null,
  selectedEquipment: null,
};

// Create the equipment slice
const equipmentSlice = createSlice({
  name: "equipment",
  initialState,
  reducers: {
    setEquipment: (state, action) => {
      state.items = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
    setSelectedEquipment: (state, action) => {
      state.selectedEquipment = action.payload;
    },
    addEquipment: (state, action) => {
      state.items.push(action.payload);
    },
    updateEquipment: (state, action) => {
      const index = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteEquipment: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

// Export actions
export const {
  setEquipment,
  setLoading,
  setError,
  setSelectedEquipment,
  addEquipment,
  updateEquipment,
  deleteEquipment,
} = equipmentSlice.actions;

// Thunk for fetching equipment data
export const fetchEquipment = () => async (dispatch) => {
  try {
    dispatch(setLoading(true));

    // Simulate API call with timeout
    await new Promise((resolve) => setTimeout(resolve, 800));

    // Mock equipment data with extended details
    const equipmentData = [
      {
        id: "1",
        name: "Forklift #F-2023-01",
        status: "Operational",
        category: "Heavy Equipment",
        lastMaintenance: "2023-03-15",
        location: "Warehouse A",
        serialNumber: "FL-2023-001",
        manufacturer: "Heavy Lift Co.",
        purchaseDate: "2022-01-15",
        warrantyExpiration: "2025-01-15",
        image: "https://via.placeholder.com/150",
        description: "Standard warehouse forklift with 5000 lb capacity",
        maintenanceHistory: [
          {
            date: "2023-03-15",
            type: "Routine",
            cost: 350,
            notes: "Oil change and hydraulic system check",
          },
          {
            date: "2022-11-20",
            type: "Repair",
            cost: 720,
            notes: "Replaced worn forks and adjusted lift chain",
          },
        ],
        documents: [
          { name: "User Manual", type: "PDF", url: "#" },
          { name: "Maintenance Schedule", type: "PDF", url: "#" },
        ],
        assignedTo: "John Doe",
      },
      {
        id: "2",
        name: "Generator #G-2022-05",
        status: "Needs Maintenance",
        category: "Power Equipment",
        lastMaintenance: "2022-12-10",
        location: "Building B",
        serialNumber: "GEN-2022-005",
        manufacturer: "PowerGen Inc.",
        purchaseDate: "2022-03-22",
        warrantyExpiration: "2024-03-22",
        image: "https://via.placeholder.com/150",
        description: "50kW backup generator for emergency power",
        maintenanceHistory: [
          {
            date: "2022-12-10",
            type: "Routine",
            cost: 275,
            notes: "Fuel filter replacement and system test",
          },
          {
            date: "2022-06-15",
            type: "Routine",
            cost: 320,
            notes: "Oil change and spark plug replacement",
          },
        ],
        documents: [
          { name: "Technical Specifications", type: "PDF", url: "#" },
          { name: "Warranty Information", type: "PDF", url: "#" },
        ],
        assignedTo: "Sarah Johnson",
      },
      {
        id: "3",
        name: "Drill Press #DP-2021-12",
        status: "Under Repair",
        category: "Workshop Tools",
        lastMaintenance: "2023-02-28",
        location: "Workshop C",
        serialNumber: "DP-2021-012",
        manufacturer: "ToolMaster",
        purchaseDate: "2021-11-05",
        warrantyExpiration: "2023-11-05",
        image: "https://via.placeholder.com/150",
        description: "Industrial drill press with variable speed control",
        maintenanceHistory: [
          {
            date: "2023-02-28",
            type: "Repair",
            cost: 450,
            notes: "Motor bearing replacement",
          },
          {
            date: "2022-08-12",
            type: "Routine",
            cost: 150,
            notes: "Belt adjustment and lubrication",
          },
        ],
        documents: [
          { name: "Operating Instructions", type: "PDF", url: "#" },
          { name: "Parts Diagram", type: "PDF", url: "#" },
        ],
        assignedTo: "Mike Wilson",
      },
      {
        id: "4",
        name: "HVAC System #HVAC-2020-03",
        status: "Operational",
        category: "Facility Equipment",
        lastMaintenance: "2023-01-10",
        location: "Main Building",
        serialNumber: "HVAC-2020-003",
        manufacturer: "CoolAir Systems",
        purchaseDate: "2020-06-15",
        warrantyExpiration: "2025-06-15",
        image: "https://via.placeholder.com/150",
        description:
          "Central air conditioning and heating system for main office",
        maintenanceHistory: [
          {
            date: "2023-01-10",
            type: "Routine",
            cost: 520,
            notes: "Filter replacement and duct cleaning",
          },
          {
            date: "2022-07-22",
            type: "Repair",
            cost: 890,
            notes: "Compressor maintenance and refrigerant recharge",
          },
        ],
        documents: [
          { name: "System Specifications", type: "PDF", url: "#" },
          { name: "Maintenance Contract", type: "PDF", url: "#" },
        ],
        assignedTo: "Lisa Chen",
      },
      {
        id: "5",
        name: "Conveyor Belt #CB-2021-08",
        status: "Needs Inspection",
        category: "Production Equipment",
        lastMaintenance: "2022-11-20",
        location: "Production Line A",
        serialNumber: "CB-2021-008",
        manufacturer: "ConveyTech",
        purchaseDate: "2021-08-30",
        warrantyExpiration: "2026-08-30",
        image: "https://via.placeholder.com/150",
        description: "50-foot conveyor belt system for assembly line",
        maintenanceHistory: [
          {
            date: "2022-11-20",
            type: "Routine",
            cost: 380,
            notes: "Belt tension adjustment and roller inspection",
          },
          {
            date: "2022-05-14",
            type: "Repair",
            cost: 620,
            notes: "Drive motor replacement and control system update",
          },
        ],
        documents: [
          { name: "Installation Guide", type: "PDF", url: "#" },
          { name: "Maintenance Schedule", type: "PDF", url: "#" },
        ],
        assignedTo: "Robert Taylor",
      },
    ];

    dispatch(setEquipment(equipmentData));
    dispatch(setLoading(false));
  } catch (error) {
    console.error("Error fetching equipment:", error);
    dispatch(setError(error.message || "Failed to fetch equipment"));
    dispatch(setLoading(false));
  }
};

// Thunk for fetching a single equipment item by ID
export const fetchEquipmentById = (id) => async (dispatch, getState) => {
  try {
    dispatch(setLoading(true));

    // Check if we already have the equipment in the store
    const { items } = getState().equipment;
    const existingEquipment = items.find((item) => item.id === id);

    if (existingEquipment) {
      dispatch(setSelectedEquipment(existingEquipment));
      dispatch(setLoading(false));
      return;
    }

    // Simulate API call with timeout
    await new Promise((resolve) => setTimeout(resolve, 800));

    // In a real app, this would be an API call to get the specific equipment
    // For demo, we'll just return a mock item
    const equipmentItem = {
      id,
      name: `Equipment #${id}`,
      status: "Operational",
      category: "General Equipment",
      lastMaintenance: "2023-01-01",
      location: "Main Facility",
      serialNumber: `SN-${id}`,
      manufacturer: "Equipment Manufacturer",
      purchaseDate: "2022-01-01",
      warrantyExpiration: "2025-01-01",
      image: "https://via.placeholder.com/150",
      description: "General equipment item",
      maintenanceHistory: [],
      documents: [],
      assignedTo: "Unassigned",
    };

    dispatch(setSelectedEquipment(equipmentItem));
    dispatch(setLoading(false));
  } catch (error) {
    console.error("Error fetching equipment by ID:", error);
    dispatch(
      setError(error.message || `Failed to fetch equipment with ID: ${id}`)
    );
    dispatch(setLoading(false));
  }
};

// Export the reducer
export default equipmentSlice.reducer;
