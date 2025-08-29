import { motion } from 'framer-motion';
import Card from './Card'; // Assuming Card component is available

/**
 * @typedef {Object} ServiceCardProps
 * @property {string} title - The title of the service.
 * @property {string} description - A brief description of the service.
 * @property {React.ComponentType} Icon - The Lucide React icon component for the service.
 * @property {number} [delay=0] - Animation delay in seconds.
 */

/**
 * Card component to display individual service details.
 * @param {ServiceCardProps} props - The properties for the ServiceCard component.
 * @returns {JSX.Element} The rendered service card.
 */
function ServiceCard({ title, description, Icon, delay = 0 }) {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: delay, ease: 'easeOut' } },
  };

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <Card className="text-center hover:shadow-xl transition-shadow duration-300 h-full flex flex-col items-center justify-center">
        <div className="p-4 bg-primary text-white rounded-full inline-flex items-center justify-center mb-6">
          <Icon size={48} />
        </div>
        <h3 className="text-2xl font-bold text-dark mb-3">{title}</h3>
        <p className="text-gray-600 flex-grow">{description}</p>
      </Card>
    </motion.div>
  );
}

export default ServiceCard;