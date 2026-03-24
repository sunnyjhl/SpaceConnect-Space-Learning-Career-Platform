import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { Play, Clock, Bookmark, CheckCircle } from 'lucide-react'
import api from '../services/api'
import { toast } from 'react-hot-toast'
import { useAuth } from '../hooks/useAuth'

const CourseDetail = () => {
  const { id } = useParams()
  const { user } = useAuth()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [enrolling, setEnrolling] = useState(false)

  useEffect(() => {
    loadCourse()
  }, [id])

  const loadCourse = async () => {
    try {
      setLoading(true)
      const { data } = await api.get(`/courses/${id}`)
      setCourse(data)
    } catch (error) {
      toast.error('Failed to load course')
    } finally {
      setLoading(false)
    }
  }

  const handleEnroll = async () => {
    try {
      setEnrolling(true)
      await api.post(`/courses/${id}/enroll`)
      toast.success('Enrolled successfully!')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Enrollment failed')
    } finally {
      setEnrolling(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!course) {
    return <div className="min-h-screen p-8">Course not found</div>
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <div className="aspect-video rounded-2xl overflow-hidden mb-8 bg-gradient-to-br from-gray-800 to-black">
              <div className="w-full h-full flex items-center justify-center">
                <Play className="w-24 h-24 text-primary-400 opacity-50" />
              </div>
            </div>

            <div className="glass p-8 rounded-2xl mb-8">
              <div className="flex items-center mb-6">
                <span className="px-4 py-2 bg-primary-500/20 text-primary-400 rounded-full text-sm font-medium mr-4">
                  {course.level}
                </span>
                <span className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm font-medium">
                  {course.category}
                </span>
              </div>
              <h1 className="text-4xl font-bold mb-6">{course.title}</h1>
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">{course.description}</p>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6 flex items-center">
                <Clock className="w-8 h-8 mr-3 text-primary-400" />
                Lessons ({course.lessons?.length || 0})
              </h3>
              <div className="space-y-4">
                {course.lessons?.map((lesson, index) => (
                  <div key={index} className="flex items-center p-4 hover:bg-white/5 rounded-xl transition-all">
                    <div className="w-10 h-10 bg-primary-500/20 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                      <span className="text-primary-400 font-bold text-lg">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">{lesson.title}</h4>
                      <p className="text-sm text-gray-400">{lesson.duration} min</p>
                    </div>
                    <div className="text-right">
                      <CheckCircle className="w-6 h-6 text-emerald-400 mx-auto" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="glass p-8 rounded-2xl">
              <button
                onClick={handleEnroll}
                disabled={enrolling}
                className="w-full btn-primary mb-6 flex items-center justify-center"
              >
                {enrolling ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Enrolling...
                  </>
                ) : (
                  <>
                    <Bookmark className="w-5 h-5 mr-2" />
                    Enroll Now - Free
                  </>
                )}
              </button>

              <div className="space-y-4">
                <div className="flex items-center text-sm">
                  <Clock className="w-5 h-5 mr-3 text-primary-400" />
                  <span>Total Duration: {course.duration}h</span>
                </div>
                <div className="flex items-center text-sm">
                  <User className="w-5 h-5 mr-3 text-primary-400" />
                  <span>Instructor: {course.instructor}</span>
                </div>
              </div>
            </div>

            <div className="glass p-6 rounded-2xl">
              <h4 className="font-bold mb-4">What you'll learn</h4>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Foundational concepts of the topic</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Practical applications and projects</span>
                </li>
                <li className="flex items-start">
                  <div className="w-2 h-2 bg-primary-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                  <span>Industry insights and career advice</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CourseDetail

