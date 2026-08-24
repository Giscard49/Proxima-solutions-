import { Outlet } from 'react-router';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';

export const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-[#0f0f12]">
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};
