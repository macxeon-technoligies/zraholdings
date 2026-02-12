const Advantages = [
  {
    icon: '/Services/icon_1.webp',
    title: 'Proven Development Expertise',
    description:
      'Decades of combined experience in real estate, construction, and investment ensure reliable and high-quality project execution.',
  },
  {
    icon: '/Services/icon_2.webp',
    title: 'Strong Financial Foundation',
    description:
      'With an asset base exceeding LKR 10 billion, our projects are built on stability and long-term financial strength.',
  },
  {
    icon: '/Services/icon_3.webp',
    title: 'Transparency & Responsibility',
    description:
      'Our operations follow strict regulatory compliance and ethical standards, ensuring trust and accountability in every development.',
  },
  {
    icon: '/Services/icon_4.webp',
    title: 'Nationwide Project Reach',
    description:
      'Over 150 active projects across Sri Lanka demonstrate our capability and commitment to serving diverse communities.',
  },
];

function Card({ service, index }) {
  return (
    <div
      className={`
        bg-white p-10 grid 
        grid grid-cols-1
        md:grid-cols-[80px_1fr] 
        gap-6
        min-h-[200px]
        rounded-lg
        justify-items-center
        items-center
        ${index < 2 ? 'border-b border-[#1E56A0]' : ''}
        ${index % 2 === 0 ? 'border-r border-[#1E56A0]' : ''}
      `}
    >
      <img
        src={service.icon}
        alt={service.title}
        className="w-[70px] h-[70px]"
      />

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          {service.title}
        </h3>
        <p className="text-base text-gray-600 leading-relaxed">
          {service.description}
        </p>
      </div>
    </div>
  );
}

export default function ZRAAdvantages() {
  return (
    <section className="py-20 bg-[#003A8C] px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center text-white mb-12">
          <p className="text-sm tracking-widest mb-2">WHY WORK WITH US</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            The Advantages of Choosing ZRA
          </h2>
        </div>

        {/* Outer Border */}
        <div className="border border-[#1E56A0] rounded-lg grid grid-cols-1 md:grid-cols-2 gap-5">
          {Advantages.map((service, index) => (
            <Card key={index} service={service} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
