'use client'

export default function Features() {
  const automations = [
    {
      id: 1,
      title: 'LinkedIn Outreach Automation',
      description: 'Automated personalized connection requests, message campaigns, and profile visits. Scale your outreach to 500+ connections per week.',
      benefits: [
        'Personalized message sequences',
        'Auto-response handling',
        'Analytics dashboard',
      ],
      icon: '🔗',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      id: 2,
      title: 'Email Campaign Automation',
      description: 'Send highly targeted email sequences based on customer behavior. Increase open rates by 40% with intelligent timing.',
      benefits: [
        'Smart scheduling',
        'A/B testing',
        'Conversion tracking',
      ],
      icon: '✉️',
      gradient: 'from-purple-500 to-pink-500',
    },
    {
      id: 3,
      title: 'Lead Generation Pipeline',
      description: 'Automatically capture, qualify, and nurture leads. Integrate with your CRM and watch your sales funnel fill automatically.',
      benefits: [
        'Web scraping automation',
        'Lead qualification',
        'CRM sync',
      ],
      icon: '🎯',
      gradient: 'from-orange-500 to-red-500',
    },
    {
      id: 4,
      title: 'Customer Data Integration',
      description: 'Unified customer profiles across all platforms. Real-time data sync between email, CRM, analytics, and payment systems.',
      benefits: [
        'Multi-platform sync',
        'Data validation',
        'Real-time updates',
      ],
      icon: '🔄',
      gradient: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <section id="features" className="py-24 bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Automation Solutions
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Four powerful automation workflows to supercharge your growth. Pick what you need, or combine them all.
          </p>
        </div>

        {/* Automation grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {automations.map((automation) => (
            <div
              key={automation.id}
              className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 hover:shadow-lg transition group"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${automation.gradient} rounded-xl text-3xl mb-6 group-hover:scale-110 transition`}>
                {automation.icon}
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                {automation.title}
              </h3>

              <p className="text-gray-600 mb-6">
                {automation.description}
              </p>

              <div className="space-y-3 mb-6">
                {automation.benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className="text-blue-600 font-bold">✓</span>
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>

              <button className="w-full py-3 bg-gray-100 hover:bg-gray-200 text-gray-900 font-semibold rounded-lg transition">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Comparison table */}
        <div className="mt-20 overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="pb-4 text-gray-900 font-bold">Feature</th>
                <th className="pb-4 text-gray-900 font-bold text-center">LinkedIn</th>
                <th className="pb-4 text-gray-900 font-bold text-center">Email</th>
                <th className="pb-4 text-gray-900 font-bold text-center">Lead Gen</th>
                <th className="pb-4 text-gray-900 font-bold text-center">Data Sync</th>
              </tr>
            </thead>
            <tbody>
              {[
                'API Integration',
                'Real-time Monitoring',
                'Analytics Dashboard',
                'Custom Workflows',
                '24/7 Support',
              ].map((feature, idx) => (
                <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-4 text-gray-700">{feature}</td>
                  <td className="py-4 text-center text-green-600 text-lg">✓</td>
                  <td className="py-4 text-center text-green-600 text-lg">✓</td>
                  <td className="py-4 text-center text-green-600 text-lg">✓</td>
                  <td className="py-4 text-center text-green-600 text-lg">✓</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
