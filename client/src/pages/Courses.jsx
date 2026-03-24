import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Search, Filter, BookOpen, Star, Clock, User } from 'lucide-react'
import api from '../services/api'
import { toast } from 'react-hot-toast'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({ category: '', level: '' })
  const [search, setSearch] = useState('')

  useEffect(() => {
    loadCourses()
  }, [filters, search])

  const loadCourses = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams()
      if (filters.category) params.append('category', filters.category)
      if (filters.level) params.append('level', filters.level)
      if (search) params.append('search', search)

      const { data } = await api.get(`/courses?${params}`)
      setCourses(data)
    } catch (error) {
      toast.error('Failed to load courses')
    } finally {
      setLoading(false)
    }
  }

  const categories = ['Astronomy', 'Rocketry', 'Astrophysics', 'Space Careers']
  const levels = ['Beginner', 'Intermediate', 'Advanced']

  if (loading) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-8 mb-12">
        <div className="lg:w-1/4">
          <div className="glass p-6 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6">Filters</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-3 flex items-center">
                  <Filter className="w-4 h-4 mr-2" />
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

              <div>
                <label className="block text-sm font-medium mb-3 flex items-center">
                  <Clock className="w-4 h-4 mr-2" />
                  Level
                </label>
                {levels.map((level) => (
                  <button
                    key={level}
                    onClick={() => setFilters({ ...filters, level: filters.level === level ? '' : level })}
                    className={`w-full text-left p-3 rounded-xl transition-all ${
                      filters.level === level 
                        ? 'bg-primary-500/20 border-primary-500' 
                        : 'hover:bg-white/5 border border-white/10'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:flex-1">
          <div className="flex flex-col sm:flex-row gap-4 mb-8">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search courses..."
                className="w-full pl-12 pr-4 py-4 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button className="btn-primary px-8 whitespace-nowrap">
              <BookOpen className="w-5 h-5 mr-2 inline" />
              Enroll
            </button>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <Link key={course._id} to={`/courses/${course._id}`} className="glass hover:scale-[1.02] transition-all duration-300 group">
                <div className="aspect-video rounded-t-xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 mb-4">
                  <img 
                    src={course.image} 
                    alt={course.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center text-sm text-primary-400 font-medium mb-2">
                    <span className="px-2 py-1 bg-primary-500/20 rounded-full">{course.level}</span>
                    <span className="ml-2">{course.category}</span>
                  </div>
                  <h3 className="text-xl font-bold mb-3 leading-tight line-clamp-2 group-hover:text-primary-400 transition-colors">
                    {course.title}
                  </h3>
                  <p className="text-gray-400 mb-4 line-clamp-2">{course.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-gray-400">
                      <User className="w-4 h-4 mr-1" />
                      {course.instructor}
                    </div>
                    <div className="flex items-center text-sm font-medium">
                      <Clock className="w-4 h-4 mr-1" />
                      {course.duration}h
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {courses.length === 0 && !loading && (
            <div className="text-center py-24">
              <BookOpen className="w-24 h-24 text-gray-600 mx-auto mb-6 opacity-50" />
              <h3 className="text-2xl font-bold mb-2">No courses found</h3>
              <p className="text-gray-400 mb-6">Try adjusting your search or filters</p>
              <button 
                onClick={() => { setFilters({}); setSearch('') }}
                className="btn-primary px-8"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Courses

