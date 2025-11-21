import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { listProviders } from '../../api/client';
import type { Provider } from '../../types/job';
import { mockProviders } from '../../data/mockProviders';

const Schema = z.object({ 
  scope: z.string().min(3), 
  location: z.string().min(2) 
});

type FormData = z.infer<typeof Schema>;

export default function Providers() {
  const [data, setData] = useState<Provider[]>([]);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [useMockData, setUseMockData] = useState(false);
  
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({ 
    resolver: zodResolver(Schema), 
    defaultValues: { location: 'Indianapolis, IN' } 
  });

  const handleSearch = async (d: FormData) => {
    if (useMockData) {
      setData(mockProviders);
    } else {
      const res = await listProviders(d.scope, d.location);
      setData(res);
    }
  };

  return (
    <div className="space-y-6">
      <div className="card">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Find Providers</h1>
          <label className="flex items-center gap-2 text-sm">
            <input 
              type="checkbox" 
              checked={useMockData} 
              onChange={(e) => setUseMockData(e.target.checked)}
              className="rounded"
            />
            <span>Use sample data</span>
          </label>
        </div>
        
        <form onSubmit={handleSubmit(handleSearch)} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="label">Service Type</label>
              <input 
                className="input" 
                placeholder="painting, lawn, handyman..." 
                {...register('scope')} 
              />
              {errors.scope && <p className="text-sm text-red-600 mt-1">{errors.scope.message}</p>}
            </div>
            
            <div>
              <label className="label">Location</label>
              <input className="input" {...register('location')} />
              {errors.location && <p className="text-sm text-red-600 mt-1">{errors.location.message}</p>}
            </div>
          </div>
          
          <button className="btn btn-primary w-full md:w-auto" disabled={isSubmitting}>
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search Providers
          </button>
        </form>
      </div>

      {data.length > 0 && (
        <div className="grid gap-6">
          {data.map(provider => (
            <div key={provider.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Profile Image */}
                <div className="flex-shrink-0">
                  <img 
                    src={provider.profileImage || 'https://via.placeholder.com/150'} 
                    alt={provider.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-blue-100"
                  />
                </div>

                {/* Provider Info */}
                <div className="flex-grow">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-3">
                    <div>
                      <h2 className="text-xl font-bold text-gray-800">{provider.name}</h2>
                      <div className="flex items-center gap-4 mt-1 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <svg className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                            <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                          </svg>
                          <span className="font-semibold">{provider.rating}</span>
                        </span>
                        {provider.yearsExperience && (
                          <span>{provider.yearsExperience} years exp.</span>
                        )}
                        {provider.completedJobs && (
                          <span>{provider.completedJobs} jobs completed</span>
                        )}
                      </div>
                    </div>
                    <button 
                      className="btn btn-primary mt-3 md:mt-0"
                      onClick={() => setSelectedProvider(provider)}
                    >
                      View Details
                    </button>
                  </div>

                  {provider.description && (
                    <p className="text-gray-700 mb-3">{provider.description}</p>
                  )}

                  <div className="grid md:grid-cols-2 gap-3 text-sm">
                    <div>
                      <span className="font-semibold text-gray-700">Skills: </span>
                      <span className="text-gray-600">{provider.skills.join(', ')}</span>
                    </div>
                    <div>
                      <span className="font-semibold text-gray-700">Coverage: </span>
                      <span className="text-gray-600">{provider.coverage_areas.join(', ')}</span>
                    </div>
                  </div>

                  {/* Portfolio Preview */}
                  {provider.portfolioImages && provider.portfolioImages.length > 0 && (
                    <div className="mt-4">
                      <h3 className="text-sm font-semibold text-gray-700 mb-2">Portfolio</h3>
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {provider.portfolioImages.slice(0, 3).map((img, idx) => (
                          <img 
                            key={idx}
                            src={img} 
                            alt={`${provider.name} work ${idx + 1}`}
                            className="w-32 h-24 object-cover rounded-lg border-2 border-gray-200 hover:border-blue-400 cursor-pointer transition-colors"
                            onClick={() => setSelectedProvider(provider)}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Provider Detail Modal */}
      {selectedProvider && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedProvider(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={selectedProvider.profileImage || 'https://via.placeholder.com/150'} 
                    alt={selectedProvider.name}
                    className="w-20 h-20 rounded-full object-cover border-4 border-blue-100"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedProvider.name}</h2>
                    <div className="flex items-center gap-1 mt-1">
                      <svg className="w-6 h-6 text-yellow-500 fill-current" viewBox="0 0 20 20">
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                      <span className="text-lg font-semibold">{selectedProvider.rating}</span>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedProvider(null)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {selectedProvider.description && (
                <p className="text-gray-700 mb-4">{selectedProvider.description}</p>
              )}

              <div className="grid md:grid-cols-3 gap-4 mb-6">
                {selectedProvider.yearsExperience && (
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-3xl font-bold text-blue-600">{selectedProvider.yearsExperience}</div>
                    <div className="text-sm text-gray-600">Years Experience</div>
                  </div>
                )}
                {selectedProvider.completedJobs && (
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-3xl font-bold text-green-600">{selectedProvider.completedJobs}</div>
                    <div className="text-sm text-gray-600">Jobs Completed</div>
                  </div>
                )}
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-3xl font-bold text-yellow-600">{selectedProvider.rating}</div>
                  <div className="text-sm text-gray-600">Average Rating</div>
                </div>
              </div>

              <div className="mb-4">
                <h3 className="font-semibold text-gray-800 mb-2">Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProvider.skills.map((skill, idx) => (
                    <span key={idx} className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-semibold text-gray-800 mb-2">Service Areas</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedProvider.coverage_areas.map((area, idx) => (
                    <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProvider.portfolioImages && selectedProvider.portfolioImages.length > 0 && (
                <div>
                  <h3 className="font-semibold text-gray-800 mb-3">Portfolio Gallery</h3>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {selectedProvider.portfolioImages.map((img, idx) => (
                      <img 
                        key={idx}
                        src={img} 
                        alt={`${selectedProvider.name} work ${idx + 1}`}
                        className="w-full h-48 object-cover rounded-lg hover:opacity-90 transition-opacity cursor-pointer"
                      />
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-6 flex gap-3">
                <button className="btn btn-primary flex-1">
                  Select Provider
                </button>
                <button className="btn flex-1">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
