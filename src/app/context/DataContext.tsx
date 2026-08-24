import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ClientRequest {
  id: string;
  name: string;
  email: string;
  phone: string;
  services: string[];
  budget: string;
  deadline?: string;
  description?: string;
  submittedAt: string;
  status: 'New' | 'In Progress' | 'Completed';
}

export interface PortfolioProject {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  createdAt: string;
}

interface DataContextType {
  clientRequests: ClientRequest[];
  addClientRequest: (request: Omit<ClientRequest, 'id' | 'submittedAt' | 'status'>) => void;
  updateRequestStatus: (id: string, status: ClientRequest['status']) => void;
  portfolioProjects: PortfolioProject[];
  addProject: (project: Omit<PortfolioProject, 'id' | 'createdAt'>) => void;
  deleteProject: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider = ({ children }: { children: ReactNode }) => {
  const [clientRequests, setClientRequests] = useState<ClientRequest[]>([
    {
      id: '1',
      name: 'John Smith',
      email: 'john@example.com',
      phone: '+1 234 567 8900',
      services: ['Web Development', 'Graphic Design'],
      budget: '$2000+',
      deadline: '2026-05-15',
      description: 'Need a complete brand redesign and new website',
      submittedAt: '2026-04-15T10:30:00',
      status: 'New'
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      email: 'sarah@startup.com',
      phone: '+1 234 567 8901',
      services: ['Mobile App Development'],
      budget: '$500 – $2000',
      description: 'iOS app for fitness tracking',
      submittedAt: '2026-04-16T14:20:00',
      status: 'In Progress'
    }
  ]);

  const [portfolioProjects, setPortfolioProjects] = useState<PortfolioProject[]>([
    {
      id: '1',
      title: 'Modern E-Commerce Platform',
      description: 'Full-stack e-commerce solution with advanced features',
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800',
      createdAt: '2026-03-10'
    },
    {
      id: '2',
      title: 'Fitness Tracking App',
      description: 'Mobile app for iOS and Android with real-time tracking',
      category: 'Apps',
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800',
      createdAt: '2026-03-15'
    },
    {
      id: '3',
      title: 'Brand Identity Design',
      description: 'Complete brand package including logo and guidelines',
      category: 'Graphic Design',
      image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800',
      createdAt: '2026-03-20'
    },
    {
      id: '4',
      title: 'Social Media Campaign',
      description: 'Multi-platform social media strategy and content',
      category: 'Social Media',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800',
      createdAt: '2026-03-25'
    },
    {
      id: '5',
      title: 'SaaS Dashboard',
      description: 'Analytics dashboard for B2B SaaS platform',
      category: 'Web',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800',
      createdAt: '2026-04-01'
    },
    {
      id: '6',
      title: 'Restaurant Mobile App',
      description: 'Food ordering and delivery mobile application',
      category: 'Apps',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800',
      createdAt: '2026-04-05'
    }
  ]);

  const addClientRequest = (request: Omit<ClientRequest, 'id' | 'submittedAt' | 'status'>) => {
    const newRequest: ClientRequest = {
      ...request,
      id: Date.now().toString(),
      submittedAt: new Date().toISOString(),
      status: 'New'
    };
    setClientRequests(prev => [newRequest, ...prev]);
  };

  const updateRequestStatus = (id: string, status: ClientRequest['status']) => {
    setClientRequests(prev =>
      prev.map(req => req.id === id ? { ...req, status } : req)
    );
  };

  const addProject = (project: Omit<PortfolioProject, 'id' | 'createdAt'>) => {
    const newProject: PortfolioProject = {
      ...project,
      id: Date.now().toString(),
      createdAt: new Date().toISOString().split('T')[0]
    };
    setPortfolioProjects(prev => [newProject, ...prev]);
  };

  const deleteProject = (id: string) => {
    setPortfolioProjects(prev => prev.filter(p => p.id !== id));
  };

  return (
    <DataContext.Provider
      value={{
        clientRequests,
        addClientRequest,
        updateRequestStatus,
        portfolioProjects,
        addProject,
        deleteProject
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};
