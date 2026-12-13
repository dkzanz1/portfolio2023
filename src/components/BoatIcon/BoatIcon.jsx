import React from "react";

/**
 * Stylish cartoon sailboat SVG for HeroCard.
 * Sits directly over the hero water backdrop with no separate wave line.
 * @param {object} props - Component props.
 * @param {string} [props.className] - Optional CSS Module class name.
 */
function BoatIcon({ className = "" }) {
  return (
    <svg
      viewBox="0 0 96 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Main right sail */}
      <path
        d="M47 11 C61 20 69 34 71 48 L47 46 Z"
        fill="#F8FAFC"
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Subtle accent stripe on main sail */}
      <path
        d="M47.8 31 C55 29.5 61 27.5 65.5 25.5 L67.5 30 C62.5 32.5 55.5 34.5 47.8 36 Z"
        fill="#E07A5F"
      />

      {/* Front left jib sail */}
      <path
        d="M43 14 C36 27 28 38 19 46 L43 46 Z"
        fill="#EEF2F6"
        stroke="#0F172A"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Boom */}
      <rect
        x="17"
        y="45"
        width="30"
        height="4"
        rx="2"
        fill="#B45309"
        stroke="#0F172A"
        strokeWidth="2.2"
      />

      {/* Mast */}
      <rect
        x="43"
        y="7"
        width="4.5"
        height="44"
        rx="2.25"
        fill="#B45309"
        stroke="#0F172A"
        strokeWidth="2.2"
      />

      {/* Hull */}
      <path
        d="M12 50 C34 51 58 49 78 44 C74 56 64 62 52 62 H26 C18 62 14 57 12 50 Z"
        fill="#1E7B8C"
        stroke="#0F172A"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />

      {/* Hull top rim highlight */}
      <path
        d="M14.5 51.5 C35 52.5 57 50.5 75.5 46"
        stroke="#5CC6D0"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default BoatIcon;
