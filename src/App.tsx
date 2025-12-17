import CssBaseline from '@mui/material/CssBaseline';
import { createBrowserRouter, RouterProvider, Navigate } from 'react-router';
import DashboardLayout from './components/DashboardLayout';
import NotificationsProvider from './hooks/useNotifications/NotificationsProvider';
import DialogsProvider from './hooks/useDialogs/DialogsProvider';
import AppTheme from './theme/AppTheme';
import { AuthProvider } from './context/AuthContext';
import LoginPage from './pages/Login';
import Dashboard from './pages/Dashboard';
import RequireAuth from './components/RequireAuth';
import UserList from './pages/admin/UserList';
import EquipmentList from './pages/admin/EquipmentList';
import EquipmentCatalog from './pages/staff/EquipmentCatalog';
import RequisitionForm from './pages/staff/RequisitionForm';
import RequisitionHistory from './pages/staff/RequisitionHistory';
import RequisitionApproval from './pages/manager/RequisitionApproval';
import RequisitionList from './pages/manager/RequisitionList';

import {
  dataGridCustomizations,
  datePickersCustomizations,
  sidebarCustomizations,
  formInputCustomizations,
} from './theme/customizations';

const router = createBrowserRouter([
  {
    path: '/login',
    element: <LoginPage />,
  },
  {
    path: '/',
    element: (
      <RequireAuth>
        <DashboardLayout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: <Navigate to="/dashboard" replace />,
      },
      {
        path: 'dashboard',
        element: <Dashboard />,
      },
      // Admin Routes
      {
        path: 'admin/users',
        element: <UserList />,
      },
      {
        path: 'admin/equipment',
        element: <EquipmentList />,
      },
      // Staff Routes
      {
        path: 'equipment/catalog',
        element: <EquipmentCatalog />,
      },
      {
        path: 'requisitions/new',
        element: <RequisitionForm />,
      },
      {
        path: 'requisitions/history',
        element: <RequisitionHistory />,
      },
      // Manager Routes
      {
        path: 'requisitions/approvals',
        element: <RequisitionApproval />,
      },
      {
        path: 'requisitions/all',
        element: <RequisitionList />,
      },
      // Fallback
      {
        path: '*',
        element: <Navigate to="/dashboard" replace />,
      },
    ],
  },
]);

const themeComponents = {
  ...dataGridCustomizations,
  ...datePickersCustomizations,
  ...sidebarCustomizations,
  ...formInputCustomizations,
};

export default function CrudDashboard(props: { disableCustomTheme?: boolean }) {
  return (
    <AppTheme {...props} themeComponents={themeComponents}>
      <CssBaseline enableColorScheme />
      <NotificationsProvider>
        <DialogsProvider>
          <RouterProvider router={router} />
        </DialogsProvider>
      </NotificationsProvider>
    </AppTheme>
  );
}
