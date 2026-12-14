
import { Routes, Route, Navigate } from 'react-router-dom'

import LoginPage from './pages/LoginPage'
import DashboardPage from './pages/DashboardPage'
import NotFoundPage from './pages/NotFoundPage'
import DashboardLayout from './layouts/DashboardLayout'
import ProtectedRoute from './components/ProtectedRoute'
import FeaturePage from './pages/FeaturePage'
import ReportsPage from './pages/ReportsPage'
import AssignmentsPage from './pages/AssignmentsPage'
import MaintenancePage from './pages/MaintenancePage'
import NotificationsPage from './pages/NotificationsPage'
import AnalyticsPage from './pages/AnalyticsPage'
import AssetsPage from './pages/AssetsPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'
import LandingPage from './pages/LandingPage'
//import UserManagementPage from './pages/UserManagementPage'
//import AdminRoute from './components/AdminRoute'

function App() {
  return (
    <Routes>
      
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />

      <Route
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/assignments" element={<AssignmentsPage/>}/>
        <Route path="/assets" element={<AssetsPage />} />
        <Route path="/maintenance" element={<MaintenancePage/>}/>
        <Route path="/notifications" element={<NotificationsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
    //    
        
              
       
        
        </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
