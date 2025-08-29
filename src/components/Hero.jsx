import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from './Button';

/**
 * Hero component for the Home page.
 * Features a full-screen background, animated headline, value proposition, and CTA.
 * @returns {JSX.Element} The rendered Hero section.
 */
function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <section
      className="relative h-screen flex items-center justify-center text-white overflow-hidden"
      style={{
        backgroundImage: 'url(/images/hero-bg.svg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-dark bg-opacity-70"></div> {/* Overlay for text readability */}
      <div className="container relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 font-heading"
          >
            Temukan Mobil Impian Anda <br className="hidden md:inline"/>di Dealer Honda
          </motion.h1>
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto"
          >
            Kami menawarkan pilihan terlengkap, layanan terbaik, dan penawaran eksklusif untuk pengalaman berkendara yang tak tertandingi.
          </motion.p>
          <motion.div
            variants={itemVariants}
          >
            <Link to="/services">
              <Button variant="primary" className="text-lg px-8 py-4 mr-4">
                Lihat Model Terbaru
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="text-lg px-8 py-4">
                Hubungi Kami
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;