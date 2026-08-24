import { Target, Eye, Award, Users, Zap, Heart } from 'lucide-react';

export const About = () => {
  const values = [
    {
      icon: <Zap size={32} />,
      title: 'Innovation',
      description: 'We push boundaries and embrace cutting-edge technologies'
    },
    {
      icon: <Heart size={32} />,
      title: 'Passion',
      description: 'We love what we do and it shows in every project'
    },
    {
      icon: <Users size={32} />,
      title: 'Collaboration',
      description: 'We work closely with clients as true partners'
    },
    {
      icon: <Award size={32} />,
      title: 'Excellence',
      description: 'We deliver nothing but the highest quality work'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0f0f12] pt-16">
      {/* Header */}
      <section className="py-24 bg-gradient-to-b from-[#0f0f12] to-[#1a1a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">Us</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            We're a passionate team of designers, developers, and digital strategists dedicated to creating exceptional digital experiences.
          </p>
        </div>
      </section>

      {/* Story */}
      <section className="py-24 bg-[#1a1a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-bold text-white mb-6">Our Story</h2>
              <p className="text-gray-400 text-lg mb-4">
                Founded in 2018, DigitalStudio emerged from a simple belief: that exceptional digital experiences can transform businesses and connect people in meaningful ways.
              </p>
              <p className="text-gray-400 text-lg mb-4">
                What started as a small team of three creative minds has grown into a full-service digital agency serving clients worldwide. Our portfolio spans startups to Fortune 500 companies, all united by their need for innovative digital solutions.
              </p>
              <p className="text-gray-400 text-lg">
                Today, we're proud to have delivered over 500 successful projects, won multiple industry awards, and built lasting partnerships with amazing clients who trust us to bring their visions to life.
              </p>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-purple-500/20 via-blue-500/20 to-cyan-500/20 backdrop-blur-sm border border-white/10 p-8 flex items-center justify-center">
                <div className="text-center">
                  <div className="grid grid-cols-2 gap-8">
                    <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                      <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-2">500+</div>
                      <div className="text-gray-400">Projects</div>
                    </div>
                    <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                      <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">50+</div>
                      <div className="text-gray-400">Team Members</div>
                    </div>
                    <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                      <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 mb-2">200+</div>
                      <div className="text-gray-400">Happy Clients</div>
                    </div>
                    <div className="p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10">
                      <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-400 mb-2">25+</div>
                      <div className="text-gray-400">Awards</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-gradient-to-b from-[#1a1a1f] to-[#0f0f12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-12 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center mb-6 text-white">
                <Target size={32} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 text-lg">
                To empower businesses through innovative digital solutions that drive growth, enhance user experiences, and create lasting value. We're committed to turning complex challenges into elegant, effective solutions.
              </p>
            </div>

            <div className="p-12 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-6 text-white">
                <Eye size={32} />
              </div>
              <h3 className="text-3xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 text-lg">
                To be the most trusted and innovative digital agency, recognized globally for our creative excellence, technical expertise, and unwavering commitment to client success. We envision a future where digital experiences are seamless, intuitive, and impactful.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-[#0f0f12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Values</h2>
            <p className="text-xl text-gray-400">The principles that guide everything we do</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 text-white mb-6">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                <p className="text-gray-400">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
