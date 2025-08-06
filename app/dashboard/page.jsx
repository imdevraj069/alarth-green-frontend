'use client';

import { useAuth } from '@/hooks/useAuth';
import AdminDashboard from './_components/AdminDashboard';
import AgentDashboard from './_components/AgentDashboard';
import AssignerDashboard from './_components/AssignerDashboard';
import InstallerDashboard from './_components/InstallerDashboard';
import ReviewerDashboard from './_components/ReviewerDashboard';

export default function DashboardPage() {
  const { user } = useAuth();

  if (!user) {
    return <div>Loading user data...</div>;
  }

  switch (user.role) {
    case 'Admin':
      return <AdminDashboard />;
    case 'Agent':
      return <AgentDashboard />;
    case 'Assigner':
      return <AssignerDashboard />;
    case 'Installer':
      return <InstallerDashboard />;
    case 'Reviewer':
      return <ReviewerDashboard />;
    default:
      return <div>Invalid user role.</div>;
  }
}