import { useState } from "react";
import { hamburger, logo } from "../assets/icons";
import { navLinks } from "../constants";
import { motion, AnimatePresence } from "framer-motion";

const Nav = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="absolute z-20 w-full py-2 padding-x">
      <nav className="flex items-center justify-between max-container">
        <a href="/">
          <img
            src={logo}
            alt="copyright sign"
            width={100}
            height={100}
            className="m-0 rounded-full"
          />
        </a>
        <ul className="items-center justify-center flex-1 hidden gap-16 lg:flex">
          {navLinks.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className="text-lg leading-normal font-montserrat text-slate-gray"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="hidden gap-2 text-lg font-medium leading-normal lg:flex font-montserrat wide:mr-24">
          <a href="/products">Explore now</a>
        </div>
        <div className="lg:hidden">
          <button onClick={toggleMenu} className="p-2">
            <img src={hamburger} alt="hamburger icon" width={25} height={25} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-30 flex items-center justify-center bg-white bg-opacity-95"
          >
            <button
              onClick={toggleMenu}
              className="absolute text-5xl top-8 right-8"
            >
              ×
            </button>
            <ul className="flex flex-col items-center gap-6">
              {navLinks.map((item) => (
                <motion.li
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <a
                    href={item.href}
                    className="text-xl font-medium leading-normal font-montserrat text-slate-gray"
                    onClick={toggleMenu}
                  >
                    {item.label}
                  </a>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <a
                  href="/products"
                  className="text-xl font-medium leading-normal text-coral-red font-montserrat"
                  onClick={toggleMenu}
                >
                  Explore now
                </a>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Nav;
