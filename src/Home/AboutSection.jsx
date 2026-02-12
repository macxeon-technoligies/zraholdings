import { Link } from "react-router-dom";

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
            ABOUT US
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Building a Legacy of Trust & Excellence
          </h2>
          <p className="text-base text-justify md:text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
            ZRA Holdings is a trusted leader in Sri Lanka’s real estate and investment sector, driven by a commitment to responsible development, financial integrity, and long-term value creation. Through decades of industry expertise, strategic acquisitions, and a diverse project portfolio, we deliver high-quality residential, commercial, and lifestyle developments across the country. With strong subsidiaries, over 150 active projects, and a growing national footprint, ZRA Holdings continues to shape modern communities and contribute to Sri Lanka’s economic progress.
          </p>
          <Link to="/about">
            <span className="inline-block mt-8 bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded transition-colors cursor-pointer">
              Read More
            </span>
          </Link>
        </div>
      </div>
    </section>
  )
}
