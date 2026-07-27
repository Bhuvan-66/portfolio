const navItems = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certificates", href: "#certificates" },
  { name: "Achievements", href: "#achievements" },
  { name: "Profiles", href: "#profiles" },
  { name: "Contact", href: "#contact" },
];

function NavLinks() {
  return (
    <>
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="relative text-gray-300 transition duration-300 hover:text-white after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:w-0 after:bg-cyan-400 after:transition-all hover:after:w-full"
        >
          {item.name}
        </a>
      ))}
    </>
  );
}

export default NavLinks;