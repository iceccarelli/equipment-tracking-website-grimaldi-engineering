# Equipment Tracking Website Architecture

## Overview
This document outlines the architecture for the Equipment Tracking Website, a web version of the existing React Native app. The website is designed to be scalable, responsive, and compatible with future AWS Amplify and DynamoDB integration.

## Technology Stack
- **Frontend Framework**: React.js
- **UI Library**: Material-UI (MUI)
- **State Management**: Redux Toolkit
- **Routing**: React Router
- **API Communication**: Axios
- **Form Handling**: Formik with Yup validation
- **Data Visualization**: Chart.js / Recharts
- **Authentication**: JWT (with future AWS Cognito integration)
- **Storage**: localStorage (with future DynamoDB integration)
- **Styling**: Styled Components / Emotion

## Project Structure
```
equipment-tracking-website/
├── public/
│   ├── assets/
│   │   ├── images/
│   │   └── icons/
│   ├── fonts/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── common/          # Reusable UI components
│   │   ├── layout/          # Layout components (Header, Sidebar, Footer)
│   │   ├── equipment/       # Equipment-related components
│   │   ├── boards/          # Board management components
│   │   ├── maintenance/     # Maintenance tracking components
│   │   ├── auth/            # Authentication components
│   │   └── settings/        # Settings and profile components
│   ├── contexts/            # React contexts (Theme, Auth, etc.)
│   ├── hooks/               # Custom React hooks
│   ├── pages/               # Page components for routing
│   ├── services/            # API and storage services
│   ├── store/               # Redux store configuration and slices
│   ├── styles/              # Global styles and theme configuration
│   ├── utils/               # Utility functions
│   ├── data/                # Demo data and constants
│   ├── App.js               # Main App component
│   └── index.js             # Entry point
```

## Core Architecture Components

### 1. State Management
The application will use Redux Toolkit for global state management, with the following slices:

- **authSlice**: User authentication and profile
- **equipmentSlice**: Equipment data and operations
- **maintenanceSlice**: Maintenance logs and schedules
- **boardsSlice**: Board management
- **teamsSlice**: Team members and assignments
- **uiSlice**: UI state (sidebar open/closed, modals, etc.)
- **themeSlice**: Theme preferences
- **syncSlice**: Offline queue and synchronization status

### 2. Data Flow
```
User Interaction → Component → Action Dispatch → Redux Reducer → State Update → Component Re-render
```

For API interactions:
```
Action Dispatch → Thunk Middleware → API Service → Backend API → Response → State Update
```

### 3. Storage Strategy
- **Authentication**: JWT tokens stored in localStorage
- **Application Data**: Cached in Redux store and persisted in localStorage
- **Offline Support**: Changes queued in localStorage when offline
- **Theme Preferences**: Stored in localStorage

### 4. Routing Structure
- `/` - Landing page
- `/login` - Login page
- `/signup` - Signup page
- `/dashboard` - Main dashboard
- `/equipment` - Equipment list
- `/equipment/:id` - Equipment details
- `/equipment/add` - Add new equipment
- `/boards` - Boards list
- `/boards/:id` - Board details
- `/boards/add` - Add new board
- `/maintenance` - Maintenance schedule
- `/maintenance/history` - Maintenance history
- `/maintenance/log/:equipmentId` - Log maintenance
- `/settings` - User settings
- `/settings/profile` - User profile
- `/settings/team` - Team management
- `/settings/subscription` - Subscription management

### 5. Component Architecture
Components will follow a hierarchical structure:
- **Layout Components**: Define the overall structure (Header, Sidebar, Main Content)
- **Page Components**: Correspond to routes and compose feature components
- **Feature Components**: Implement specific functionality
- **Common Components**: Reusable UI elements

### 6. Responsive Design Strategy
- Mobile-first approach using CSS Grid and Flexbox
- Breakpoints for different device sizes
- Collapsible sidebar for smaller screens
- Optimized data tables and charts for all screen sizes

