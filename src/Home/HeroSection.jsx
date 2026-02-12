export default function HeroSection() {
  return (
    <section className="relative h-screen flex items-center justify-start bg-gradient-to-r from-blue-900/90 to-blue-800/80">
      {/* Background Image Placeholder - In production, use actual Colombo cityscape image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage: 'url("/hero.webp")',
        }}
      />
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl pt-56">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
            Leaders in Real Estate Development
          </h1>
          <p className="text-sm md:text-xl text-white leading-relaxed">
            Driven by trust, integrity, and innovation, we develop and manage properties that provide the highest quality amenities, and a seamless experience, and superior value for our customers.
          </p>
        </div>
      </div>
    </section>
  )
}

