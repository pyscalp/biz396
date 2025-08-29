import { motion } from 'framer-motion';

/**
 * @typedef {Object} GalleryItemProps
 * @property {string} src - The source URL of the image.
 * @property {string} alt - The alt text for the image.
 * @property {string} category - The category of the image.
 * @property {number} [delay=0] - Animation delay in seconds.
 */

/**
 * Component for displaying a single gallery image with animations and lazy loading.
 * @param {GalleryItemProps} props - The properties for the GalleryItem component.
 * @returns {JSX.Element} The rendered gallery item.
 */
function GalleryItem({ src, alt, category, delay = 0 }) {
  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, delay: delay, ease: 'easeOut' } },
  };

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
    >
      <img
        src={src}
        alt={alt}
        loading="lazy" // Native lazy loading
        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-dark bg-opacity-60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="text-white text-center">
          <h3 className="text-xl font-bold">{alt}</h3>
          <p className="text-sm mt-1">{category}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default GalleryItem;