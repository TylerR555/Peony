import { motion } from "framer-motion";
import ContactForm from "../components/ContactForm";

const ContactUs = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-pale-blue padding font-palanquin">
      <div className="container px-4 py-8 mx-auto md:py-12">
        <motion.div
          className="max-w-2xl mx-auto mb-8 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="mb-4 text-4xl font-bold font-italiana text-coral-red">
            Get in Touch
          </h2>
          <p className="text-xl text-slate-gray">
            We&apos;re here to help and answer any question you might have. We
            look forward to hearing from you.
          </p>
        </motion.div>

        <motion.div
          className="max-w-2xl p-8 mx-auto bg-white border border-gray-100 rounded-lg shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;
