import { motion } from "framer-motion";

const AboutUs = () => {
  return (
    <section className="flex items-center justify-center min-h-screen py-16 bg-pale-blue font-palanquin">
      <div className="container px-4 mx-auto">
        <motion.div
          className="max-w-3xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="mb-8 text-4xl font-bold md:text-5xl font-italiana text-coral-red">
            Elevate Your Style
          </h1>

          <div className="space-y-6 text-slate-gray">
            <p className="text-lg">
              At Elegance Clips, we believe that the smallest details can make
              the biggest impact. Our passion for hair accessories drives us to
              create pieces that not only complement your style but become an
              integral part of it.
            </p>

            <div className="w-16 h-1 mx-auto my-8 bg-coral-red"></div>

            <p>
              Founded in 2024, our journey began with a simple idea: to bring
              elegance and sophistication to everyday hair styling. Today,
              we&apos;re proud to offer a curated collection of hair clips that
              blend timeless designs with modern trends.
            </p>

            <p>
              Each of our pieces is crafted with care, using high-quality
              materials that ensure both beauty and durability. Whether
              you&apos;re dressing up for a special occasion or adding a touch
              of glamour to your daily routine, our clips are designed to make
              you feel confident and beautiful.
            </p>

            <motion.div
              className="inline-block pt-12"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <a
                href="/products"
                className="px-8 py-3 text-white transition duration-300 rounded-full bg-coral-red hover:bg-coral-red-dark"
              >
                Explore Our Collection
              </a>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutUs;
