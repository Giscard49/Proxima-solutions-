import { Outlet } from 'react-router';
import { AdminSidebar } from '../components/AdminSidebar';

export const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-[#0f0f12] flex">
      <AdminSidebar />
      <main className="flex-1 min-h-screen lg:ml-0">
        <Outlet />
      </main>
    </div>
  );
};
