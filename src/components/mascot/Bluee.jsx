
import { useRef, useId } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Bluee({ size = "md", className = "",ref,onMouseEnter,onMouseLeave}) {
  const container = useRef(null);
  const gradientId = `bluee-gradient-${useId().replace(/:/g, "")}`;
  const highlightId = `bluee-highlight-${useId().replace(/:/g, "")}`;

  // Consistent avatar sizes throughout the application
  const sizes = {
    sm: "w-16",
    md: "w-24",
    lg: "w-40",
    xl: "w-56",
  };

  useGSAP(() => {
    // Gentle floating and soft body movement
    gsap.to(".bluee-character", {
      y: -10,
      scaleX: 0.98,
      scaleY: 1.025,
      duration: 1.8,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      transformOrigin: "50% 50%",
    });

    // Pupils occasionally glance around
    gsap.to(".bluee-pupils", {
      x: 5,
      y: -2,
      duration: 1.2,
      repeat: -1,
      yoyo: true,
      repeatDelay: 1.5,
      ease: "sine.inOut",
    });

    // blinking
    const blink = gsap.timeline({
      repeat: -1,
      repeatDelay: 3,
    });

    blink
      .to(".bluee-eyes", {
        scaleY: 0.08,
        duration: 0.1,
        transformOrigin: "50% 50%",
        ease: "power2.in",
      })
      .to(".bluee-eyes", {
        scaleY: 1,
        duration: 0.15,
        ease: "power2.out",
      });

  }, { scope: container });

  return (
    <div
      ref={container}
      className={`${sizes[size] || sizes.md} aspect-square mx-auto ${className}`}
    >
      <svg
        ref={ref}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        viewBox="0 0 500 500"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <linearGradient
            id={gradientId}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#73D0FF" />
            <stop offset="48%" stopColor="#168FE0" />
            <stop offset="100%" stopColor="#0755A8" />
          </linearGradient>

          <linearGradient
            id={highlightId}
            x1="0"
            y1="0"
            x2="1"
            y2="1"
          >
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft shadow */}
        <ellipse
          className="bluee-shadow"
          cx="250"
          cy="432"
          rx="115"
          ry="15"
          fill="#0755A8"
          opacity="0.12"
        />

        <g className="bluee-character">

          {/* Main body */}
          <path
            d="
              M250 65
              C355 65 425 143 425 260
              C425 365 350 420 250 420
              C150 420 75 365 75 260
              C75 143 145 65 250 65
              Z
            "
            fill={`url(#${gradientId})`}
            stroke="#DDF5FF"
            strokeWidth="8"
            strokeLinejoin="round"
          />

          {/* Soft upper highlight */}
          <path
            d="
              M140 165
              C165 105 215 88 270 92
              C220 103 185 135 170 180
              C162 202 132 193 140 165
              Z
            "
            fill={`url(#${highlightId})`}
            opacity="0.65"
          />

          {/* Small glossy accent */}
          <ellipse
            cx="355"
            cy="150"
            rx="13"
            ry="25"
            transform="rotate(35 355 150)"
            fill="#FFFFFF"
            opacity="0.45"
          />

          {/* Eyes */}
          <g className="bluee-eyes">

            {/* Left eye */}
            <ellipse
              cx="180"
              cy="225"
              rx="36"
              ry="43"
              fill="#FFFFFF"
            />

            {/* Right eye */}
            <ellipse
              cx="320"
              cy="225"
              rx="36"
              ry="43"
              fill="#FFFFFF"
            />

            {/* Pupils */}
            <g className="bluee-pupils">
              <circle cx="188" cy="230" r="17" fill="#073C72" />
              <circle cx="328" cy="230" r="17" fill="#073C72" />

              {/* Eye reflections */}
              <circle cx="194" cy="223" r="6" fill="#FFFFFF" />
              <circle cx="334" cy="223" r="6" fill="#FFFFFF" />
            </g>
          </g>

          {/* Smile */}
          <path
            d="M225 290 Q250 315 275 290"
            fill="none"
            stroke="#073C72"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Cheek accents */}
          <ellipse
            cx="125"
            cy="280"
            rx="16"
            ry="8"
            fill="#BDEAFF"
            opacity="0.55"
          />

          <ellipse
            cx="375"
            cy="280"
            rx="16"
            ry="8"
            fill="#BDEAFF"
            opacity="0.55"
          />

        </g>
      </svg>
    </div>
  );
}
