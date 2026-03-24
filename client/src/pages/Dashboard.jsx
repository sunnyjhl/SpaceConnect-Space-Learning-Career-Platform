import { useState, useEffect } from 'react'
import { useAuth } from '../hooks/useAuth'
import api from '../services/api'
import { BookOpen, MessageCircle, Briefcase, Clock, Users, Star } from 'lucide-react'
import { toast } from 'react-hot-toast'

const Dashboard = () => {
  const { user } = useAuth()
  const [stats, setStats] = useState({ enrolled: 0, progress: 0, posts: 0 })
  const [recentCourses, setRecentCourses] = useState([])
  const [recentActivity, setRecentActivity] = useState([])

  useEffect(() => {
    loadDashboardData()
  }, [])

  const loadDashboardData = async () => {
    try {
      // Mock stats - replace with real API calls
      setStats({ enrolled: 3, progress: 45, posts: 12 })
      setRecentCourses([
        { title: 'Introduction to Astronomy', progress: 60, id: 1 },
        { title: 'Rocket Science 101', progress: 20, id: 2 }
      ])
      setRecentActivity([
        { type: 'course', action: 'Enrolled in Rocket Science 101', time: '2h ago' },
        { type: 'post', action: 'Liked a discussion post', time: '1 day ago' }
      ])
    } catch (error) {
      toast.error('Failed to load dashboard')
    }
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-4 gap-8 mb-12">
        <div className="lg:col-span-1">
          <div className="glass p-8 rounded-2xl">
            <div className="flex items-center space-x-4 mb-6">
              <img src={user?.profilePic} alt="Profile" className="w-20 h-20 rounded-full ring-2 ring-primary-500" />
              <div>
                <h2 className="text-2xl font-bold">{user?.name}</h2>
                <p className="text-gray-400">{user?.email}</p>
              </div>
            </div>
            <Link to="/profile" className="w-full btn-primary flex items-center justify-center">
              Edit Profile
            </Link>
          </div>
        </div>

        <div className="lg:col-span-3 grid md:grid-cols-3 gap-6">
          <div className="glass p-8 rounded-2xl hover:scale-[1.02] transition-all duration-200">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-primary-500/20">
                <BookOpen className="w-8 h-8 text-primary-400" />
              </div>
              <div className="ml-4">
                <p className="text-3xl font-bold text-white">{stats.enrolled}</p>
                <p className="text-gray-400">Courses Enrolled</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-2xl hover:scale-[1.02] transition-all duration-200">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-green-500/20">
                <Clock className="w-8 h-8 text-green-400" />
              </div>
              <div className="ml-4">
                <p className="text-3xl font-bold text-white">{stats.progress}%</p>
                <p className="text-gray-400">Avg Progress</p>
              </div>
            </div>
          </div>

          <div className="glass p-8 rounded-2xl hover:scale-[1.02] transition-all duration-200">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-purple-500/20">
                <MessageCircle className="w-8 h-8 text-purple-400" />
              </div>
              <div className="ml-4">
                <p className="text-3xl font-bold text-white">{stats.posts}</p>
                <p className="text-gray-400">Posts Created</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="glass p-8 rounded-2xl mb-8">
            <h3 className="text-2xl font-bold mb-6 flex items-center">
              <BookOpen className="w-8 h-8 mr-3 text-primary-400" />
              Recent Courses
            </h3>
            <div className="space-y-4">
              {recentCourses.map((course) => (
                <div key={course.id} className="flex items-center p-4 hover:bg-white/5 rounded-xl transition-all">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-blue-600 rounded-xl flex items-center justify-center mr-4 flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-lg">{course.title}</h4>
                    <div className="flex items-center mt-1">
                      <div className="w-24 bg-gray-700 rounded-full h-2 mr-3">
                        <div 
                          className="bg-gradient-to-r from-primary-500 to-blue-600 h-2 rounded-full transition-all" 
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-400">{course.progress}%</span>
                    </div>
                  </div>
                  <Link to={`/courses/${course.id}`} className="btn-secondary px-6 py-2">
                    Continue
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div>
          <div className="glass p-8 rounded-2xl">
            <h3 className="text-2xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-center p-4 hover:bg-white/5 rounded-xl transition-all">
                  <div className="w-2 h-2 bg-primary-400 rounded-full mr-4"></div>
                  <div className="flex-1">
                    <p className="font-medium">{activity.action}</p>
                    <p className="text-sm text-gray-400">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

