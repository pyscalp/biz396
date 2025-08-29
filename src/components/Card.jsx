/**
 * @typedef {Object} CardProps
 * @property {React.ReactNode} children - The content of the card.
 * @property {string} [className=''] - Additional CSS classes for the card.
 */

/**
 * Reusable Card component for displaying content with a consistent style.
 * @param {CardProps} props - The properties for the Card component.
 * @returns {JSX.Element} The rendered card.
 */
function Card({ children, className = '' }) {
  return (
    <div className={`bg-white rounded-lg shadow-lg p-6 ${className}`}>
      {children}
    </div>
  );
}

export default Card;