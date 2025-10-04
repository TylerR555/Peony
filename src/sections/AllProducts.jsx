import { motion } from "framer-motion";
import { products } from "../constants";
import { PopularHairClipCard } from "../components";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const AllProducts = () => {
  return (
    <section className="max-container padding-x padding-y">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        <motion.h1
          className="mb-8 text-4xl font-bold text-center font-italiana"
          variants={itemVariants}
        >
          Our Collection of <span className="text-coral-red">Elegant</span> Hair
          Clips
        </motion.h1>

        <motion.p
          className="max-w-2xl mx-auto mb-12 text-xl text-center font-palanquin text-slate-gray"
          variants={itemVariants}
        >
          Discover our exquisite range of hair accessories, designed to elevate
          your style with grace and sophistication.
        </motion.p>

        <motion.div
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          variants={containerVariants}
        >
          {products.map((product) => (
            <motion.div key={product.name} variants={itemVariants}>
              <PopularHairClipCard {...product} />
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AllProducts;
