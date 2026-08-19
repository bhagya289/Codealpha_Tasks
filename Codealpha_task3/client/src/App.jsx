import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useOutletContext } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { ThemeProvider } from './context/ThemeContext';
import { SocketProvider } from './context/SocketContext';
import { ProjectProvider } from './context/ProjectContext';

import { LandingPage } from './pages/LandingPage';
import { AuthPage } from './pages/AuthPage';
import { DashboardLayout } from './layouts/DashboardLayout';
import { DashboardPage } from './pages/DashboardPage';
import { TaskBoardPage } from './pages/TaskBoardPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ProductivityPage } from './pages/ProductivityPage';
import { WhiteboardPage } from './pages/WhiteboardPage';
import { CalendarPage } from './pages/CalendarPage';
import { SettingsPage } from './pages/SettingsPage';

// Helper wrappers to pass modal context to page routes
const DashboardWrapper = () => {
  const { onOpenCreateTask, onOpenAIGenerator } = useOutletContext();
  return <DashboardPage onOpenCreateTask={onOpenCreateTask} onOpenAIGenerator={onOpenAIGenerator} />;
};

const TaskBoardWrapper = () => {
  const { onOpenCreateTask, onOpenAIGenerator } = useOutletContext();
  return <TaskBoardPage onOpenCreateTask={onOpenCreateTask} onOpenAIGenerator={onOpenAIGenerator} />;
};

export function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <SocketProvider>
          <ProjectProvider>
            <BrowserRouter>
              <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/auth" element={<AuthPage />} />

                <Route path="/app" element={<DashboardLayout />}>
                  <Route index element={<Navigate to="/app/dashboard" replace />} />
                  <Route path="dashboard" element={<DashboardWrapper />} />
                  <Route path="tasks" element={<TaskBoardWrapper />} />
                  <Route path="analytics" element={<AnalyticsPage />} />
                  <Route path="productivity" element={<ProductivityPage />} />
                  <Route path="whiteboard" element={<WhiteboardPage />} />
                  <Route path="calendar" element={<CalendarPage />} />
                  <Route path="settings" element={<SettingsPage />} />
                </Route>

                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </BrowserRouter>
          </ProjectProvider>
        </SocketProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;
