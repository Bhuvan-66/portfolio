import { useState } from "react";

import { Divide as Hamburger } from "hamburger-react";

import { motion } from "framer-motion";

import NavLinks from "./NavLinks";

import MobileMenu from "./MobileMenu";

function Navbar() {
  const [isOpen, setOpen] = useState(false);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-white/5 border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">

        <div className="flex justify-between items-center h-20">

          <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
            Portfolio
          </h1>

          <div className="hidden md:flex gap-8 items-center">
            <NavLinks />

            <a
              href="/images/Bhuvaneshwaran D_resume_web.pdf"
          
              download="Bhuvan_resume.pdf"
              className="rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 px-5 py-2 font-medium transition hover:scale-105 inline-block"
            >
              Resume
            </a>
          </div>

          <div className="md:hidden">
            <Hamburger toggled={isOpen} toggle={setOpen} />
          </div>

        </div>

        <MobileMenu isOpen={isOpen} />

      </div>
    </motion.nav>
  );
}

export default Navbar;