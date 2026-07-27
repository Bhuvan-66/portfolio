import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { SiLeetcode } from "react-icons/si";
import { Mail } from "lucide-react";

import { contact } from "../../data/contact";

function SocialIcons() {
  const links = [
    {
      icon: FaGithub,
      href: contact.github,
    },
    {
      icon: FaLinkedin,
      href: contact.linkedin,
    },
    {
      icon: SiLeetcode,
      href: contact.leetcode,
    },
    {
      icon: Mail,
      href: `mailto:${contact.email}`,
    },
  ];

  return (
    <div className="flex gap-5 mt-8">
      {links.map((item, index) => {
        const Icon = item.icon;

        return (
          <a
            key={index}
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center hover:bg-cyan-500 transition-all duration-300 hover:scale-110"
          >
            <Icon size={22} />
          </a>
        );
      })}
    </div>
  );
}

export default SocialIcons;