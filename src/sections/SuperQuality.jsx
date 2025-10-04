import { motion } from "framer-motion";
import { tree2 } from "../assets/images";
import { Button } from "../components";

const PremiumQuality = () => {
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

  return (
    <motion.section
      id="about-us"
      className="flex flex-col w-full gap-10 lg:grid lg:grid-cols-9 max-container"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
    >
      <motion.div
        className="flex flex-col justify-center order-2 col-span-9 lg:order-1 lg:col-span-3 padding-y"
        variants={containerVariants}
      >
        <motion.h2
          className="text-4xl font-bold capitalize font-italiana"
          variants={itemVariants}
        >
          We Craft
          <span className="text-coral-red"> Premium </span>
          <span className="text-coral-red">Quality </span> Hair Clips
        </motion.h2>
        <motion.p className="mt-4 info-text" variants={itemVariants}>
          Our meticulously designed hair clips blend elegance with
          functionality, elevating your style with unparalleled sophistication.
          Each piece is a testament to our commitment to quality and innovation.
        </motion.p>
        <motion.p className="mt-6 info-text" variants={itemVariants}>
          We source the finest materials and employ expert craftsmanship to
          ensure each hair clip is not just an accessory, but a work of art.
        </motion.p>
        <motion.div className="mt-11" variants={itemVariants}>
          <Button label="Explore Collection" />
        </motion.div>
      </motion.div>

      <motion.div
        className="flex items-center justify-center order-1 col-span-9 lg:order-2 lg:col-span-6"
        variants={itemVariants}
      >
        <motion.img
          src={tree2}
          alt="sakura decoration"
          className="object-contain w-full h-auto max-w-[900px]"
        />
      </motion.div>
    </motion.section>
  );
};

export default PremiumQuality;
