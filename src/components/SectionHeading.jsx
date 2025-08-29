import { motion } from 'framer-motion';

/**
 * @typedef {Object} SectionHeadingProps
 * @property {string} title - The main title of the section.
 * @property {string} [subtitle] - An optional subtitle for the section.
 * @property {string} [className=''] - Additional CSS classes for the heading container.
 */

/**
 * Reusable component for consistent section headings.
 * @param {SectionHeadingProps} props - The properties for the SectionHeading component.
 * @returns {JSX.Element} The rendered section heading.
 */
function SectionHeading({ title, subtitle, className = '' }) {
  const headingVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      variants={headingVariants}
      className={`text-center mb-12 ${className}`}
    >
      {subtitle && (
        <p className="text-primary text-lg font-semibold mb-2">
          {subtitle}
        </p>
      )}
      <h2 className="text-4xl md:text-5xl font-extrabold text-dark leading-tight">
        {title}
      </h2>
      <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full"></div>
    </motion.div>
  );
}

export default SectionHeading;