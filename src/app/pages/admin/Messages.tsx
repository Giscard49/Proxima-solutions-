import { MessageSquare, Send } from 'lucide-react';

export const Messages = () => {
  const messages = [
    {
      id: 1,
      sender: 'John Smith',
      email: 'john@example.com',
      subject: 'Question about web development',
      preview: 'I would like to know more about your web development services...',
      time: '2 hours ago',
      unread: true
    },
    {
      id: 2,
      sender: 'Sarah Johnson',
      email: 'sarah@startup.com',
      subject: 'Project update needed',
      preview: 'Can you provide an update on the mobile app project?',
      time: '5 hours ago',
      unread: true
    },
    {
      id: 3,
      sender: 'Mike Davis',
      email: 'mike@company.com',
      subject: 'Thank you!',
      preview: 'The website looks amazing! Thank you for the great work.',
      time: '1 day ago',
      unread: false
    }
  ];

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Messages</h1>
        <p className="text-gray-400">View and respond to client messages</p>
      </div>

      <div className="rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 overflow-hidden">
        <div className="divide-y divide-white/5">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`p-6 hover:bg-white/5 transition-colors cursor-pointer ${
                message.unread ? 'bg-white/3' : ''
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center text-white font-semibold">
                    {message.sender.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold">{message.sender}</h3>
                    <p className="text-gray-400 text-sm">{message.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-gray-400 text-sm">{message.time}</span>
                  {message.unread && (
                    <div className="w-2 h-2 rounded-full bg-blue-400"></div>
                  )}
                </div>
              </div>
              <h4 className="text-white font-medium mb-1">{message.subject}</h4>
              <p className="text-gray-400">{message.preview}</p>
              <button className="mt-4 px-4 py-2 rounded-lg bg-purple-500/20 text-purple-400 border border-purple-500/50 hover:bg-purple-500/30 transition-all flex items-center">
                <Send size={16} className="mr-2" />
                Reply
              </button>
            </div>
          ))}
        </div>
      </div>

      {messages.length === 0 && (
        <div className="text-center py-16 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
          <MessageSquare size={48} className="mx-auto text-gray-500 mb-4" />
          <p className="text-gray-400 text-xl">No messages yet</p>
        </div>
      )}
    </div>
  );
};
