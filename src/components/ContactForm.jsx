import { useState } from "react";
import { motion } from "framer-motion";
import { CONTACT_INFO } from "../constants/data";

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
    paymentSlip: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "paymentSlip" && files[0]) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prevState) => ({
          ...prevState,
          paymentSlip: reader.result,
        }));
      };
      reader.readAsDataURL(files[0]);
    } else {
      setFormData((prevState) => ({
        ...prevState,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let messageBody = `
Name: ${formData.name}
Email: ${formData.email}
Message: ${formData.message}
    `.trim();

    if (formData.paymentSlip) {
      messageBody += "\n\nPayment Slip: [Image attached]";
    }

    const whatsappUrl = `https://wa.me/${CONTACT_INFO.WHATSAPP_NUMBER}?text=${encodeURIComponent(messageBody)}`;

    window.open(whatsappUrl, "_blank");

    setFormData({ name: "", email: "", message: "", paymentSlip: null });
  };

  return (
    <>
      <h3 className="mb-6 text-2xl font-bold text-coral-red font-italiana">
        Send Us a Message
      </h3>
      <motion.form
        className="space-y-6"
        onSubmit={handleSubmit}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-slate-gray"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="block w-full px-4 py-2 mt-1 border rounded-md shadow-sm border-slate-300 focus:ring-coral-red focus:border-coral-red"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-slate-gray"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="block w-full px-4 py-2 mt-1 border rounded-md shadow-sm border-slate-300 focus:ring-coral-red focus:border-coral-red"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-slate-gray"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            required
            className="block w-full px-4 py-2 mt-1 border rounded-md shadow-sm border-slate-300 focus:ring-coral-red focus:border-coral-red"
          ></textarea>
        </div>

        <div>
          <label
            htmlFor="paymentSlip"
            className="block text-sm font-medium text-slate-gray"
          >
            Payment Slip (optional)
          </label>
          <input
            type="file"
            id="paymentSlip"
            name="paymentSlip"
            onChange={handleChange}
            accept="image/*"
            className="block w-full px-4 py-2 mt-1 text-sm border rounded-md shadow-sm text-slate-gray border-slate-300 focus:ring-coral-red focus:border-coral-red"
          />
        </div>

        <div>
          <motion.button
            type="submit"
            className="w-full px-6 py-3 text-base font-medium text-white border border-transparent rounded-md shadow-sm bg-coral-red hover:bg-coral-red-dark focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-coral-red"
          >
            Send WhatsApp Message
          </motion.button>
        </div>
      </motion.form>
    </>
  );
};

export default ContactForm;
