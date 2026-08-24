import { useData } from '../../context/DataContext';
import { Users, Briefcase, MessageSquare, TrendingUp, Clock } from 'lucide-react';

export const AdminDashboard = () => {
  const { clientRequests, portfolioProjects } = useData();

  const newRequests = clientRequests.filter(r => r.status === 'New').length;
  const inProgress = clientRequests.filter(r => r.status === 'In Progress').length;

  const stats = [
    {
      icon: <Users size={32} />,
      label: 'Total Clients',
      value: clientRequests.length,
      gradient: 'from-purple-500 to-pink-500',
      change: '+12%'
    },
    {
      icon: <Clock size={32} />,
      label: 'New Requests',
      value: newRequests,
      gradient: 'from-blue-500 to-cyan-500',
      change: `${newRequests} pending`
    },
    {
      icon: <Briefcase size={32} />,
      label: 'Projects',
      value: portfolioProjects.length,
      gradient: 'from-cyan-500 to-teal-500',
      change: '+5 this month'
    },
    {
      icon: <MessageSquare size={32} />,
      label: 'Messages',
      value: 24,
      gradient: 'from-pink-500 to-red-500',
      change: '8 unread'
    }
  ];

  const recentActivity = [
    { action: 'New client request from John Smith', time: '2 hours ago', type: 'request' },
    { action: 'Project "Modern E-Commerce" completed', time: '5 hours ago', type: 'project' },
    { action: 'New message from Sarah Johnson', time: '1 day ago', type: 'message' },
    { action: 'Portfolio project added: Fitness App', time: '2 days ago', type: 'project' },
    { action: 'Client request updated to In Progress', time: '3 days ago', type: 'request' }
  ];

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-gray-400">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
          >
            <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white mb-4`}>
              {stat.icon}
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
            <p className="text-sm text-gray-400">{stat.change}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity */}
        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white">Recent Activity</h2>
            <TrendingUp size={20} className="text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 pb-4 border-b border-white/5 last:border-0">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'request' ? 'bg-blue-400' :
                  activity.type === 'project' ? 'bg-green-400' : 'bg-purple-400'
                }`} />
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-gray-400 text-xs mt-1">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
          <h2 className="text-xl font-bold text-white mb-6">Quick Stats</h2>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Requests Status</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm">New</span>
                  <span className="text-purple-400 font-semibold">{newRequests}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm">In Progress</span>
                  <span className="text-blue-400 font-semibold">{inProgress}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm">Completed</span>
                  <span className="text-green-400 font-semibold">
                    {clientRequests.filter(r => r.status === 'Completed').length}
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-400">Portfolio Categories</span>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm">Web Projects</span>
                  <span className="text-cyan-400 font-semibold">
                    {portfolioProjects.filter(p => p.category === 'Web').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm">Mobile Apps</span>
                  <span className="text-teal-400 font-semibold">
                    {portfolioProjects.filter(p => p.category === 'Apps').length}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white text-sm">Design Work</span>
                  <span className="text-pink-400 font-semibold">
                    {portfolioProjects.filter(p => p.category === 'Graphic Design').length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
