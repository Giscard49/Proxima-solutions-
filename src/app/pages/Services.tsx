import { Palette, Code, Smartphone, Share2, Zap, Users, TrendingUp, Award } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      icon: <Palette size={40} />,
      title: 'Graphic Design',
      description: 'Create stunning visual identities that capture your brand essence and resonate with your audience.',
      features: [
        'Logo & Brand Identity',
        'Marketing Materials',
        'UI/UX Design',
        'Illustration & Icons',
        'Print Design',
        'Packaging Design'
      ],
      gradient: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Code size={40} />,
      title: 'Web Development',
      description: 'Build powerful, scalable websites and web applications with modern technologies and best practices.',
      features: [
        'Custom Website Development',
        'E-Commerce Solutions',
        'CMS Integration',
        'Progressive Web Apps',
        'API Development',
        'Performance Optimization'
      ],
      gradient: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Smartphone size={40} />,
      title: 'Mobile App Development',
      description: 'Transform your ideas into engaging mobile experiences for iOS and Android platforms.',
      features: [
        'Native iOS Development',
        'Native Android Development',
        'Cross-Platform Apps',
        'App Store Optimization',
        'Push Notifications',
        'In-App Purchases'
      ],
      gradient: 'from-cyan-500 to-teal-500'
    },
    {
      icon: <Share2 size={40} />,
      title: 'Social Media Management',
      description: 'Grow your online presence with strategic social media marketing and engaging content.',
      features: [
        'Content Strategy',
        'Social Media Advertising',
        'Community Management',
        'Analytics & Reporting',
        'Influencer Partnerships',
        'Brand Monitoring'
      ],
      gradient: 'from-pink-500 to-red-500'
    }
  ];

  const benefits = [
    {
      icon: <Zap size={32} />,
      title: 'Fast Delivery',
      description: 'Quick turnaround times without compromising quality'
    },
    {
      icon: <Users size={32} />,
      title: 'Expert Team',
      description: 'Skilled professionals with years of experience'
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Results Driven',
      description: 'Focused on delivering measurable business outcomes'
    },
    {
      icon: <Award size={32} />,
      title: 'Award Winning',
      description: 'Recognized for excellence in digital innovation'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0f0f12] pt-16">
      {/* Header */}
      <section className="py-24 bg-gradient-to-b from-[#0f0f12] to-[#1a1a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">Services</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive digital solutions to elevate your brand and accelerate your growth
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-[#1a1a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-10 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 hover:scale-[1.02]"
              >
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="text-3xl font-bold text-white mb-4">{service.title}</h3>
                <p className="text-gray-400 mb-6 text-lg">{service.description}</p>
                <div className="grid grid-cols-2 gap-3">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-2">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`}></div>
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-gradient-to-b from-[#1a1a1f] to-[#0f0f12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Why Choose Us</h2>
            <p className="text-xl text-gray-400">What sets us apart from the rest</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 text-white mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-400">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
