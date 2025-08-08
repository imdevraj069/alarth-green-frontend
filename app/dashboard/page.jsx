'use client';

import { useAuth } from '@/hooks/useAuth';
import AdminDashboard from './_components/AdminDashboard';
import AgentDashboard from './_components/AgentDashboard';
import AssignerDashboard from './_components/AssignerDashboard';
import InstallerDashboard from './_components/InstallerDashboard';
import ReviewerDashboard from './_components/ReviewerDashboard';

export default function HomePage() {
  const { user, isLoading } = useAuth();

  // Show a loading state while the user's role is being determined
  if (isLoading || !user) {
    return (
      <div className="flex items-center justify-center h-full">
        <p>Loading Dashboard...</p>
      </div>
    );
  }

  // Render the appropriate dashboard based on the user's role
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
      return <div>Error: Invalid user role detected. Please contact support.</div>;
  }
}