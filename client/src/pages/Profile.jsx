import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import api from '../services/api'
import { toast } from 'react-hot-toast'
import { Camera, User, Mail, Image } from 'lucide-react'

const Profile = () => {
  const { user, logout } = useAuth()
  const [editing, setEditing] = useState(false)
  const [formData, setFormData] = useState({
    name: user?.name || '',
    profilePic: user?.profilePic || ''
  })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await api.put('/auth/profile', formData)
      toast.success('Profile updated!')
      // Update context would be better with dispatch
      window.location.reload()
    } catch (error) {
      toast.error('Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-6">Profile</h1>
        <p className="text-xl text-gray-400">Manage your SpaceConnect account</p>
      </div>

      <div className="glass p-12 rounded-3xl max-w-2xl mx-auto">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="flex flex-col items-center space-y-6">
            <div className="relative group">
              <img 
                src={formData.profilePic}
                alt="Profile"
                className="w-32 h-32 rounded-full ring-4 ring-primary-500/30 object-cover shadow-2xl transition-all group-hover:ring-primary-400/50"
              />
              <label className="absolute -bottom-2 -right-2 bg-primary-600 hover:bg-primary-700 p-4 rounded-full cursor-pointer transition-all shadow-2xl group-hover:scale-110">
                <Camera className="w-6 h-6 text-white" />
                <input
                  type="file"
                  className="hidden"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0]
                    if (file) {
                      const url = URL.createObjectURL(file)
                      setFormData({ ...formData, profilePic: url })
                    }
                  }}
                />
              </label>
            </div>

            <div className="w-full text-center">
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full max-w-md mx-auto text-3xl font-bold text-center bg-transparent border-none focus:ring-0 p-0 text-white placeholder-gray-500"
                placeholder="Your name"
                disabled={!editing}
              />
            </div>
          </div>

          <div className="text-center space-y-2">
            <div className="flex items-center justify-center space-x-3 text-gray-400">
              <Mail className="w-5 h-5" />
              <span>{user?.email}</span>
            </div>
            <div className="flex items-center justify-center space-x-3 text-sm text-gray-500">
              <Image className="w-4 h-4" />
              <span>Profile picture uploaded</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t border-white/10">
            <button
              type="button"
              onClick={() => setEditing(!editing)}
              className="flex-1 btn-secondary flex items-center justify-center"
            >
              <User className="w-5 h-5 mr-2" />
              {editing ? 'Cancel' : 'Edit Profile'}
            </button>
            {editing && (
              <button
                type="submit"
                disabled={loading}
                className="flex-1 btn-primary flex items-center justify-center disabled:opacity-50"
              >
                {loading ? 'Saving...' : 'Save Changes'}
              </button>
            )}
          </div>
        </form>

        <div className="mt-12 pt-12 border-t border-white/10">
          <h3 className="text-2xl font-bold mb-8 text-center">Account Actions</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <button
              onClick={logout}
              className="w-full p-6 glass hover:bg-red-500/20 border border-red-500/30 text-red-400 hover:text-red-300 rounded-2xl transition-all font-medium"
            >
              Log Out
            </button>
            <button className="w-full p-6 glass hover:bg-gray-500/20 border border-gray-500/30 text-gray-400 hover:text-gray-300 rounded-2xl transition-all font-medium">
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Profile

