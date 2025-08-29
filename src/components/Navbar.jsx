import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { NAV_LINKS } from '../utils/constants';
import Button from './Button';
import MobileMenu from './MobileMenu';

/**
 * Navbar component for site navigation.
 * Includes desktop and mobile menu functionality.
 * @returns {JSX.Element} The rendered navigation bar.
 */
function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="bg-dark text-white shadow-lg sticky top-0 z-40">
      <div className="container flex items-center justify-between py-4">
        {/* Logo */}
        <NavLink to="/" className="text-2xl font-bold text-primary font-heading">
          Dealer Honda
        </NavLink>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-8">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `relative text-lg font-medium transition-colors duration-200 ${
                  isActive ? 'text-primary' : 'text-white hover:text-primary'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {link.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-primary transform translate-y-full"></span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <Button onClick={toggleMobileMenu} variant="ghost" className="p-2">
            <Menu size={32} className="text-white" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <MobileMenu isOpen={isMobileMenuOpen} onClose={toggleMobileMenu} />
    </header>
  );
}

export default Navbar;