import { useState } from "react";

const leaders = [
  {
    name: 'Mr. Sarath Subasinghe',
    role: 'Chairman',
    img: '/About/Mr.Sarath_Subasinghe.webp',
    text1: 'Mr. Sarath Subasinghe is a distinguished entrepreneur and an influential leader in Sri Lanka’s property development and investment landscape. With a business legacy spanning over three decades, he is widely recognised for his strategic foresight, ethical leadership, and ability to transform complex, distressed situations into sustainable opportunities.',
    text2: 'Mr. Subasinghe began his entrepreneurial journey in 1985, initially engaging in real estate acquisition and trading. His commitment to quality and his business acumen enabled him to expand globally by 1997, when he ventured into the export of high-end furniture to Denmark, the Netherlands, and Japan. Operating primarily from the Netherlands, he successfully built and managed a thriving international enterprise until his strategic return to Sri Lanka in 2005.',
    text3: 'Back in Sri Lanka, he re-established his footprint in the property sector as a developer, agent, and investor. All commercial operations were consolidated under Prabashwara Enterprises, the family-owned company through which he continues to lead numerous high-value, high-impact development initiatives.',
    text4: 'In 2007, Mr. Subasinghe took on the challenging task of regularising a 320-perch land parcel encumbered by unauthorized occupants. Through structured negotiations, transparency, and fair compensation, he successfully cleared the property, enabling a project valued at LKR 600 million.',
    text5: 'In 2015, he spearheaded the clearance and divestment of a 120-perch land block in Kirulapone, relocating 75 families and ultimately facilitating its sale to Fairway Holdings (Pvt) Ltd for LKR 500 million—now developed as the landmark Fairway Latitude. In 2016, he was entrusted by The Browns Group to clear a strategically significant 90-perch property in Slave Island, adjoining the Cinnamon Life mega-project. Once again, he delivered results through ethical negotiations and a community-centric approach, in a project valued at LKR 800 million.',
    text6: 'A defining milestone in his career came in 2018, when a consortium of professionals sought his leadership and investment expertise to rescue the distressed F & G Property Group, formerly under the Ceylinco umbrella. Recognising the magnitude of the issue—especially the urgent need to provide relief to thousands of deposit holders who had been waiting nearly 15 years for a resolution—Mr. Subasinghe accepted the challenge with conviction and responsibility.',
    text7: 'To support this mission, he established ZRA Holdings (Pvt) Ltd as a dedicated investment and turnaround platform. Following a rigorous, transparent, and Court-supervised process, the Supreme Court of Sri Lanka formally appointed ZRA Holdings as the Approved Investor. Through Prabashwara Enterprises, Mr. Subasinghe committed LKR 500 million to stabilise, revive, and restructure the F & G Group, while ensuring the long-overdue settlement of depositors—restoring hope, confidence, and dignity to individuals who had endured financial uncertainty for over a decade.',
    text8: 'Today, Mr. Sarath Subasinghe continues to guide ZRA Holdings and its affiliated ventures with the same principles that have defined his career: integrity, accountability, strategic insight, and an unwavering commitment to delivering value to stakeholders and communities alike. His leadership remains a catalyst for sustainable growth, responsible development, and meaningful transformation across Sri Lanka’s real estate and investment sectors.'
  },
  {
    name: 'Mrs. Madusha Shiromi Edirimanna',
    role: 'Managing Director',
    img: '/About/Mrs.Madusha_Edirimanna.webp',
    text1: 'Mrs. Madusha Shiromi Edirimanna serves as the Managing Director of the Group, providing visionary leadership and authoritative oversight across all business verticals. A seasoned real estate professional operating under the company’s licensed practice, she contributes a sophisticated understanding of the property sector, robust managerial capability, and exceptional cross-cultural competence shaped by her international exposure.',
    text2: 'Originating from a distinguished entrepreneurial lineage, Mrs. Subasinghe embodies a heritage of commercial discernment, principled governance, and relationship-centric leadership. These attributes fundamentally influence her stewardship of the Group and reinforce its reputation for integrity, professionalism, and long-term value creation.',
    text3: 'Having spent a significant portion of her life in Japan, she brings a refined appreciation of global business discipline, superior service ethics, and operational excellence. The precision, punctuality, and quality-driven ethos inherent in the Japanese business environment have profoundly informed her leadership style, cultivating a culture of continuous improvement and meticulous attention to detail within the organization.',
    text5: 'In her role as Managing Director, Mrs. Edirimanna,',
    p1: 'Champions strategic planning, investment assessment, and new business development initiatives',
    p2: 'Directs daily operations with a focus on governance, efficiency, risk management, and performance optimisation',
    p3: 'Ensures that all real estate and hospitality ventures uphold stringent professional, regulatory, and customer-service standards',
    p4: 'Strengthens investor confidence and advances cross-border partnerships, international alliances, and institutional relationships',
    p5: 'Collaborates closely with the Chairman, Mr. Sarath Subasinghe, in shaping the Group’s long-term strategic trajectory',
    p6: 'Fosters an organisational culture anchored in integrity, discipline, accountability, and operational excellence',
    text6: 'With her strong business heritage, extensive global exposure, and unwavering commitment to quality, Mrs. Subasinghe plays an indispensable role in advancing the Group’s strategic agenda and sustaining its growth, credibility, and corporate resilience.',
  },
  {
    name: 'Mr. Cyril Gunapala',
    role: 'Director',
    img: '/About/Mr.Cyril_Gunapala.webp',
    text1: 'Mr. G. D. Cyril Gunapala is a distinguished governance specialist and senior public-sector strategist who currently serves as a Director of ZRA Group of Companies and a Director of the Finance & Guarantee (F&G) Group of Companies. His appointment to the Boards reflects his extensive expertise in national administration, institutional leadership, and development policy, accumulated over several decades of service in senior capacities within the Government of Sri Lanka and in international diplomatic assignments.',
    text2: 'A career marked by intellectual depth, policy discernment, and administrative excellence, Mr. Gunapala has held a broad range of high-level positions including Minister (Senior Diplomatic Officer) at the Sri Lankan High Commission in Australia, Additional Secretary to the President, Advisor to His Excellency the President on economic affairs, Chairman and Acting Chairman of national statutory bodies, and Secretary to several provincial ministries. His leadership across these roles has contributed meaningfully to policy coherence, institutional reform, and the advancement of national development priorities.',
    text3: 'During his diplomatic tenure in Canberra, he strengthened Sri Lanka’s bilateral relationship with Australia by advancing trade, investment, and institutional cooperation, while also supporting community and diaspora engagement. As Additional Secretary and later Advisor to the President, he guided national policy evaluation, oversaw ministerial performance, and facilitated key economic reforms within the Presidential Secretariat, demonstrating strategic acuity and exceptional analytical capability.',
    text4: 'Mr. Gunapala’s leadership extends across multiple key public institutions, where he has served as Chairman of the National Lotteries Board, Acting Chairman of the National Film Corporation, Secretary of the Ministry of Agriculture (Western Province), Secretary of the Ministry of Samurdhi, and Deputy Chief Secretary (Planning) at the Western Province Provincial Council. Through these appointments, he has directed large-scale public programmes, supervised institutional strengthening initiatives, and shaped long-term developmental frameworks at national and provincial levels.',
    text5: 'He has also played a central role in numerous national studies and sector assessments, including labour-market research, construction and vocational sector surveys, return-migration studies, film industry rehabilitation programmes, and the preparation of the Provincial Development Strategy for the Western Province. His work has supported evidence-based policy design and informed critical development interventions across multiple ministries.',
    text6: 'Mr. Gunapala’s academic achievements reflect a strong multidisciplinary foundation. He holds a Bachelor’s Degree in Law from the Open University of Sri Lanka and a Bachelor of Arts (Special Degree) from the University of Peradeniya. He has completed advanced diplomas in project evaluation (The Netherlands), applied social statistics (University of Sri Jayewardenepura), and project management and programme administration (School of Economics, Finland). His professional development is further enhanced by specialised international training in the United States, Finland, and Bangladesh on manpower planning, technology transfer, and good governance.',
    text7: 'He began his career as an Assistant Lecturer at the University of Colombo, progressing through increasingly senior administrative roles before rising to national-level appointments in presidential and ministerial offices. His longstanding commitment to public service, combined with his strategic insight and administrative rigour, now guides his contributions to the Boards of ZRA Group and the F&G Group of Companies.'
  },
  {
    name: 'Brigadier General (Rtd) Ranjan de Silva',
    role: 'Director',
    img: '/About/Mr.Ranjan_De_Silva.webp',
    text1: 'Brigadier General (Rtd) Ranjan de Silva is an eminent corporate leader whose career spans distinguished military service, high-level corporate governance, and strategic stewardship across several sectors of national importance. He serves on the Board of Directors of the Finance & Guarantee Group (F&G Group), a central real-estate and property development arm of the ZRA Group. He also sits on the Board of Aryana Queen Hotels (Pvt) Ltd, a premier four-star hospitality enterprise within the Group, where his discerning leadership continues to shape the organisation’s strategic direction and institutional resilience.',
    text2: 'In addition to his roles within the ZRA Group, he is a director of the company that functions as the sole authorised agent for BMW motor vehicles in Sri Lanka. In this capacity, he has demonstrated exceptional proficiency in the stewardship of human resources, labour relations, legal affairs, and regulatory compliance. He further presides over the insurance portfolio of the company and its subsidiaries, valued at over LKR one billion a responsibility he has discharged with exceptional precision, prudence, and fiduciary integrity since 2005.',
    text3: 'Prior to entering the corporate domain, Brigadier General de Silva completed twenty-six years of exemplary service in the Regular Force of the Sri Lanka Army, retiring with the highly respected rank of Brigadier General. His military career is distinguished by his ability to stabilize and administer law-and-order operations in conflict-affected regions with an unblemished record of safeguarding human life. His command approach marked by restraint, proportionality, and unwavering respect for human rights received international acclaim as a rare demonstration of ethical leadership under conditions of extreme operational complexity.',
    text4: 'Following his retirement from military service, he played a pioneering national role in advancing the United Nations Programme of Action to curb the proliferation of illicit small arms. He represented Sri Lanka at numerous high-level UN forums in New York, Geneva, Seoul, and several other international capitals. His contributions earned recognition for helping lay the early intellectual groundwork for what later evolved into the global Arms Trade Treaty.',
    text5: 'Brigadier General de Silva is an intellectually rigorous and widely read thinker, consistently engaged with global developments in political affairs, governance, economic trends, and environmental sustainability. He maintains a particular interest in the global climate discourse and strongly advocates for rapid national and international transition towards renewable energy to avert an impending ecological crisis. He read Law at the University of Peradeniya and holds a Diploma in International Affairs, complementing his broader engagement with international relations and geopolitical analysis.',
    text6: 'Throughout his military, public, and corporate careers, he has been regarded for his integrity of character, clarity of judgment, and principled approach to leadership. His presence within the ZRA Group’s leadership framework brings depth, stability, and a refined strategic outlook that strengthens the governance culture of the organisation.'
  },
]

