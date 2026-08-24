import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useData } from '../../context/DataContext';
import { Upload, Plus } from 'lucide-react';

export const AddProject = () => {
  const navigate = useNavigate();
  const { addProject } = useData();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    image: ''
  });

  const categories = ['Web', 'Apps', 'Social Media', 'Graphic Design'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProject(formData);
    navigate('/admin/portfolio');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Add New Project</h1>
        <p className="text-gray-400">Add a new project to your portfolio</p>
      </div>

      <div className="max-w-3xl">
        <form onSubmit={handleSubmit} className="p-8 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10">
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">Project Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="Enter project title"
              />
            </div>

            {/* Category */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white focus:outline-none focus:border-purple-500 transition-colors"
              >
                <option value="">Select a category</option>
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Description */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors resize-none"
                placeholder="Describe the project..."
              />
            </div>

            {/* Image URL */}
            <div>
              <label className="block text-gray-300 font-medium mb-2">Image URL *</label>
              <input
                type="url"
                name="image"
                value={formData.image}
                onChange={handleChange}
                required
                className="w-full px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition-colors"
                placeholder="https://example.com/image.jpg"
              />
              <p className="text-gray-500 text-sm mt-2">Enter a valid image URL (e.g., from Unsplash)</p>
            </div>

            {/* Image Preview */}
            {formData.image && (
              <div>
                <label className="block text-gray-300 font-medium mb-2">Preview</label>
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-white/5 border border-white/10">
                  <img
                    src={formData.image}
                    alt="Preview"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://via.placeholder.com/800x600?text=Invalid+Image+URL';
                    }}
                  />
                </div>
              </div>
            )}

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-6 border-t border-white/10">
              <button
                type="submit"
                className="flex-1 px-6 py-3 rounded-lg bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-500 text-white font-medium hover:opacity-90 transition-opacity flex items-center justify-center"
              >
                <Plus size={20} className="mr-2" />
                Add Project
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/portfolio')}
                className="px-6 py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
