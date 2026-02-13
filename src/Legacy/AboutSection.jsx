export default function AboutSection() {
  return (
    <section className="relative py-25 md:py-10 bg-white p-2 md:p-0">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-10"
        style={{
          backgroundImage: 'url("/worldMap.webp")',
        }}
      />

      {/* Optional overlay 
      <div className="absolute inset-0 bg-black/20" />
      */}

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          
          <p className="mt-[40px] text-base text-justify md:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
           Mr. Sarath Subasinghe embarked on his entrepreneurial journey in 1985, entering Sri Lanka’s real estate sector with a strategic focus on land acquisition, trading, and structured redevelopment. His early initiatives laid the cornerstone for what later matured into Prabashwara Enterprises, the family-owned entity that became the central platform for all property-related activities.
            </p>
          <p className="mt-[40px] text-base text-justify md:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            Over the decades, Mr. Subasinghe cultivated a reputation for integrity, prudent investment decision-making, and exceptional capability in navigating complex land clearance and regularisation challenges. His extensive pre-ZRA experience - defined by disciplined execution, community engagement, and value-driven development—served as the foundation upon which the modern ZRA Group was ultimately built. This formative era reflects a legacy of vision, resilience, and transformation across Sri Lanka’s evolving real estate landscape.
             </p>
        </div>
      </div>
    </section>
  )
}
