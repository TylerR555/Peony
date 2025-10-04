import { motion } from "framer-motion";
import { arrowRight } from "../assets/icons";
import { offer } from "../assets/images";
import { Button } from "../components";
import { useNavigate } from "react-router-dom";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.5,
      when: "beforeChildren",
      staggerChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

const SpecialOffer = () => {
  const navigate = useNavigate();

  const handleShopMore = () => {
    navigate("/products");
  };

  return (
    <motion.section
      className="flex flex-col-reverse items-center justify-between gap-10 md:flex-row max-container"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div className="flex-1 order-2 md:order-1" variants={itemVariants}>
        <img
          src={offer}
          alt="Special Collection Promotion"
          width={773}
          height={687}
          className="object-contain w-full"
        />
      </motion.div>

      <motion.div
        className="flex flex-col flex-1 order-1 md:order-2"
        variants={containerVariants}
      >
        <motion.h2
          className="text-4xl font-bold font-italiana"
          variants={itemVariants}
        >
          <span className="text-coral-red">Exclusive </span>
          Collection
        </motion.h2>
        <motion.p className="mt-4 info-text" variants={itemVariants}>
          Discover our limited-edition luxury hair clips, crafted with exquisite
          materials and unparalleled artistry. These exclusive pieces redefine
          elegance and elevate your style to new heights.
        </motion.p>
        <motion.p className="mt-6 info-text" variants={itemVariants}>
          Each hair clip in this special collection is a masterpiece, designed
          to add a touch of sophistication to any ensemble. Don&apos;t miss this
          opportunity to own a piece of wearable art.
        </motion.p>
        <motion.div
          className="flex flex-wrap gap-4 mt-11"
          variants={itemVariants}
        >
          <Button
            label="Shop Collection"
            iconURL={arrowRight}
            onClick={handleShopMore}
          />
          <Button
            label="Learn More"
            backgroundColor="bg-white"
            borderColor="border-slate-gray"
            textColor="text-slate-gray"
            onClick={handleShopMore}
          />
        </motion.div>
      </motion.div>
    </motion.section>
  );
};

export default SpecialOffer;
