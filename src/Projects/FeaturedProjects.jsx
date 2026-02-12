const projects = [
  {
    name: 'Prominent Apartment - Nugegoda',
    progress: '60% Complete',
    units: '35 Units',
    area: '68,500 sq ft',
    img: '/Projects/Prominent.webp'
  },
  {
    name: 'Vishnukovil Apartment - Kalubowila',
    progress: '90% Complete',
    units: '48 Units',
    area: '77,802 sq ft',
    img: '/Projects/REGENCY.webp'
  },
  {
    name: 'Kingsgrove Apartment - Ambalandeniya',
    progress: '60% Complete',
    units: '48 Units',
    area: '77,200 sq ft',
    img: '/Projects/Kingsgrove.webp'
  },
  {
    name: 'Fingate Apartment - Borelasgamuwa',
    progress: '70% Complete',
    units: '12 Units',
    area: '19,536 sq ft',
    img: '/Projects/Fingate.webp'
  },
]

export default function FeaturedProjects() {
  return (
    <section className="py-16 md:py-24 bg-[#F5F5F5] p-2 md:p-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-2">
            FEATURED PROJECTS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Highlighting Our Landmark Projects
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-lg transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
                <img src={project.img} alt={project.name} className="w-[100%] h-[100%]"/>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3 text-center">
                  {project.name}
                </h3>
                <div className="space-y-2 text-base text-gray-600 items-center p-5">
                  <hr />
                  <p className="text-center">
                    {project.progress}
                  </p>
                  <hr />
                  <p className="text-center">
                    {project.units}
                  </p>
                  <hr />
                  <p className="text-center">
                    {project.area}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

