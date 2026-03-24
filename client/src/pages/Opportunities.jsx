import { useState, useEffect } from 'react'
import { Search, Filter, MapPin, DollarSign, Calendar, Briefcase } from 'lucide-react'
import api from '../services/api'
import { toast } from 'react-hot-toast'

const Opportunities = () => {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ type: '', category: '' })
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadJobs()
  }, [filters, search])

  const loadJobs = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filters.type) params.append('type', filters.type)
      if (filters.category) params.append('category', filters.category)
      if (search) params.append('search', search)

      const { data } = await api.get(`/jobs?${params}`)
      setJobs(data)
    } catch (error) {
      toast.error('Failed to load jobs')
    } finally {
      setLoading(false)
    }
  }

  const jobTypes = ['Internship', 'Full-time', 'Part-time', 'Remote']
  const categories = ['Engineering', 'Science', 'Business', 'Operations']

  if (loading) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-6 flex items-center">
          <Briefcase className="w-12 h-12 mr-4 text-primary-400" />
          Career Opportunities
        </h1>
        <p className="text-xl text-gray-300">Find your next role in the space industry</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <div className="lg:w-1/4">
          <div className="glass p-6 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6">Filters</h2>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-sm font-medium mb-3 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Type
                </label>
                {jobTypes.map((type) => (
                  <button
                    key={type}
                    onClick={() => setFilters({ ...filters, type: filters.type === type ? '' : type })}
                    className={`w-full text-left p-3 rounded-xl transition-all ${
                      filters.type === type 
                        ? 'bg-primary-500/20 border-primary-500' 
                        : 'hover:bg-white/5 border border-white/10'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm font-medium mb-3 flex items-center">
                  <Briefcase className="w-4 h-4 mr-2" />
                  Category
                </label>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setFilters({ ...filters, category: filters.category === cat ? '' : cat })}
                    className={`w-full text-left p-3 rounded-xl transition-all ${
                      filters.category === cat 
                        ? 'bg-primary-500/20 border-primary-500' 
                        : 'hover:bg-white/5 border border-white/10'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <button 
              onClick={() => { setFilters({}); setSearch('') }}
              className="w-full btn-secondary"
            >
              Clear All
            </button>
          </div>
        </div>

        <div className="lg:flex-1">
          <div className="flex gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search jobs by title or company..."
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {jobs.map((job) => (
              <div key={job._id} className="glass hover:scale-[1.02] transition-all duration-300 group p-8 rounded-2xl">
                <div className="flex items-start space-x-4 mb-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 leading-tight">{job.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-400 mb-2">
                      <span className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        {job.location}
                      </span>
                      <span className="flex items-center">
                        <DollarSign className="w-4 h-4 mr-1" />
                        {job.salary || 'Competitive'}
                      </span>
                      <span className="px-2 py-1 bg-emerald-500/20 text-emerald-400 rounded-full">
                        {job.type}
                      </span>
                    </div>
                    <p className="text-gray-300 line-clamp-3 mb-4">{job.description}</p>
                    {job.url ? (
                      <a href={job.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full block text-center">
                        Apply Now
                      </a>
                    ) : (
                      <button className="btn-secondary w-full">
                        Contact Recruiter
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {jobs.length === 0 && !loading && (
            <div className="col-span-full text-center py-24">
              <Briefcase className="w-24 h-24 text-gray-600 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-bold mb-2">No opportunities found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Opportunities