export default function OurLeadership() {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleReadMore = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <section className="py-16 md:py-24 bg-white p-2 md:p-0">
      <div className="container  px-4 sm:px-6 lg:px-3 max-w-full">
        <div className="text-center mb-12">
          <p className="text-sm md:text-base text-gray-600 uppercase tracking-wider mb-2">
            OUR LEADERSHIP
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
            Leadership That Drives Our Growth
          </h2>
        </div>

        <div>
          {leaders.map((leader, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div key={index} className="text-gray-600">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  <div className="from-blue-400 to-blue-600 flex items-center justify-center">
                    <img src={leader.img} alt={leader.name} className="w-[full] h-[full] rounded-lg" />
                  </div>
                  <div className="p-6 pl-0 md:pl-6">
                    <h3 className="text-3xl font-semibold text-gray-900 text-left">
                      {leader.name}
                    </h3>
                    <div className="text-[18px] text-black items-center mt-1 mb-2">
                      <p className="text-left">
                        {leader.role}
                      </p>
                    </div>
                    <div className="text-base text-gray-600 items-left mt-7">
                      <p className="text-justify">
                        {leader.text1}
                      </p><br />
                      <p className="text-justify">
                        {leader.text2}
                      </p><br />
                      <p className="text-justify">
                        {leader.text3}
                      </p><br />
                    </div>
                  </div>
                </div>
                {isExpanded && (
                  <div className="md:p-10">
                    {leader.text4 && (
                      <p className="text-justify">
                        {leader.text4}
                      </p>
                    )}
                    <p className="text-justify mt-1">
                      {leader.text5}
                    </p>
                    <ul className="list-disc list-inside text-justify mt-1 pl-5 ">
                      {leader.p1 && <li>{leader.p1}</li>}
                      {leader.p2 && <li>{leader.p2}</li>}
                      {leader.p3 && <li>{leader.p3}</li>}
                      {leader.p4 && <li>{leader.p4}</li>}
                      {leader.p5 && <li>{leader.p5}</li>}
                      {leader.p6 && <li>{leader.p6}</li>}
                    </ul>
                    {leader.text6 && (
                      <p className="text-justify mt-2">
                        {leader.text6}
                      </p>
                    )}
                    {leader.text7 && (
                      <p className="text-justify mt-2">
                        {leader.text7}
                      </p>
                    )}
                    {leader.text8 && (
                      <p className="text-justify mt-2">
                        {leader.text8}
                      </p>
                    )}
                  </div>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
                  <div></div>
                  {(leader.text5 || leader.text6 || leader.text7 || leader.text8) && (
                    <button
                      onClick={() => toggleReadMore(index)}
                      className="mt-4 text-[#000000] font-semibold hover:underline flex md:ml-[25px] lg:ml-[25px] items-center"
                    >
                      <p className="underline text-[18px] ">{isExpanded ? "Read Less" : "Read More"}</p>
                    </button>
                  )}
                </div>
                <hr className="my-8 text-[#C4C4C4]" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  )
}

