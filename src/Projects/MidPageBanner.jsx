export default function MidPageBanner() {
  return (
    <section className="relative h-[600px] flex items-center justify-start bg-gradient-to-r from-blue-900/90 to-blue-800/80">
      {/* Background Image Placeholder - In production, use actual Colombo cityscape image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-100"
        style={{
          backgroundImage: 'url("/blue-frame.webp")',
        }}
      />
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl text-center">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
          150+ ongoing real estate
        </h2>
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white pt-3">
          projects across Sri Lanka.
        </h2>
      </div >
    </section >
  )
}

