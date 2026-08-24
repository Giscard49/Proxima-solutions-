import { Link } from 'react-router';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-[#0f0f12] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid sm:grid-cols-3 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-500 via-blue-500 to-cyan-500 flex items-center justify-center">
                <span className="font-bold text-white text-xl">P</span>
              </div>
              <span className="font-bold text-xl text-white">Proxima Solutions</span>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              Transforming ideas into exceptional digital experiences.
            </p>
            <div className="flex space-x-4">
              {/* <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter size={20} />
              </a> */}
              <a href="#" className="text-gray-400 hover:text-pink-400 transition-colors">
                <Instagram size={20} />
              </a>
              {/* <a href="#" className="text-gray-400 hover:text-cyan-400 transition-colors">
                <Linkedin size={20} />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div className='col-span-1'>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-white transition-colors text-sm">Home</Link></li>
              <li><Link to="/services" className="text-gray-400 hover:text-white transition-colors text-sm">Services</Link></li>
              <li><Link to="/portfolio" className="text-gray-400 hover:text-white transition-colors text-sm">Portfolio</Link></li>
              <li><Link to="/about" className="text-gray-400 hover:text-white transition-colors text-sm">About</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-white transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          {/* <div className='col-span-1'>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li className="text-gray-400 text-sm">Graphic Design</li>
              <li className="text-gray-400 text-sm">Web Development</li>
              <li className="text-gray-400 text-sm">Mobile Apps</li>
              <li className="text-gray-400 text-sm">Social Media</li>
            </ul>
          </div> */}

          {/* Contact */}
<div className='col-span-1'>
  <h3 className="text-white font-semibold mb-4">Contact</h3>
  <ul className="space-y-3">
    
    <li className="flex items-center justify-between text-gray-400 text-sm">
      <div className="flex items-center space-x-2">
        <Mail size={16} />
        <span>proximasolution@gmail.com</span>
      </div>
    </li>

    <li className="flex items-center justify-between text-gray-400 text-sm">
  
      <div className="flex items-center space-x-2">
        <Phone size={16} />
        <span>+250 785 036 809</span>
      </div>
    </li>

    <li className="flex items-center justify-between text-gray-400 text-sm">
  
      <div className="flex items-center space-x-2">
        <MapPin size={16} />
        <span>KK 333 St, Kigali, Rwanda</span>
      </div>
    </li>

  </ul>
</div>
        </div>

        <div className="border-t border-white/5 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2026 ProximaSolutions. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};