import NavLinks from "./NavLinks";

function MobileMenu({ isOpen }) {
  return (
    <div
      className={`md:hidden overflow-hidden transition-all duration-500 ${
        isOpen ? "max-h-[500px] py-5" : "max-h-0"
      }`}
    >
      <div className="flex flex-col gap-5">
        <NavLinks />
      </div>
    </div>
  );
}

export default MobileMenu;