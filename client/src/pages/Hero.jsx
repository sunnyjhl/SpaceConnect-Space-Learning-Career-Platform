import { Link } from 'react-router-dom'
import { Rocket, Star, Book, Users, Award, Login } from 'lucide-react'

const Hero = () => {
  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-24">
          <div className="inline-flex items-center px-6 py-3 rounded-full glass mb-8 animate-slide-up">
            <Star className="w-5 h-5 mr-2 text-yellow-400" />
            <span className="font-medium">Space Learning & Career Platform</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-white via-primary-400 to-blue-400 bg-clip-text text-transparent mb-6 animate-slide-up">
            Learn Space.
            <span className="block">Connect Careers.</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-12 leading-relaxed animate-slide-up [animation-delay:0.2s]">
            Join thousands of space enthusiasts learning cutting-edge astronomy, rocketry, and astrophysics.
            Find your dream job in the new space economy.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up [animation-delay:0.4s]">
            <Link
              to="/register"
              className="btn-primary group"
            >
              <Rocket className="w-5 h-5 mr-2 inline" />
              Get Started Free
            </Link>
            <Link
              to="/courses"
              className="btn-secondary group flex items-center"
            >
              Browse Courses
            </Link>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {[
            { icon: Book, label: '50+ Courses', desc: 'Astronomy to Rocket Science' },
            { icon: Users, label: '10K+ Members', desc: 'Active Community' },
            { icon: Award, label: 'Live Jobs', desc: 'Space Industry Careers' },
            { icon: Rocket, label: 'Progress Tracking', desc: 'Learn at your pace' },
            { icon: Star, label: 'Expert Led', desc: 'Industry Professionals' }
          ].map((feature, index) => (
            <div key={index} className="glass p-6 rounded-2xl text-center group hover:scale-105 transition-all duration-300 animate-fade-in [animation-delay:calc(0.1s*var(--i))]" style={{'--i': index}}>
              <feature.icon className="w-12 h-12 mx-auto mb-4 text-primary-400 group-hover:rotate-12 transition-transform duration-300" />
              <h3 className="text-xl font-bold mb-2">{feature.label}</h3>
              <p className="text-gray-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Hero

