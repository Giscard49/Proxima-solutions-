import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useData } from '../context/DataContext';
import { ArrowRight, ArrowLeft, Check, User, Briefcase, FileText, DollarSign, Calendar, Sparkles } from 'lucide-react';

export const GetStarted = () => {
  const navigate = useNavigate();
  const { addClientRequest } = useData();
  const [currentStep, setCurrentStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    services: [] as string[],
    description: '',
    budget: '',
    deadline: ''
  });

  const serviceOptions = [
    'Graphic Design',
    'Web Development',
    'Mobile App Development',
    'Social Media Management'
  ];

  const budgetOptions = [
    'Under $100',
    '$100 – $500',
    '$500 – $2000',
    '$2000+'
  ];

  const handleServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = () => {
    addClientRequest({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      services: formData.services,
      budget: formData.budget,
      deadline: formData.deadline || undefined,
      description: formData.description || undefined
    });
    setSubmitted(true);
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.name && formData.email && formData.phone;
      case 2:
        return formData.services.length > 0;
      case 3:
        return true;
      case 4:
        return formData.budget;
      case 5:
        return true;
      default:
        return false;
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-[#0f0f12] pt-16 flex items-center justify-center">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="p-12 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-6">
              <Check size={40} className="text-white" />
            </div>
            <h2 className="text-4xl font-bold text-white mb-4">Thank You!</h2>
            <p className="text-xl text-gray-400 mb-8">
              We've received your request and will contact you within 24–48 hours.
            </p>
            <button
              onClick={() => navigate('/')}
              className="px-8 py-4 rounded-lg bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  const steps = [
    { number: 1, title: 'Personal Info', icon: <User size={20} /> },
    { number: 2, title: 'Services', icon: <Briefcase size={20} /> },
    { number: 3, title: 'Project Details', icon: <FileText size={20} /> },
    { number: 4, title: 'Budget', icon: <DollarSign size={20} /> },
    { number: 5, title: 'Deadline', icon: <Calendar size={20} /> }
  ];

  return (
    <div className="min-h-screen bg-[#0f0f12] pt-16">
      {/* Header */}
      <section className="py-24 bg-gradient-to-b from-[#0f0f12] to-[#1a1a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex items-center justify-center mb-6">
            <Sparkles className="text-purple-400 mr-2" size={24} />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 font-semibold">
              Start Your Project
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            Let's Create Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400">Amazing</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Tell us about your project and we'll get back to you with a custom proposal
          </p>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-[#1a1a1f]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                      currentStep >= step.number
                        ? 'bg-gradient-to-br from-purple-500 to-cyan-500 border-transparent text-white'
                        : 'bg-white/5 border-white/20 text-gray-400'
                    }`}
                  >
                    {currentStep > step.number ? <Check size={20} /> : step.icon}
                  </div>
                  <span className={`mt-2 text-xs font-medium hidden md:block ${
                    currentStep >= step.number ? 'text-white' : 'text-gray-400'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`h-0.5 flex-1 mx-2 ${
                    currentStep > step.number ? 'bg-gradient-to-r from-purple-500 to-cyan-500' : 'bg-white/10'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Steps */}
      <section className="py-16 bg-[#1a1a1f]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="p-10 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
            {/* Step 1: Personal Information */}
            {currentStep === 1 && (
              <div className="space-y-6">
                <h2 className="text-3xl font-bold text-white mb-8">Personal Information</h2>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Full Name *</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Service Selection */}
            {currentStep === 2 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Select Services *</h2>
                <p className="text-gray-400 mb-8">Choose one or more services you're interested in</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {serviceOptions.map((service) => (
                    <button
                      key={service}
                      onClick={() => handleServiceToggle(service)}
                      className={`p-6 rounded-xl border-2 transition-all text-left ${
                        formData.services.includes(service)
                          ? 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border-purple-500'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium">{service}</span>
                        {formData.services.includes(service) && (
                          <Check size={20} className="text-purple-400" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Project Details */}
            {currentStep === 3 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Project Details</h2>
                <p className="text-gray-400 mb-8">Tell us about your project (optional)</p>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                    rows={8}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                    placeholder="Describe your project, goals, and any specific requirements..."
                  />
                </div>
              </div>
            )}

            {/* Step 4: Budget */}
            {currentStep === 4 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Budget Range *</h2>
                <p className="text-gray-400 mb-8">Select your estimated budget</p>

                <div className="space-y-3">
                  {budgetOptions.map((budget) => (
                    <button
                      key={budget}
                      onClick={() => setFormData(prev => ({ ...prev, budget }))}
                      className={`w-full p-5 rounded-xl border-2 transition-all text-left ${
                        formData.budget === budget
                          ? 'bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border-purple-500'
                          : 'bg-white/5 border-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-white font-medium text-lg">{budget}</span>
                        {formData.budget === budget && (
                          <Check size={20} className="text-purple-400" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 5: Deadline */}
            {currentStep === 5 && (
              <div>
                <h2 className="text-3xl font-bold text-white mb-4">Project Deadline</h2>
                <p className="text-gray-400 mb-8">When do you need this completed? (optional)</p>

                <div>
                  <label className="block text-gray-300 font-medium mb-2">Target Date</label>
                  <input
                    type="date"
                    value={formData.deadline}
                    onChange={(e) => setFormData(prev => ({ ...prev, deadline: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 transition-colors"
                  />
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-12 pt-8 border-t border-white/10">
              {currentStep > 1 && (
                <button
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  className="px-6 py-3 rounded-lg bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-all flex items-center"
                >
                  <ArrowLeft className="mr-2" size={20} />
                  Previous
                </button>
              )}

              {currentStep < 5 ? (
                <button
                  onClick={() => setCurrentStep(prev => prev + 1)}
                  disabled={!canProceed()}
                  className={`ml-auto px-6 py-3 rounded-lg font-medium transition-all flex items-center ${
                    canProceed()
                      ? 'bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white hover:opacity-90'
                      : 'bg-white/5 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Next
                  <ArrowRight className="ml-2" size={20} />
                </button>
              ) : (
                <button
                  onClick={handleSubmit}
                  disabled={!canProceed()}
                  className={`ml-auto px-8 py-3 rounded-lg font-medium transition-all flex items-center ${
                    canProceed()
                      ? 'bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white hover:opacity-90'
                      : 'bg-white/5 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Submit Request
                  <Check className="ml-2" size={20} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
