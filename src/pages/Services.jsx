import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import ServiceCard from '../components/ServiceCard';
import { SERVICES_DATA } from '../utils/constants';
import { Check } from 'lucide-react';

/**
 * Services page component.
 * Displays detailed service cards, pricing information, and additional features.
 * @returns {JSX.Element} The rendered Services page.
 */
function Services() {
  const featureVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for Services */}
      <section className="relative bg-secondary py-24 text-white text-center">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold mb-4 font-heading"
          >
            Layanan Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Solusi Lengkap untuk Setiap Kebutuhan Kendaraan Honda Anda
          </motion.p>
        </div>
      </section>

      {/* Service Cards Section */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="Penawaran Kami"
            title="Layanan Profesional yang Kami Sediakan"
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
        </div>
      </section>

      {/* Pricing Section (Placeholder) */}
      <section className="section-padding bg-gray-100">
        <div className="container">
          <SectionHeading
            subtitle="Harga Transparan"
            title="Pilihan Paket Layanan yang Fleksibel"
          />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-center text-gray-600 text-lg max-w-3xl mx-auto"
          >
            <p>Kami menawarkan berbagai paket layanan dengan harga yang kompetitif dan transparan. Hubungi kami untuk mendapatkan penawaran terbaik yang disesuaikan dengan kebutuhan Anda.</p>
            <p className="mt-4 font-semibold text-primary"><i>(Informasi harga detail tersedia saat konsultasi langsung)</i></p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
            {/* Example Pricing Card 1 */}
            <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.1 }}>
              <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-primary">
                <h3 className="text-2xl font-bold text-dark mb-4">Paket Servis Dasar</h3>
                <p className="text-gray-600 mb-6">Ideal untuk perawatan rutin dan menjaga performa.</p>
                <div className="text-4xl font-bold text-primary mb-6">Mulai dari Rp 500.000</div>
                <ul className="text-left space-y-3 text-gray-700">
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Pengecekan 10 Poin Utama</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Penggantian Oli Mesin</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Pembersihan Filter Udara</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Pengecekan Cairan Rem</li>
                </ul>
                <Link to="/contact">
                  <Button variant="primary" className="mt-8 w-full">Pesan Sekarang</Button>
                </Link>
              </div>
            </motion.div>

            {/* Example Pricing Card 2 */}
            <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.2 }}>
              <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-secondary">
                <h3 className="text-2xl font-bold text-dark mb-4">Paket Servis Lengkap</h3>
                <p className="text-gray-600 mb-6">Perawatan komprehensif untuk performa optimal.</p>
                <div className="text-4xl font-bold text-secondary mb-6">Mulai dari Rp 1.200.000</div>
                <ul className="text-left space-y-3 text-gray-700">
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Semua dari Paket Dasar</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Pengecekan Sistem Kelistrikan</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Pembersihan Injektor</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Rotasi Ban & Spooring</li>
                </ul>
                <Link to="/contact">
                  <Button variant="secondary" className="mt-8 w-full">Pesan Sekarang</Button>
                </Link>
              </div>
            </motion.div>

            {/* Example Pricing Card 3 */}
            <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.3 }}>
              <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-accent">
                <h3 className="text-2xl font-bold text-dark mb-4">Paket Premium</h3>
                <p className="text-gray-600 mb-6">Perawatan eksklusif dengan detail maksimal.</p>
                <div className="text-4xl font-bold text-accent mb-6">Konsultasi</div>
                <ul className="text-left space-y-3 text-gray-700">
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Semua dari Paket Lengkap</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Detailing Interior & Eksterior</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Pengecekan Komputer Diagnostik</li>
                  <li className="flex items-center"><Check size={20} className="text-green-500 mr-2" />Prioritas Antrian Servis</li>
                </ul>
                <Link to="/contact">
                  <Button variant="outline" className="mt-8 w-full">Konsultasi</Button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Key Features Section */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="Mengapa Memilih Kami"
            title="Keunggulan Layanan Dealer Honda"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.1 }}>
              <div className="flex items-start">
                <Check size={32} className="text-primary mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Teknisi Bersertifikat</h3>
                  <p className="text-gray-700">Tim kami terdiri dari teknisi yang terlatih dan bersertifikat langsung dari Honda, menjamin kualitas terbaik.</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.2 }}>
              <div className="flex items-start">
                <Check size={32} className="text-primary mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Suku Cadang Asli</h3>
                  <p className="text-gray-700">Kami hanya menggunakan suku cadang asli Honda untuk memastikan keamanan dan performa optimal kendaraan Anda.</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.3 }}>
              <div className="flex items-start">
                <Check size={32} className="text-primary mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Fasilitas Modern</h3>
                  <p className="text-gray-700">Bengkel kami dilengkapi dengan peralatan diagnostik dan perbaikan terbaru untuk efisiensi dan akurasi.</p>
                </div>
              </div>
            </motion.div>
            <motion.div variants={featureVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4 }}>
              <div className="flex items-start">
                <Check size={32} className="text-primary mr-4 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold text-dark mb-2">Garansi Layanan</h3>
                  <p className="text-gray-700">Kami memberikan garansi untuk setiap layanan yang kami berikan, demi ketenangan pikiran Anda.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;