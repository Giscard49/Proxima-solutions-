import { createBrowserRouter } from 'react-router';
import { PublicLayout } from './layouts/PublicLayout';
import { AdminLayout } from './layouts/AdminLayout';
import { Home } from './pages/Home';
import { Services } from './pages/Services';
import { Portfolio } from './pages/Portfolio';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { GetStarted } from './pages/GetStarted';
import { AdminDashboard } from './pages/admin/Dashboard';
import { ClientRequests } from './pages/admin/ClientRequests';
import { PortfolioManager } from './pages/admin/PortfolioManager';
import { AddProject } from './pages/admin/AddProject';
import { Messages } from './pages/admin/Messages';
import { Settings } from './pages/admin/Settings';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <PublicLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'services', element: <Services /> },
      { path: 'portfolio', element: <Portfolio /> },
      { path: 'about', element: <About /> },
      { path: 'contact', element: <Contact /> },
      { path: 'get-started', element: <GetStarted /> }
    ]
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'requests', element: <ClientRequests /> },
      { path: 'portfolio', element: <PortfolioManager /> },
      { path: 'add-project', element: <AddProject /> },
      { path: 'messages', element: <Messages /> },
      { path: 'settings', element: <Settings /> }
    ]
  }
]);