### 7. Theme Support
- Light and dark theme options
- Theme context provider
- Material-UI theme customization
- Consistent color palette across components

### 8. Authentication Flow
- JWT-based authentication
- Protected routes with authentication guards
- Token refresh mechanism
- Role-based access control

### 9. API Integration
- RESTful API communication using Axios
- Request/response interceptors for authentication
- Error handling and retry logic
- Mock API for development and demo mode

### 10. Offline Support
- Service workers for caching
- Offline queue for operations
- Synchronization when back online
- Offline indicators in UI

### 11. Future AWS Integration Points
- **Authentication**: AWS Cognito
- **Database**: DynamoDB
- **Storage**: S3 for images and files
- **API**: API Gateway with Lambda functions
- **Notifications**: SNS for email and push notifications

## Data Models

### Equipment
```typescript
interface Equipment {
  id: string;
  name: string;
  description: string;
  category: string;
  status: 'operational' | 'maintenance' | 'repair' | 'retired';
  purchaseDate: string;
  purchasePrice: number;
  manufacturer: string;
  model: string;
  serialNumber: string;
  location: string;
  assignedTo: string | null;
  nextScheduledMaintenance: string | null;
  maintenanceFrequency: number | null;
  lastMaintenance: string | null;
  notes: string;
  images: string[];
  qrCode: string;
  createdAt: string;
  updatedAt: string;
}
```

### Maintenance Log
```typescript
interface MaintenanceLog {
  id: string;
  equipmentId: string;
  timestamp: string;
  type: 'scheduled' | 'repair' | 'inspection' | 'other';
  description: string;
  performedBy: string | null;
  cost: number;
  parts: Array<{
    name: string;
    quantity: number;
    cost: number;
  }>;
  images: string[];
  notes: string;
  createdAt: string;
  updatedAt: string;
}
```

### Board
```typescript
interface Board {
  id: string;
  name: string;
  description: string;
  type: 'planning' | 'scheduling' | 'documentation' | 'other';
  items: Array<{
    id: string;
    type: 'note' | 'checklist' | 'file' | 'link';
    content: any;
    position: { x: number, y: number };
    createdAt: string;
    updatedAt: string;
  }>;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}
```

### Team Member
```typescript
interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: string;
  permissions: string[];
  assignedEquipment: string[];
  phone: string;
  department: string;
  createdAt: string;
  updatedAt: string;
}
```

### User Profile
```typescript
interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'technician' | 'viewer';
  company: string;
  subscription: {
    plan: 'free' | 'professional' | 'enterprise';
    expiresAt: string;
    features: string[];
  };
  preferences: {
    theme: 'light' | 'dark' | 'system';
    notifications: boolean;
    emailAlerts: boolean;
  };
  createdAt: string;
  updatedAt: string;
}
```

## Compatibility with React Native App
To ensure compatibility with the existing React Native app:
1. Maintain consistent data models and API endpoints
2. Use the same authentication mechanism
3. Implement equivalent business logic
4. Support the same features and workflows
5. Ensure data created in one platform is accessible in the other

## Performance Considerations
1. Implement code splitting for route-based components
2. Optimize bundle size with tree shaking
3. Use virtualized lists for large data sets
4. Implement lazy loading for images
5. Cache API responses
6. Use memoization for expensive calculations

## Security Considerations
1. Implement proper authentication and authorization
2. Sanitize user inputs
3. Use HTTPS for all API communications
4. Implement CSRF protection
5. Store sensitive data securely
6. Implement rate limiting for API requests

## Accessibility Considerations
1. Semantic HTML structure
2. ARIA attributes for complex components
3. Keyboard navigation support
4. Screen reader compatibility
5. Sufficient color contrast
6. Focus management

## Future Enhancements
1. Real-time updates using WebSockets
2. Advanced analytics dashboard
3. Integration with third-party services
4. Mobile app feature parity
5. Progressive Web App (PWA) capabilities
6. AI-powered maintenance predictions
