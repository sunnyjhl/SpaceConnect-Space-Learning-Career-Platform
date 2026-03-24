import { useState, useEffect } from 'react'
import { MessageCircle, ThumbsUp, MessageSquare, Plus } from 'lucide-react'
import { useAuth } from '../hooks/useAuth'
import api from '../services/api'
import { toast } from 'react-hot-toast'

const Community = () => {
  const { user } = useAuth()
  const [posts, setPosts] = useState([])
  const [newPost, setNewPost] = useState('')
  const [loading, setLoading] = useState(true)
  const [loadingPost, setLoadingPost] = useState(false)

  useEffect(() => {
    loadPosts()
  }, [])

  const loadPosts = async () => {
    try {
      setLoading(true)
      const { data } = await api.get('/posts')
      setPosts(data)
    } catch (error) {
      toast.error('Failed to load community')
    } finally {
      setLoading(false)
    }
  }

  const handleCreatePost = async (e) => {
    e.preventDefault()
    if (!newPost.trim()) return

    try {
      setLoadingPost(true)
      const { data } = await api.post('/posts', { content: newPost })
      setPosts([data, ...posts])
      setNewPost('')
      toast.success('Post created!')
    } catch (error) {
      toast.error('Failed to create post')
    } finally {
      setLoadingPost(false)
    }
  }

  const toggleLike = async (postId) => {
    try {
      const { data } = await api.put(`/posts/${postId}/like`)
      setPosts(posts.map(p => p._id === postId ? data : p))
    } catch (error) {
      toast.error('Failed to like post')
    }
  }

  const addComment = async (postId, text) => {
    try {
      const { data } = await api.post(`/posts/${postId}/comment`, { text })
      setPosts(posts.map(p => p._id === postId ? data : p))
    } catch (error) {
      toast.error('Failed to add comment')
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-6 flex items-center">
          <MessageCircle className="w-12 h-12 mr-4 text-primary-400" />
          Community
        </h1>
        <p className="text-xl text-gray-300">Connect with space enthusiasts and professionals</p>
      </div>

      {/* Create Post Form */}
      <div className="glass p-8 rounded-2xl mb-12">
        <form onSubmit={handleCreatePost} className="flex gap-4">
          <textarea
            value={newPost}
            onChange={(e) => setNewPost(e.target.value)}
            placeholder="Share your thoughts about space, courses, or career questions..."
            className="flex-1 resize-none p-4 bg-white/5 border border-white/20 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent max-h-32"
            rows="2"
          />
          <button
            type="submit"
            disabled={loadingPost || !newPost.trim()}
            className="btn-primary px-8 disabled:opacity-50 whitespace-nowrap flex items-center"
          >
            <Plus className="w-5 h-5 mr-2" />
            Post
          </button>
        </form>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {posts.map((post) => (
          <div key={post._id} className="glass p-8 rounded-2xl">
            <div className="flex items-start space-x-4 mb-6">
              <img 
                src={post.author?.profilePic || '/default-avatar.png'} 
                alt={post.author?.name}
                className="w-12 h-12 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2 mb-1">
                  <h3 className="font-bold text-lg">{post.author?.name}</h3>
                  <span className="text-sm text-gray-400">
                    {new Date(post.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-gray-200 leading-relaxed mb-6">{post.content}</p>
              </div>
            </div>

            <div className="flex items-center space-x-6 mb-6 border-b border-white/10 pb-6">
              <button
                onClick={() => toggleLike(post._id)}
                className="flex items-center space-x-2 hover:bg-white/10 p-3 rounded-xl transition-all group"
              >
                <ThumbsUp className="w-5 h-5 group-hover:text-primary-400 transition-colors" />
                <span className="font-medium">{post.likes?.length || 0}</span>
              </button>
              <button className="flex items-center space-x-2 hover:bg-white/10 p-3 rounded-xl transition-all">
                <MessageSquare className="w-5 h-5" />
                <span className="font-medium">{post.comments?.length || 0}</span>
              </button>
            </div>

            {/* Comments - limited */}
            {post.comments && post.comments.slice(0, 2).map((comment, index) => (
              <div key={index} className="flex items-start space-x-3 mb-4 p-4 bg-white/5 rounded-xl -mx-4">
                <img 
                  src={comment.author?.profilePic} 
                  alt={comment.author?.name}
                  className="w-8 h-8 rounded-full flex-shrink-0 mt-1"
                />
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium text-sm">{comment.author?.name}</span>
                    <span className="text-xs text-gray-500">
                      {new Date(comment.createdAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                    </span>
                  </div>
                  <p className="text-sm">{comment.text}</p>
                </div>
              </div>
            ))}

            {/* Add comment form */}
            <form onSubmit={(e) => {
              e.preventDefault()
              const text = e.target.comment.value
              if (text.trim()) {
                addComment(post._id, text)
                e.target.reset()
              }
            }} className="flex items-center space-x-3 pt-4 border-t border-white/10">
              <img src={user.profilePic} alt="" className="w-8 h-8 rounded-full flex-shrink-0" />
              <input
                name="comment"
                placeholder="Add a comment..."
                className="flex-1 bg-white/5 border border-white/20 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent text-sm"
              />
              <button type="submit" className="btn-primary px-6 py-2 text-sm">
                Post
              </button>
            </form>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Community

