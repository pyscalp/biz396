import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { NAV_LINKS } from '../utils/constants';
import Button from './Button';

/**
 * @typedef {Object} MobileMenuProps
 * @property {boolean} isOpen - Whether the mobile menu is open.
 * @property {() => void} onClose - Function to close the mobile menu.
 */

/**
 * Mobile menu component for small screens.
 * @param {MobileMenuProps} props - The properties for the MobileMenu component.
 * @returns {JSX.Element} The rendered mobile menu.
 */
function MobileMenu({ isOpen, onClose }) {
  const menuVariants = {
    hidden: { x: '100%' },
    visible: { x: '0%', transition: { type: 'spring', stiffness: 100, damping: 20 } },
  };

  return (
    <motion.div
      initial="hidden"
      animate={isOpen ? 'visible' : 'hidden'}
      variants={menuVariants}
      className="fixed inset-0 bg-dark bg-opacity-95 z-50 flex flex-col p-8 md:hidden"
    >
      <div className="flex justify-end mb-8">
        <Button onClick={onClose} variant="ghost" className="p-2">
          <X size={32} className="text-white" />
        </Button>
      </div>
      <nav className="flex flex-col items-center space-y-6 text-2xl">
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.name}
            to={link.path}
            onClick={onClose}
            className={({ isActive }) =>
              `text-white hover:text-primary transition-colors duration-200 ${isActive ? 'font-bold text-primary' : ''}`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
      <div className="mt-auto text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Dealer Honda. All rights reserved.</p>
      </div>
    </motion.div>
  );
}

export default MobileMenu;