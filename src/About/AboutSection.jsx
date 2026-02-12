export default function AboutSection() {
  return (
    <section className="relative py-26 md:py-44 bg-white p-2 md:p-0">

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
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-2">
            OUR STORY
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Building a Legacy of Trust & Excellence
          </h2>
          <p className="mt-[40px] text-base text-justify md:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            ZRA Holdings is a leading real estate and investment group in Sri Lanka, built on a foundation of responsible development, financial integrity, and long-term value creation. Through the acquisition of F&G Real Estate Ltd (RECL) and Finance & Guarantee Property Developers (PDL), the Group has expanded its footprint across residential, commercial, leisure, and hospitality sectors.
          </p>
          <p className="mt-[40px] text-base text-justify md:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            With over 150 ongoing projects, experienced leadership, and a diverse portfolio that includes Fingara Town & Country Club, Fingara International Cricket Academy, and Aryana Queens Resorts, ZRA continues to shape modern communities and contribute to Sri Lanka’s economic growth.
          </p>
        </div>
      </div>
    </section>
  )
}
