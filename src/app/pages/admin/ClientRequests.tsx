import { useState } from 'react';
import { useData } from '../../context/DataContext';
import { Search, Eye, Filter } from 'lucide-react';

export const ClientRequests = () => {
  const { clientRequests, updateRequestStatus } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [selectedRequest, setSelectedRequest] = useState<string | null>(null);

  const filteredRequests = clientRequests.filter(req => {
    const matchesSearch = req.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         req.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'All' || req.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const selectedRequestData = selectedRequest
    ? clientRequests.find(r => r.id === selectedRequest)
    : null;

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'New': return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'In Progress': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50';
      case 'Completed': return 'bg-green-500/20 text-green-400 border-green-500/50';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/50';
    }
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Client Requests</h1>
        <p className="text-gray-400">Manage and respond to client project requests</p>
      </div>

      {/* Search and Filter */}
      <div className="mb-6 flex flex-col sm:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={20} className="text-gray-400" />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 transition-colors"
          >
            <option value="All">All Status</option>
            <option value="New">New</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>
      </div>

      {/* Requests Table */}
      <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Name</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Email</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Services</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Budget</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Status</th>
                <th className="px-6 py-4 text-left text-sm font-semibold text-gray-300">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRequests.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    No requests found
                  </td>
                </tr>
              ) : (
                filteredRequests.map((request) => (
                  <tr key={request.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                    <td className="px-6 py-4 text-white">{request.name}</td>
                    <td className="px-6 py-4 text-gray-400">{request.email}</td>
                    <td className="px-6 py-4 text-gray-400">
                      <div className="flex flex-wrap gap-1">
                        {request.services.slice(0, 2).map((service, idx) => (
                          <span key={idx} className="text-xs px-2 py-1 rounded bg-purple-500/20 text-purple-400">
                            {service}
                          </span>
                        ))}
                        {request.services.length > 2 && (
                          <span className="text-xs px-2 py-1 rounded bg-gray-500/20 text-gray-400">
                            +{request.services.length - 2}
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-400">{request.budget}</td>
                    <td className="px-6 py-4">
                      <select
                        value={request.status}
                        onChange={(e) => updateRequestStatus(request.id, e.target.value as any)}
                        className={`px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(request.status)} bg-transparent focus:outline-none cursor-pointer`}
                      >
                        <option value="New">New</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => setSelectedRequest(request.id)}
                        className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                      >
                        <Eye size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Request Details Modal */}
      {selectedRequestData && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="max-w-2xl w-full bg-[#1a1a1f] rounded-2xl border border-white/10 p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-6">
              <h2 className="text-2xl font-bold text-white">Request Details</h2>
              <button
                onClick={() => setSelectedRequest(null)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Name</p>
                  <p className="text-white font-medium">{selectedRequestData.name}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Status</p>
                  <span className={`inline-block px-3 py-1 rounded-lg text-sm font-medium border ${getStatusColor(selectedRequestData.status)}`}>
                    {selectedRequestData.status}
                  </span>
                </div>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">Email</p>
                <p className="text-white">{selectedRequestData.email}</p>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-1">Phone</p>
                <p className="text-white">{selectedRequestData.phone}</p>
              </div>

              <div>
                <p className="text-gray-400 text-sm mb-2">Services Requested</p>
                <div className="flex flex-wrap gap-2">
                  {selectedRequestData.services.map((service, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-lg bg-purple-500/20 text-purple-400 text-sm">
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Budget</p>
                  <p className="text-white">{selectedRequestData.budget}</p>
                </div>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Deadline</p>
                  <p className="text-white">{selectedRequestData.deadline || 'Not specified'}</p>
                </div>
              </div>

              {selectedRequestData.description && (
                <div>
                  <p className="text-gray-400 text-sm mb-2">Project Description</p>
                  <p className="text-white bg-white/5 p-4 rounded-lg">{selectedRequestData.description}</p>
                </div>
              )}

              <div>
                <p className="text-gray-400 text-sm mb-1">Submitted</p>
                <p className="text-white">{new Date(selectedRequestData.submittedAt).toLocaleString()}</p>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button
                onClick={() => {
                  updateRequestStatus(selectedRequestData.id, 'In Progress');
                  setSelectedRequest(null);
                }}
                className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium hover:opacity-90 transition-opacity"
              >
                Start Project
              </button>
              <button
                onClick={() => setSelectedRequest(null)}
                className="px-6 py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
