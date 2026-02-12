import { FaFacebookF } from "react-icons/fa6";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#001431] text-white p-2 md:p-0">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="mb-10">
              <img src="/logo.webp" className="w-[90px]" />
            </div>

            <div className="text-[14px]">
              <p className="font-bold">Address:</p>
              <p>50/21 Old Kesbawa Road Raththanapitiya Boralesgamuwa</p>
            </div>
            <div className="text-[14px] mt-5">
              <p className="font-bold">Contact:</p>
              <p>(011) 250 9676</p>
              <p>info@zrahilings.lk</p>
            </div>
            <div className="flex flex-row gap-4 mt-10">
              <a href="#" className="text-blue-200 hover:text-white transition-colors flex gap-3 font-semibold">
                <span className="text-2xl"><a target="_blank" href="https://www.facebook.com/profile.php?id=61585155287520&mibextid=wwXIfr&rdid=ORhj2TitP6ElNLhx&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1BE4KRNXHt%2F%3Fmibextid%3DwwXIfr"><FaFacebookF /></a></span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors flex gap-3 font-semibold">
                <span className="text-2xl"><FaTwitter /></span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors flex gap-3 font-semibold">
                <span className="text-2xl"><FaInstagram /></span>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><Link className="hover:text-blue-600" to="/">Home</Link></li>
              <li><Link className="hover:text-blue-600" to="/about">About us</Link></li>
              <li><Link className="hover:text-blue-600" to="/projects">Projects</Link></li>
              <li><Link className="hover:text-blue-600" to="/services">Services</Link></li>
              {/* <li><Link className="hover:text-blue-600" to="/news">News</Link></li>
              <li><Link className="hover:text-blue-600" to="/contact">Contact</Link></li> */}
            </ul>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold mb-4">Group of Companies</h4>
            <ul className="space-y-2 text-sm text-blue-200">
              <li><a target="_blank" href="https://www.fingara.com">Fingara Town &amp; Country Club</a></li>
              <li><a target="_blank" href="https://www.fingara.com">Fingara International Cricket Academy (FICA)</a></li>
              <li><a target="_blank" href="https://www.fingara.com">Aryana Queen Beach Resort</a></li>
            </ul>
          </div>

          {/* Follow Us */}
          {/* <div>
            <h4 className="font-semibold mb-4">Follow Us</h4>
            <div className="flex flex-col gap-4">
              <a href="#" className="text-blue-200 hover:text-white transition-colors flex gap-3 font-semibold">
                <span className="text-2xl"><FaFacebookF /></span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors flex gap-3 font-semibold">
                <span className="text-2xl"><FaTwitter /></span>
              </a>
              <a href="#" className="text-blue-200 hover:text-white transition-colors flex gap-3 font-semibold">
                <span className="text-2xl"><FaInstagram /></span>
              </a>
            </div>
          </div> */}
        </div>

        {/* Bottom Bar */}
        <div className=" pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-blue-200">
          <p>Copyright © {new Date().getFullYear()} <Link target="_blank" className="hover:text-blue-600" to="https://www.macxeon.com">Macxeon</Link> Technologies. All rights reserved.</p>

          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Terms & Conditions</a>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

