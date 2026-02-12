const services = [
  {
    icon: '/about_vector_1.webp',
    title: 'Integrity',
    description: 'We operate with honesty, transparency, and accountability in every decision, ensuring trust and confidence among our clients and stakeholders.',
  },
  {
    icon: '/about_vector_2.webp',
    title: 'Innovation',
    description: 'We embrace modern solutions, forward-thinking strategies, and continuous improvement to deliver developments that meet evolving market needs.',
  },
  {
    icon: '/about_vector_3.webp',
    title: 'Quality',
    description: 'We are committed to maintaining high standards across all projects, ensuring durability, precision, and long-term value in every development.',
  },
  {
    icon: '/about_vector_4.webp',
    title: 'Customer Commitment',
    description: 'We prioritize customer satisfaction through personalized service, timely support, and solutions designed to enhance every client’s experience.',
  }
]

export default function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F5F5F5] p-2 md:p-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-2">
            OUR VALUES
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            The Principles That Guide Our Growth
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="p-5 pt-[60px] min-h-[389px] min-w-[298px] bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow"
            >
              <div className="text-4xl mb-8">
                <img src={service.icon} alt={service.title} className="w-[48px] h-[63px] mx-auto" />
              </div>
              <h3
                className="text-[18px] font-semibold text-gray-900 mb-3 text-center leading-snug"
                dangerouslySetInnerHTML={{ __html: service.title }}
              />
              <p className="text-gray-600 leading-relaxed text-center">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

