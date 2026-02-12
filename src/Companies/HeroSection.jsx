export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-start overflow-hidden">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url("/hero-2.webp")',
        }}
      />

      {/* Gradient + Black Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 via-blue-900/60 to-transparent" />
      <div className="absolute inset-0 bg-black/20" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-56">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Our Group of Companies
          </h1>
          <p className="text-sm md:text-xl text-white leading-relaxed">
            A diversified portfolio spanning lifestyle, sports, and hospitality, strengthening ZRA’s presence across multiple industries.
          </p>
        </div>
      </div>
    </section>
  );
}
