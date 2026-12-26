"use client";

import { menuData } from "../data/MenuData";
import { useEffect, useState } from "react";

export default function MenuTabs() {
  const [activeId, setActiveId] = useState(menuData[0].id);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  useEffect(() => {
    // The active tab is the last section whose top has passed under the tabs
    const updateActive = () => {
      let current = menuData[0].id;
      menuData.forEach((category) => {
        const element = document.getElementById(category.id);
        if (element && element.getBoundingClientRect().top <= 160) {
          current = category.id;
        }
      });
      setActiveId(current);
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    return () => window.removeEventListener("scroll", updateActive);
  }, []);

  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsDropdownOpen(false);
  };

  const activeCategory = menuData.find((cat) => cat.id === activeId);

  return (
    <div className="sticky top-0 bg-white z-10 py-4 px-6 md:px-12 shadow-sm font-space-grotesk">
      {/* Mobile Dropdown */}
      <div className="md:hidden relative">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between bg-primary text-white rounded-full px-4 py-2 font-medium"
        >
          <span>{activeCategory?.title || "Select Category"}</span>
          <svg
            className={`w-5 h-5 transition-transform ${
              isDropdownOpen ? "rotate-180" : ""
            }`}
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </button>

        {isDropdownOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-10"
              onClick={() => setIsDropdownOpen(false)}
            />
            {/* Dropdown Menu */}
            <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden z-20">
              {menuData.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleClick(category.id)}
                  className={`w-full text-left px-4 py-3 transition ${
                    activeId === category.id
                      ? "bg-primary text-white font-semibold"
                      : "text-secondary hover:bg-secondary/20"
                  }`}
                >
                  {category.title}
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      {/* Desktop Tabs */}
      <ul className="hidden md:flex gap-3 overflow-x-auto hide-scrollbar max-w-5xl mx-auto">
        {menuData.map((category) => (
          <li key={category.id}>
            <button
              onClick={() => handleClick(category.id)}
              aria-current={activeId === category.id ? "page" : undefined}
              className={`
                whitespace-nowrap rounded-full border px-4 py-2 transition font-medium
                ${
                  activeId === category.id
                    ? "bg-primary text-white border-primary font-semibold"
                    : "border-primary text-secondary hover:bg-[#D4A5A5]/10"
                }
              `}
            >
              {category.title}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}