import { motion } from "framer-motion";
import { Button } from "../components";
import { heroImage, sakura } from "../assets/images";
import { arrowRight } from "../assets/icons";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleShopMore = () => {
    navigate("/products");
  };

  return (
    <section
      id="home"
      className="relative flex flex-col w-full h-[80vh] lg:flex-row"
    >
      <motion.div
        className="relative z-10 flex flex-col items-start justify-center w-full px-6 pt-10 lg:w-1/2 lg:pt-20 lg:px-12 xl:px-24"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.p
          className="pt-16 text-lg sm:pt-0 font-montserrat text-coral-red sm:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Our Summer collections
        </motion.p>

        <motion.h1
          className="mt-6 text-4xl font-bold leading-tight font-italiana sm:text-7xl lg:text-8xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <span className="relative z-10 pr-4 bg-white whitespace-nowrap">
            The New Arrival
          </span>
          <br />
          <motion.span
            className="inline-block mt-2 text-coral-red"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6, duration: 0.4 }}
          >
            Hair Clips
          </motion.span>
        </motion.h1>
        <motion.p
          className="max-w-sm mt-6 mb-10 text-base leading-7 font-montserrat text-slate-gray sm:text-lg sm:leading-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Discover stylish hair clip arrivals, quality comfort, and innovation
          for your elegant style.
        </motion.p>

        <motion.div
          className="relative"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.4 }}
        >
          <Button
            label="Shop now"
            iconURL={arrowRight}
            onClick={handleShopMore}
          />
        </motion.div>
      </motion.div>
      <motion.img
        src={sakura}
        alt="sakura decoration"
        className="absolute object-contain -bottom-20 -left-15 sm:-left-25 opacity-70"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.7, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      />

      <motion.div
        className="relative z-0 flex items-center justify-center w-full mt-20 lg:mt-0 lg:w-1/2 xl:w-3/5"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
      >
        <motion.img
          src={heroImage}
          alt="luxury hair clips"
          className="object-contain w-full h-auto max-h-[50vh] lg:max-h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </section>
  );
};

export default Hero;
