const services1 = [
  {
    icon: '/1.webp',
    title: 'Property Buying & <br/> Selling',
    description:
      'We assist clients in buying and selling residential, commercial, and industrial properties through transparent processes and expert market guidance.',
  },
  {
    icon: '/2.webp',
    title: 'Property Leasing & <br/> Renting',
    description:
      'Complete leasing and rental management solutions for both residential and commercial properties, ensuring smooth tenant coordination and contract handling.',
  },
  {
    icon: '/3.webp',
    title: 'Land Management & Subdivision',
    description:
      'Professional land surveying, plotting, and subdivision services with full regulatory compliance and infrastructure planning.',
  },
  {
    icon: '/4.webp',
    title: 'Real Estate Investment Consulting',
    description:
      'Strategic investment advice backed by market insights, feasibility analysis, and risk assessment to help clients maximize long-term returns.',
  },
];

const services2 = [
  {
    icon: '/5.webp',
    title: 'Property Development',
    description:
      'From land acquisition to construction, we design and develop high-quality residential and commercial projects built to modern standards.',
  },
  {
    icon: '/6.webp',
    title: 'Property Management',
    description:
      'End-to-end property care, including maintenance, tenant management, rental administration, and operational oversight.',
  },
  {
    icon: '/7.webp',
    title: 'Marketing & Promotion',
    description:
      'Comprehensive property marketing through digital and traditional channels to increase visibility and accelerate sales or leasing.',
  },
];

const services = [...services1, ...services2];

function ServiceCard({ service }) {
  return (
    <div className="pt-[60px] min-h-[389px] w-[300px] bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition-shadow">
      <div className="mb-8">
        <img
          src={service.icon}
          alt={service.title}
          className="w-[70px] h-[70px] mx-auto"
        />
      </div>

      <h3
        className="text-[18px] font-semibold text-gray-900 mb-3 text-center leading-snug"
        dangerouslySetInnerHTML={{ __html: service.title }}
      />

      <p className="text-gray-600 leading-relaxed text-center">
        {service.description}
      </p>
    </div>
  );
}

export default function ServicesSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F5F5F5] px-2 md:px-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">

        {/* Heading */}
        {/* <div className="text-center mb-12">
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-2">
            OUR SERVICES
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Comprehensive Real Estate Solutions
          </h2>
        </div> */}

        {/* ROW 1 — First 4 cards */}
               <div className="grid place-items-center mt-1">
        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
            gap-6
            mx-auto
          "
        >
          {services.slice(0, 4).map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
</div>
        {/* ROW 2 — Last 3 cards (centered) */}
        <div className="grid place-items-center mt-6">
          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-3
              gap-6
              mx-auto
            "
          >
            {services.slice(4).map((service, index) => (
              <ServiceCard key={index} service={service} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
