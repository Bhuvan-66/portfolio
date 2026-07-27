import { motion } from "framer-motion";

import { TypeAnimation } from "react-type-animation";

import { personal } from "../../data/personal";

import Background from "./Background";
import SocialLinks from "./SocialLinks";

function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <Background />

      <div className="relative z-10 max-w-5xl mx-auto px-6">

        <motion.h3
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-cyan-400 mb-3"
        >
          Hello, I'm
        </motion.h3>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-5xl md:text-7xl font-bold"
        >
          {personal.name}
        </motion.h1>

        <div className="text-2xl md:text-4xl mt-6 font-semibold text-blue-400">
          <TypeAnimation
            sequence={[
              personal.title[0],
              2000,
              personal.title[1],
              2000,
              personal.title[2],
              2000,
              personal.title[3],
              2000,
            ]}
            wrapper="span"
            repeat={Infinity}
          />
        </div>

        <p className="text-gray-400 mt-8 max-w-2xl leading-8">
          {personal.description}
        </p>

        <div className="flex flex-wrap gap-4 mt-10">

          <a
            href={personal.resume}
            download
            className="px-7 py-3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
          >
            Download Resume
          </a>

          <a
            href="#projects"
            className="px-7 py-3 rounded-full border border-white/20"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="px-7 py-3 rounded-full border border-cyan-500"
          >
            Hire Me
          </a>

        </div>

        <SocialLinks />

      </div>
    </section>
  );
}

export default Hero;