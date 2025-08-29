import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import TestimonialCard from '../components/TestimonialCard';
import Button from '../components/Button';
import { SERVICES_DATA, TESTIMONIALS } from '../utils/constants';

/**
 * Home page component.
 * Displays a hero section, services preview, testimonials, and a call to action.
 * @returns {JSX.Element} The rendered Home page.
 */
function Home() {
  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* Services Preview Section */}
      <section className="section-padding bg-light">
        <div className="container">
          <SectionHeading
            subtitle="Layanan Unggulan Kami"
            title="Solusi Lengkap untuk Kebutuhan Otomotif Anda"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES_DATA.map((service, index) => (
              <ServiceCard
                key={service.title}
                title={service.title}
                description={service.description}
                Icon={service.icon}
                delay={index * 0.1}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/services">
              <Button variant="outline">Lihat Semua Layanan</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-gray-100">
        <div className="container">
          <SectionHeading
            subtitle="Apa Kata Pelanggan Kami"
            title="Pengalaman Terbaik Bersama Kami"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.name}
                name={testimonial.name}
                quote={testimonial.quote}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="bg-secondary text-white py-20">
        <div className="container text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight"
          >
            Siap Memiliki Honda Impian Anda?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl mb-8 max-w-3xl mx-auto"
          >
            Jangan ragu untuk menghubungi tim kami. Kami siap membantu Anda menemukan mobil yang sempurna.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link to="/contact">
              <Button variant="primary" className="text-lg px-8 py-4">
                Hubungi Kami Sekarang
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}

export default Home;