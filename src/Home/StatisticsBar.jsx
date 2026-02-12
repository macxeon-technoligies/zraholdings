const stats = [
  { label: 'LKR 10 Billion +', sublabel: 'Asset Base' },
  { label: 'LKR 2.2 Billion', sublabel: 'Depositor Payments' },
  { label: '150+', sublabel: 'Active Projects' },
  { label: 'Over 100', sublabel: 'Professional Employees' },
  { label: '35+ Years', sublabel: 'Industry Expertise' },
]

export default function StatisticsBar() {
  return (
    <section className="py-12 md:py-16 bg-blue-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 md:gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-xl md:text-3xl lg:text-3xl font-bold text-white mb-2">
                {stat.label}
              </div>
              <div className="text-sm md:text-base text-blue-200">
                {stat.sublabel}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

