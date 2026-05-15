import { Outlet } from 'react-router-dom';
import { Sidebar } from '@/components/common/Sidebar';

export function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 p-8">
        <Outlet />
      </main>
    </div>
  );
}
