import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import GalleryItem from '../components/GalleryItem';
import Button from '../components/Button';
import { GALLERY_IMAGES } from '../utils/constants';

/**
 * Gallery page component.
 * Displays a portfolio of images with category filtering and animations.
 * @returns {JSX.Element} The rendered Gallery page.
 */
function Gallery() {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(GALLERY_IMAGES.map(item => item.category))];

  const filteredImages = filter === 'All'
    ? GALLERY_IMAGES
    : GALLERY_IMAGES.filter(item => item.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for Gallery */}
      <section className="relative bg-secondary py-24 text-white text-center">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold mb-4 font-heading"
          >
            Galeri Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Jelajahi Koleksi Mobil Honda Terbaik Kami
          </motion.p>
        </div>
      </section>

      {/* Gallery Content */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="Visual Showcase"
            title="Lihat Lebih Dekat Mobil Honda Impian Anda"
          />

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map(category => (
              <Button
                key={category}
                onClick={() => setFilter(category)}
                variant={filter === category ? 'primary' : 'outline'}
                className="px-6 py-2"
              >
                {category}
              </Button>
            ))}
          </motion.div>

          {/* Image Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8"
          >
            {filteredImages.map((image, index) => (
              <GalleryItem
                key={index}
                src={image.src}
                alt={image.alt}
                category={image.category}
                delay={index * 0.05} // Staggered animation
              />
            ))}
          </motion.div>

          {filteredImages.length === 0 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center text-gray-600 text-lg mt-12"
            >
              Tidak ada gambar untuk kategori ini.
            </motion.p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Gallery;