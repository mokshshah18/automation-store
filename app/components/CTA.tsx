'use client'

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
      <div className="max-w-4xl mx-auto px-6 text-center text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Ready to Scale Your Business?
        </h2>

        <p className="text-lg md:text-xl opacity-90 mb-12 max-w-2xl mx-auto">
          Join 500+ companies already using Automation Store to grow faster. Get started with early access pricing today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-lg hover:bg-gray-50 transition">
            Start Free Trial
          </button>
          <button className="px-8 py-4 border-2 border-white text-white font-bold rounded-lg hover:bg-white/10 transition">
            Schedule Demo
          </button>
        </div>

        {/* Footer */}
        <div className="mt-20 pt-12 border-t border-white/20">
          <div className="grid md:grid-cols-3 gap-8 mb-8 text-sm opacity-80">
            <div>
              <h4 className="font-bold mb-4 opacity-100">Product</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Security
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 opacity-100">Company</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4 opacity-100">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Terms
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:opacity-100 transition">
                    Cookies
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="text-sm opacity-75 border-t border-white/20 pt-8">
            <p>
              © 2024 Automation Store. All rights reserved. | Made with ⚡ by innovators
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
