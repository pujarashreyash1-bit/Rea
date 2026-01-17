import React, { useEffect, useRef } from "react";
import "./navbar.css"; // uses same css file

export default function HeaderItems({ menuItems, onItemClick }) {
  const menuRef = useRef(null);

  const initializeMenuItem = (menuItem) => {
    const menuText = menuItem.querySelector(".menu-item__text");
    if (!menuText) return;

    const chars = [...(menuText.textContent || "")];
    menuText.textContent = "";

    const spans = chars
      .map((ch) => `<span class="menu-char">${ch === " " ? "&nbsp;" : ch}</span>`)
      .join("");

    menuText.innerHTML = spans;

    const parent = menuText.parentElement;
    if (!parent) return;

    const parentHeight = parent.clientHeight;
    parent.style.height = `${parentHeight}px`;
    parent.classList.add("menu-item__wrap");

    const clone = menuText.cloneNode(true);
    clone.classList.add("menu-item__text-clone");
    parent.appendChild(clone);
  };

  const setupAnimation = (menuItem) => {
    const handleMouseOver = () => {
      const firstLine = menuItem.querySelector(".menu-item__text");
      const secondLine = menuItem.querySelector(".menu-item__text-clone");
      if (!firstLine || !secondLine) return;

      firstLine.querySelectorAll("span").forEach((span) => {
        span.style.transform = "translateY(-100%)";
      });

      secondLine.querySelectorAll("span").forEach((span) => {
        span.style.transform = "translateY(-100%)";
      });
    };

    const handleMouseLeave = () => {
      const firstLine = menuItem.querySelector(".menu-item__text");
      const secondLine = menuItem.querySelector(".menu-item__text-clone");
      if (!firstLine || !secondLine) return;

      firstLine.querySelectorAll("span").forEach((span) => {
        span.style.transform = "translateY(0%)";
      });

      secondLine.querySelectorAll("span").forEach((span) => {
        span.style.transform = "translateY(0%)";
      });
    };

    menuItem.addEventListener("mouseover", handleMouseOver);
    menuItem.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      menuItem.removeEventListener("mouseover", handleMouseOver);
      menuItem.removeEventListener("mouseleave", handleMouseLeave);
    };
  };

  useEffect(() => {
    if (!menuRef.current) return;

    const items = menuRef.current.querySelectorAll(".js-menu-item");
    const cleanupFns = [];

    items.forEach((item) => {
      initializeMenuItem(item);
      const cleanup = setupAnimation(item);
      if (cleanup) cleanupFns.push(cleanup);
    });

    return () => cleanupFns.forEach((fn) => fn());
  }, []);

  return (
    <ul className="navbarList" ref={menuRef}>
      {menuItems.map((item) => (
        <li key={item.href} className="js-menu-item navbarItem">
          <a
            href={item.href}
            onClick={(e) => onItemClick(item.href, e)}
            className="navbarLink navbarLinkAnimated"
          >
            <div className="menu-item__text">{item.text}</div>
          </a>
        </li>
      ))}
    </ul>
  );
}
