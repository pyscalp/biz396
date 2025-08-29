import { motion } from 'framer-motion';

/**
 * @typedef {'primary' | 'secondary' | 'outline' | 'ghost'} ButtonVariant
 */

/**
 * @typedef {Object} ButtonProps
 * @property {React.ReactNode} children - The content of the button.
 * @property {ButtonVariant} [variant='primary'] - The visual style of the button.
 * @property {string} [className=''] - Additional CSS classes.
 * @property {() => void} [onClick] - Click event handler.
 * @property {'button' | 'submit' | 'reset'} [type='button'] - The type of the button.
 * @property {boolean} [disabled=false] - Whether the button is disabled.
 */

/**
 * Reusable Button component with different variants and hover effects.
 * @param {ButtonProps} props - The properties for the Button component.
 * @returns {JSX.Element} The rendered button.
 */
function Button({ children, variant = 'primary', className = '', onClick, type = 'button', disabled = false }) {
  const baseClasses = 'px-6 py-3 rounded-md font-semibold transition-all duration-300 ease-in-out focus:outline-none focus:ring-2 focus:ring-offset-2';

  const variantClasses = {
    primary: 'bg-primary text-white hover:bg-red-700 focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-blue-900 focus:ring-secondary',
    outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary',
    ghost: 'text-primary hover:bg-primary/10 focus:ring-primary',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`${baseClasses} ${variantClasses[variant]} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
      onClick={onClick}
      type={type}
      disabled={disabled}
    >
      {children}
    </motion.button>
  );
}

export default Button;