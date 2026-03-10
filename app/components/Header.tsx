'use client'

export default function Header() {
  return (
    <header className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-lg">AS</span>
          </div>
          <span className="text-xl font-bold text-gray-900">Automation Store</span>
        </div>

        <nav className="hidden md:flex gap-8 items-center">
          <a href="#features" className="text-gray-600 hover:text-gray-900 transition">
            Features
          </a>
          <a href="#automation" className="text-gray-600 hover:text-gray-900 transition">
            Automations
          </a>
          <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition">
            Get Started
          </button>
        </nav>
      </div>
    </header>
  )
}
