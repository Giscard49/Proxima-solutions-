import { Link } from 'react-router';
import { ArrowRight, Sparkles, Code, Smartphone, Palette, Share2 } from 'lucide-react';
import { useData } from '../context/DataContext';

export const Home = () => {
  const { portfolioProjects } = useData();
  const featuredProjects = portfolioProjects.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0f0f12]">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
          {/* <div className="flex items-center justify-center mb-6">
            <Sparkles className="text-purple-400 mr-2" size={24} />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 font-semibold">
              Premium Digital Solutions
            </span>
          </div> */}

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            We Create Digital<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">
              Experiences
            </span>
          </h1>

          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Transform your vision into reality with cutting-edge design, development, and digital marketing solutions.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/portfolio"
              className="px-8 py-4 bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg text-white font-medium hover:bg-white/10 transition-all flex items-center justify-center group"
            >
              View Our Work
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <Link
              to="/get-started"
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center"
            >
              Get Started
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-gradient-to-b from-[#0f0f12] to-[#1a1a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-xl text-gray-400">Everything you need to succeed online</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: <Palette size={32} />,
                title: 'Graphic Design',
                description: 'Brand identity, logos, and visual design that stands out',
                gradient: 'from-purple-500 to-pink-500'
              },
              {
                icon: <Code size={32} />,
                title: 'Web Development',
                description: 'Custom websites and web applications built for performance',
                gradient: 'from-blue-500 to-cyan-500'
              },
              {
                icon: <Smartphone size={32} />,
                title: 'Mobile Apps',
                description: 'iOS and Android apps with seamless user experiences',
                gradient: 'from-cyan-500 to-teal-500'
              },
              {
                icon: <Share2 size={32} />,
                title: 'Social Media',
                description: 'Strategic social media management and content creation',
                gradient: 'from-pink-500 to-red-500'
              }
            ].map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300 hover:scale-105"
              >
                <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${service.gradient} flex items-center justify-center mb-6 text-white group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center px-8 py-4 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 text-white font-medium hover:bg-white/10 transition-all"
            >
              View All Services
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Portfolio */}
      <section className="py-24 bg-[#1a1a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Featured Work</h2>
            <p className="text-xl text-gray-400">Recent projects we're proud of</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <span className="text-sm text-purple-400 font-medium">{project.category}</span>
                  <h3 className="text-xl font-semibold text-white mt-2 mb-2">{project.title}</h3>
                  <p className="text-gray-400">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity"
            >
              View Full Portfolio
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
