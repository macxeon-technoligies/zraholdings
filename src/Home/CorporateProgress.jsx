const newsItems = [
  {
    title: 'Depositors of F & G Property Developers Call for Administrator Appointment',
    description: 'Following the takeover by ZRA Holdings, remaining depositors of F & G Property Developers (Pvt) Ltd urged the appointment of a capable administrator to oversee the company’s affairs, as unresolved issues linger from the 2009 collapse.',
  },
  {
    title: 'Fingara Town & Country Club Celebrates 22 Years of Service',
    description: 'The Fingara Club marked its 22-year milestone in hospitality and leisure at its Boralesgamuwa location, reaffirming its position as a leading lifestyle destination within the ZRA Group.',
  },
  {
    title: 'Aryana Queen Beach Resort Launches Premium Beachfront Offerings',
    description: 'Located in Wadduwa, Aryana Queen Beach Resort introduced new beachfront packages and wellness amenities as part of its continued growth under the ZRA Holdings portfolio.',
  },
]

export default function CorporateProgress() {
  return (
    <section className="py-16 md:py-24 bg-white p-2 md:p-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-2">
            FEATURED PROJECTS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Discover Our Latest Corporate Progress
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {newsItems.map((item, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <span className="text-white text-6xl">🏢</span>
              </div>
              <div className="p-6">
                <h3 className="text-[18px] font-semibold text-gray-900 mb-3 text-center">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-justify">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

