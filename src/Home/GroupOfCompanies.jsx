const companies = [
  {
    name: 'Fingara Town & Country Club',
    image: '/Fingara-club.webp',
    description1: 'Fingara Town & Country Club stands as one of Sri Lanka’s most recognized lifestyle and recreation destinations. Offering a comprehensive blend of sports, wellness, entertainment, and hospitality, the club caters to families, professionals, and corporate groups alike.',
    description2: 'With facilities including swimming pools, tennis courts, badminton, indoor cricket, karate, Zumba, a fully equipped gym, banquet spaces, fine dining, and private event venues, Fingara delivers an elevated leisure experience for both members and non-members. The club continues to strengthen its presence through community engagement, quality service delivery, and premium lifestyle offerings.',
  },
  {
    name: 'Fingara International Cricket Academy (FICA)',
    image: '/FICA.webp',
    description1: 'FICA is a premier cricket training institute dedicated to nurturing the next generation of Sri Lankan cricketers. Equipped with modern indoor and outdoor practice facilities, FICA offers structured coaching programs designed by seasoned professionals.',
    description2: 'The academy focuses on technical skills, tactical understanding, fitness, and mental conditioning—ensuring athletes are trained to compete at school, club, national, and international levels. Beyond coaching, FICA promotes discipline, teamwork, and sportsmanship, playing a key role in shaping future cricket talent in the country.',
  },
  {
    name: 'Aryana Queen Beach Resort',
    image: '/Aryana.webp',
    description1: 'Aryana Queen Beach Resort is a four-star hospitality property offering a refined blend of comfort, elegance, and service excellence. Designed for both business and leisure travelers, the hotel features modern rooms and suites, banquet halls, conference facilities, fine dining, and a range of recreational amenities.',
    description2: 'With its focus on delivering personalized experiences and maintaining high service standards, Aryana Queens Resorts continues to enhance its reputation as a premium hospitality provider. From events and weddings to business functions and weekend getaways, the resort caters to a wide range of guest needs with professionalism and attention to detail.',
  },
]

export default function GroupOfCompanies() {
  return (
    <section className="py-16 md:py-24 bg-white p-2 md:p-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-12">
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-2">
            COMPANY DETAILS
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Our Group of Companies
          </h2>
        </div>

        <div className="space-y-12">
          {companies.map((company, index) => (
            <div>
              <div
                key={index}
                className={`
        flex flex-col md:flex-row gap-8 items-center
        ${index === 1 ? "md:flex-row-reverse" : ""}
      `}
              >
                {/* Image */}
                <div className="text-4xl mb-8 md:mb-0">
                  <img
                    src={company.image}
                    alt={company.name}
                    className="w-[448px] h-[360px] object-cover rounded-md"
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                    {company.name}
                  </h3>

                  <p className="text-[#4A4A4A] leading-relaxed text-base">
                    {company.description1}
                  </p>

                  <p className="text-[#4A4A4A] leading-relaxed text-base mt-4">
                    {company.description2}
                  </p>
                </div>
              </div>
              <hr className="my-8"/>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

