import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import { Users, Building, Globe, Heart } from 'lucide-react'; // Using allowed icons

/**
 * About page component.
 * Displays company story, team, values, and mission.
 * @returns {JSX.Element} The rendered About page.
 */
function About() {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for About */}
      <section className="relative bg-secondary py-24 text-white text-center">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold mb-4 font-heading"
          >
            Tentang Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Dedikasi Kami untuk Keunggulan Otomotif
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="Kisah Kami"
            title="Perjalanan Kami dalam Melayani Anda"
          />
          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto text-center"
          >
            Dealer Honda telah berdiri selama lebih dari dua dekade, berawal dari sebuah visi sederhana untuk menyediakan akses mudah ke kendaraan Honda berkualitas tinggi bagi masyarakat. Sejak awal, kami berkomitmen untuk tidak hanya menjual mobil, tetapi juga membangun hubungan jangka panjang dengan setiap pelanggan melalui pelayanan yang jujur, transparan, dan profesional.
            <br /><br />
            Kami bangga telah menjadi bagian dari perjalanan ribuan keluarga dan individu dalam menemukan kendaraan yang tepat untuk kebutuhan mereka. Dengan tim yang berdedikasi dan fasilitas modern, kami terus berinovasi untuk memastikan setiap kunjungan Anda adalah pengalaman yang menyenangkan dan memuaskan.
          </motion.p>
        </div>
      </section>

      {/* Our Values */}
      <section className="section-padding bg-gray-100">
        <div className="container">
          <SectionHeading
            subtitle="Nilai-nilai Kami"
            title="Prinsip yang Mendorong Kami Maju"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <motion.div variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.1 }}>
              <Card className="text-center h-full">
                <Users size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-dark mb-2">Fokus Pelanggan</h3>
                <p className="text-gray-600">Kepuasan Anda adalah prioritas utama kami. Kami mendengarkan dan beradaptasi untuk memenuhi kebutuhan Anda.</p>
              </Card>
            </motion.div>
            <motion.div variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.2 }}>
              <Card className="text-center h-full">
                <Building size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-dark mb-2">Integritas</h3>
                <p className="text-gray-600">Kami beroperasi dengan kejujuran dan transparansi dalam setiap interaksi dan transaksi.</p>
              </Card>
            </motion.div>
            <motion.div variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.3 }}>
              <Card className="text-center h-full">
                <Globe size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-dark mb-2">Keunggulan</h3>
                <p className="text-gray-600">Kami selalu berusaha memberikan yang terbaik, dari produk hingga layanan purna jual.</p>
              </Card>
            </motion.div>
            <motion.div variants={cardVariants} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} transition={{ delay: 0.4 }}>
              <Card className="text-center h-full">
                <Heart size={48} className="text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold text-dark mb-2">Gairah</h3>
                <p className="text-gray-600">Kami memiliki gairah yang mendalam terhadap otomotif dan kepuasan pelanggan.</p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="section-padding">
        <div className="container">
          <SectionHeading
            subtitle="Misi Kami"
            title="Mewujudkan Impian Berkendara Anda"
          />
          <motion.p
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-lg text-gray-700 leading-relaxed max-w-4xl mx-auto text-center"
          >
            Misi kami adalah menjadi dealer Honda terkemuka yang dikenal karena keunggulan layanan, pilihan produk yang komprehensif, dan komitmen tak tergoyahkan terhadap kepuasan pelanggan. Kami bertekad untuk menciptakan pengalaman pembelian dan kepemilikan mobil yang mulus, menyenangkan, dan berkesan bagi setiap individu.
          </motion.p>
        </div>
      </section>

      {/* Our Team (Placeholder) */}
      <section className="section-padding bg-gray-100">
        <div className="container">
          <SectionHeading
            subtitle="Tim Kami"
            title="Wajah di Balik Layanan Terbaik"
          />
          <motion.div
            variants={textVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            className="text-center text-gray-600 text-lg"
          >
            <p>Tim profesional kami siap melayani Anda dengan sepenuh hati. Dari konsultan penjualan hingga teknisi ahli, setiap anggota tim kami berdedikasi untuk memberikan pengalaman terbaik.</p>
            <p className="mt-4"><i>(Placeholder for team photos/profiles)</i></p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default About;