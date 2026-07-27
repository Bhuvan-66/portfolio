import { motion } from "framer-motion";

import { personal } from "../../data/personal";

function AboutCard() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 60 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: .6 }}
      viewport={{ once: true }}
      className="space-y-8"
    >
      <div>

        <h3 className="text-3xl font-bold">

          About Me

        </h3>

        <p className="text-gray-400 mt-5 leading-8">

          {personal.about}

        </p>

      </div>

      <div>

        <h3 className="text-2xl font-semibold">

          Career Objective

        </h3>

        <p className="text-gray-400 mt-4 leading-8">

          {personal.objective}

        </p>

      </div>

    </motion.div>
  );
}

export default AboutCard;