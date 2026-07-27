import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

import { SiGeeksforgeeks, SiLeetcode } from "react-icons/si";

import { personal } from "../../data/personal";

function SocialLinks() {
  return (
    <div className="flex gap-5 text-2xl mt-8">
      <a href={personal.github} target="_blank">
        <FaGithub />
      </a>

      <a href={personal.linkedin} target="_blank">
        <FaLinkedin />
      </a>

      <a href={`mailto:${personal.email}`}>
        <FaEnvelope />
      </a>

      <a href={personal.leetcode} target="_blank">
        <SiLeetcode />
      </a>

      <a href={personal.gfg} target="_blank">
        <SiGeeksforgeeks />
      </a>

    </div>
  );
}

export default SocialLinks;