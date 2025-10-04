import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { products } from "../constants";
import { PopularHairClipCard, Button } from "../components";
import { arrowRight } from "../assets/icons";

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

const PopularHairClips = () => {
  const navigate = useNavigate();
  const featuredProducts = products
    .filter((product) => product.featured)
    .slice(0, 4);

  const handleShopMore = () => {
    navigate("/products");
  };

  return (
    <section id="hair-clips" className="max-container max-sm:mt-12">
      <motion.div
        className="flex flex-col justify-start gap-5"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={containerVariants}
      >
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
          <motion.h2
            className="text-3xl font-bold sm:text-4xl font-italiana"
            variants={itemVariants}
          >
            Our <span className="text-coral-red">Featured</span> Hair Clips
          </motion.h2>
          <motion.div variants={itemVariants}>
            <Button
              label="Shop Collection"
              iconURL={arrowRight}
              onClick={handleShopMore}
            />
          </motion.div>
        </div>
        <motion.p
          className="mt-2 lg:max-w-lg font-montserrat text-slate-gray"
          variants={itemVariants}
        >
          Explore our handpicked selection of featured hair clips, showcasing
          the best in style and quality. These sought-after pieces are perfect
          for adding a touch of elegance to any look.
        </motion.p>
      </motion.div>

      <motion.div
        className="grid grid-cols-1 mt-16 lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-2 sm:gap-6 gap-14"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {featuredProducts.map((product) => (
          <PopularHairClipCard key={product.name} {...product} />
        ))}
      </motion.div>
    </section>
  );
};

export default PopularHairClips;
