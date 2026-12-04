import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Sidebar from './components/Sidebar';
import StatsCards from './components/StatsCards';
import RecentStudents from './components/RecentStudents';
import DashboardHeader from './components/DashboardHeader';
import DepartmentsOverview from './components/DepartmentsOverview';
import RecentActivity from './components/RecentActivity';

import Students from './pages/Students';
import Departments from './pages/Departments';
import Settings from './pages/Settings';
import Login from './pages/Login';

import ProtectedRoute from './components/ProtectedRoute';

function Dashboard() {
    return (
        <>
            <DashboardHeader />
            <StatsCards />
            <RecentStudents />
            <DepartmentsOverview />
            <RecentActivity />
        </>
    );
}

function DashboardLayout() {
    return (
        <div className="flex bg-[#090505] min-h-screen">

            <Sidebar />

            <div className="flex-1 p-8">
                <Routes>
                    <Route path="/" element={<Dashboard />} />
                    <Route path="/students" element={<Students />} />
                    <Route path="/departments" element={<Departments />} />
                    <Route path="/settings" element={<Settings />} />
                </Routes>
            </div>

        </div>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/login" element={<Login />} />

                <Route
                    path="/*"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }
                />

            </Routes>
        </BrowserRouter>
    );
}

export default App;