import { useEffect, useState } from "react";
import logo from "../assets/logo.png";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Scroll lock when menu open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  // Prevent scroll
  useEffect(() => {
    const handleScroll = (e) => {
      if (isOpen) {
        e.preventDefault();
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isOpen]);

  // Scroll to section
  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsOpen(false);

    const offset = -70;
    const element = document.getElementById(id);

    if (element) {
      const elementPosition =
        element.getBoundingClientRect().top + window.scrollY;

      const offsetPosition = elementPosition + offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <nav className="fixed z-10 w-full border-b border-orange-500/10 bg-emerald-950">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <div className="flex items-center">
            <a href="/">
              <img
                src={logo}
                alt="AdCarrot"
                className="w-[120px] h-[20px]"
              />
            </a>
          </div>

          {/* Menu Button */}
          <button
            className="bg-orange-500 text-white px-4 py-2 rounded"
            onClick={() => setIsOpen(!isOpen)}
          >
            Menu
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;