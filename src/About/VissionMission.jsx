import React from 'react'

const VissionMission = () => {
  return (
    <div
      className="
        bg-[#003A8C]
        grid grid-cols-1
        md:grid-cols-[1fr_auto_1fr]
        gap-10
        p-10 py-20
        text-white
        text-center
      "
    >
      {/* VISION */}
      <div className="flex justify-center md:justify-end">
        <div className="max-w-[520px]">
          <p className="text-5xl md:text-6xl">Vision</p>
          <p className="mt-10 text-xl md:text-2xl font-thin">
            To be the pinnacle of real estate investment, development, and
            consultancy, offering premium and cost-effective solutions that
            redefine excellence in the industry.
          </p>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="flex justify-center">
        <div className="w-full h-px bg-white md:w-px md:h-full" />
      </div>

      {/* MISSION */}
      <div className="flex justify-center md:justify-start">
        <div className="max-w-[520px]">
          <p className="text-5xl md:text-6xl">Mission</p>
          <p className="mt-10 text-xl md:text-2xl font-thin">
            To contribute to economic, social, and sustainable development by
            crafting vibrant, high-quality, and livable communities while
            upholding integrity, precision, and customer satisfaction.
          </p>
        </div>
      </div>
    </div>
  )
}

export default VissionMission
