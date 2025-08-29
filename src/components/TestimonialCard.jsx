import { motion } from 'framer-motion';
import Card from './Card'; // Assuming Card component is available
import { Quote } from 'lucide-react';

/**
 * @typedef {Object} TestimonialCardProps
 * @property {string} name - The name of the person giving the testimonial.
 * @property {string} quote - The testimonial quote.
 * @property {number} [delay=0] - Animation delay in seconds.
 */

/**
 * Card component to display individual customer testimonials.
 * @param {TestimonialCardProps} props - The properties for the TestimonialCard component.
 * @returns {JSX.Element} The rendered testimonial card.
 */
function TestimonialCard({ name, quote, delay = 0 }) {
  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: delay, ease: 'easeOut' } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Card className="text-center relative p-8 h-full flex flex-col justify-between">
        <Quote size={48} className="text-primary absolute top-4 left-4 opacity-20" />
        <p className="text-gray-700 text-lg italic mb-6 mt-8">"{quote}"</p>
        <div className="font-semibold text-dark text-xl mt-auto">- {name}</div>
      </Card>
    </motion.div>
  );
}

export default TestimonialCard;