import { NavLink } from 'react-router-dom';
import { NAV_LINKS, SOCIAL_LINKS, CONTACT_INFO } from '../utils/constants';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

/**
 * Footer component for displaying copyright, navigation, and contact information.
 * @returns {JSX.Element} The rendered footer.
 */
function Footer() {
  return (
    <footer className="bg-secondary text-white py-12">
      <div className="container grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {/* Brand Info */}
        <div className="col-span-1">
          <NavLink to="/" className="text-3xl font-bold text-primary font-heading mb-4 block">
            Dealer Honda
          </NavLink>
          <p className="text-gray-300 text-sm">
            Temukan mobil Honda impian Anda dengan penawaran terbaik dan layanan purna jual yang terpercaya.
          </p>
          <div className="flex space-x-4 mt-6">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-primary transition-colors duration-200"
                aria-label={social.name}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="col-span-1">
          <h3 className="text-xl font-semibold text-white mb-4">Tautan Cepat</h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  className="text-gray-300 hover:text-primary transition-colors duration-200"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="col-span-1">
          <h3 className="text-xl font-semibold text-white mb-4">Kontak Kami</h3>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start">
              <MapPin size={20} className="text-primary mr-3 flex-shrink-0 mt-1" />
              <span>{CONTACT_INFO.address}</span>
            </li>
            <li className="flex items-center">
              <Phone size={20} className="text-primary mr-3" />
              <span>{CONTACT_INFO.phone}</span>
            </li>
            <li className="flex items-center">
              <Mail size={20} className="text-primary mr-3" />
              <span>{CONTACT_INFO.email}</span>
            </li>
            <li className="flex items-center">
              <Clock size={20} className="text-primary mr-3" />
              <span>{CONTACT_INFO.hours}</span>
            </li>
          </ul>
        </div>

        {/* Newsletter (Placeholder) */}
        <div className="col-span-1">
          <h3 className="text-xl font-semibold text-white mb-4">Tetap Terhubung</h3>
          <p className="text-gray-300 text-sm mb-4">
            Dapatkan informasi terbaru dan promo eksklusif langsung ke inbox Anda.
          </p>
          <form className="flex">
            <input
              type="email"
              placeholder="Email Anda"
              className="flex-grow px-4 py-2 rounded-l-md bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button
              type="submit"
              className="bg-primary text-white px-4 py-2 rounded-r-md hover:bg-red-700 transition-colors duration-200"
            >
              Daftar
            </button>
          </form>
        </div>
      </div>

      <div className="border-t border-gray-700 mt-10 pt-8 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Dealer Honda. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;