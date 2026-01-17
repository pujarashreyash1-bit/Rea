import React, { useEffect, useState } from "react";
import { Drawer } from "vaul";
import { Menu, X } from "lucide-react";
import "./navbar.css";

export default function Navbar() {
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // ✅ Navbar visible ONLY on Home section
  useEffect(() => {
    const homeSection = document.querySelector("#home");
    if (!homeSection) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);

        if (!entry.isIntersecting) {
          setIsMobileMenuOpen(false);
        }
      },
      { threshold: 0.55 }
    );

    observer.observe(homeSection);
    return () => observer.disconnect();
  }, []);

  const menuItems = [
    { text: "Home", href: "#home" },
    { text: "About", href: "#about" },
    { text: "Services", href: "#services" },
    { text: "Contact", href: "#contact" },
  ];

  const handleNavigation = (href, e) => {
    e.preventDefault();
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={`navbarRoot ${isVisible ? "show" : "hide"}`}>
      <div className="navbarContainer">
        {/* Logo */}
        <a href="#home" onClick={(e) => handleNavigation("#home", e)}>
          <img src="/logo.png" alt="Logo" className="navbarLogo" />
        </a>

        {/* Desktop Menu */}
        <nav className="navbarDesktop">
          <ul className="navbarList">
            {menuItems.map((item) => (
              <li key={item.href} className="navbarItem">
                <a
                  href={item.href}
                  onClick={(e) => handleNavigation(item.href, e)}
                  className="navbarLink"
                >
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Drawer Menu */}
        <Drawer.Root
          direction="right"
          open={isMobileMenuOpen}
          onOpenChange={setIsMobileMenuOpen}
        >
          <Drawer.Trigger asChild>
            <button className="navbarMenuBtn">
              <Menu className="navbarIcon" />
            </button>
          </Drawer.Trigger>

          <Drawer.Portal>
            <Drawer.Overlay className="drawerOverlay" />
            <Drawer.Content className="drawerContent">
              <div className="drawerHeader">
                <h3 className="drawerTitle">Menu</h3>

                <Drawer.Close asChild>
                  <button className="drawerCloseBtn">
                    <X className="navbarIcon" />
                  </button>
                </Drawer.Close>
              </div>

              <div className="drawerLinks">
                {menuItems.map((item) => (
                  <Drawer.Close asChild key={item.href}>
                    <a
                      href={item.href}
                      onClick={(e) => handleNavigation(item.href, e)}
                      className="drawerLink"
                    >
                      {item.text}
                    </a>
                  </Drawer.Close>
                ))}
              </div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </div>
    </header>
  );
}
