import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import SectionHeading from '../components/SectionHeading';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import { CONTACT_INFO, SOCIAL_LINKS } from '../utils/constants';
import { Phone, Mail, MapPin } from 'lucide-react';

/**
 * Contact page component.
 * Features a contact form, map placeholder, and contact information.
 * @returns {JSX.Element} The rendered Contact page.
 */
function Contact() {
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    // Simulate API call
    console.log('Form submitted:', data);
    await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network delay
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset(); // Reset form fields after successful submission
  };

  const formVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for Contact */}
      <section className="relative bg-secondary py-24 text-white text-center">
        <div className="container">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-extrabold mb-4 font-heading"
          >
            Hubungi Kami
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto"
          >
            Kami Siap Membantu Anda dengan Segala Kebutuhan Otomotif
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info Section */}
      <section className="section-padding">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h2 className="text-3xl font-bold text-dark mb-6 font-heading">Kirim Pesan kepada Kami</h2>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Input
                id="name"
                label="Nama Lengkap"
                placeholder="Masukkan nama lengkap Anda"
                register={register}
                error={errors.name}
              />
              <Input
                id="email"
                label="Email"
                type="email"
                placeholder="Masukkan alamat email Anda"
                register={register}
                error={errors.email}
              />
              <Input
                id="phone"
                label="Nomor Telepon"
                type="tel"
                placeholder="Masukkan nomor telepon Anda"
                register={register}
                error={errors.phone}
              />
              <Textarea
                id="message"
                label="Pesan Anda"
                placeholder="Tulis pesan Anda di sini..."
                rows={6}
                register={register}
                error={errors.message}
              />
              <Button type="submit" disabled={isSubmitting} className="w-full mt-4">
                {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
              </Button>
            </form>
          </motion.div>

          {/* Contact Information & Map */}
          <motion.div
            variants={formVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col space-y-8"
          >
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <h2 className="text-3xl font-bold text-dark mb-6 font-heading">Informasi Kontak</h2>
              <ul className="space-y-6 text-gray-700 text-lg">
                <li className="flex items-start">
                  <MapPin size={28} className="text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark">Alamat Kami</h3>
                    <p>{CONTACT_INFO.address}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Phone size={28} className="text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark">Telepon Kami</h3>
                    <p>{CONTACT_INFO.phone}</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <Mail size={28} className="text-primary mr-4 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-dark">Email Kami</h3>
                    <p>{CONTACT_INFO.email}</p>
                  </div>
                </li>
              </ul>
              <div className="mt-8">
                <h3 className="font-semibold text-dark text-xl mb-4">Ikuti Kami</h3>
                <div className="flex space-x-6">
                  {SOCIAL_LINKS.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-600 hover:text-primary transition-colors duration-200"
                      aria-label={`Follow us on ${social.name}`}
                    >
                      <social.icon size={32} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="bg-gray-200 rounded-lg shadow-lg overflow-hidden h-64 lg:h-auto flex items-center justify-center text-gray-500 text-center p-4"
            >
              <p>Placeholder Peta Lokasi Dealer</p>
              {/* In a real app, embed Google Maps iframe here */}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Contact;