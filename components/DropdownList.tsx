"use client";

import { ICONS } from "@/constants";
import Image from "next/image";
import { useState } from "react";

export const DropdownList = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="relative">
      <div className="cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
        <div className="filter-trigger">
          <figure>
            <Image src={ICONS.hamburger} alt="menu" width={14} height={14} />
            Most recent
          </figure>
          <Image
            src={ICONS.arrow_down}
            alt="arrow-down"
            width={20}
            height={20}
          />
        </div>
      </div>
      {isOpen && (
        <ul className="dropdown">
          {["Most recent", "Most liked"].map((option) => (
            <li key={option} className="list-item">
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
