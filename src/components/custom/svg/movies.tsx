import React from "react";

const Movies = () => {
  return (
    <svg
      width="72"
      height="80"
      viewBox="0 0 72 80"
      xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_dddd_4339_43087)">
        <rect fill="white" x="5" y="4" width="48" height="48" rx="24" />
        <rect
          x="4"
          y="3"
          width="50"
          height="50"
          rx="25"
          fill="white"
          stroke="url(#paint0_linear_4339_43087)"
          strokeWidth="2"
        />

        <text
          x="29"
          y="28"
          textAnchor="middle"
          dominantBaseline="central"
          fontSize="24"
          fill="black"
          fontFamily="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, system-ui, sans-serif">
          🎬
        </text>
      </g>
      <defs>
        <filter
          id="filter0_dddd_4339_43087"
          x="0"
          y="0"
          width="72"
          height="80"
          filterUnits="userSpaceOnUse"
          colorInterpolationFilters="sRGB">
          <feFlood flood-opacity="0" result="BackgroundImageFix" />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="1" dy="1" />
          <feGaussianBlur stdDeviation="1.5" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.8 0 0 0 0 0.752941 0 0 0 0 0.827451 0 0 0 0.1 0"
          />
          <feBlend
            mode="normal"
            in2="BackgroundImageFix"
            result="effect1_dropShadow_4339_43087"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="2" dy="5" />
          <feGaussianBlur stdDeviation="2.5" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.8 0 0 0 0 0.752941 0 0 0 0 0.827451 0 0 0 0.09 0"
          />
          <feBlend
            mode="normal"
            in2="effect1_dropShadow_4339_43087"
            result="effect2_dropShadow_4339_43087"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="5" dy="10" />
          <feGaussianBlur stdDeviation="3.5" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.8 0 0 0 0 0.752941 0 0 0 0 0.827451 0 0 0 0.05 0"
          />
          <feBlend
            mode="normal"
            in2="effect2_dropShadow_4339_43087"
            result="effect3_dropShadow_4339_43087"
          />
          <feColorMatrix
            in="SourceAlpha"
            type="matrix"
            values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
            result="hardAlpha"
          />
          <feOffset dx="9" dy="18" />
          <feGaussianBlur stdDeviation="4" />
          <feColorMatrix
            type="matrix"
            values="0 0 0 0 0.8 0 0 0 0 0.752941 0 0 0 0 0.827451 0 0 0 0.01 0"
          />
          <feBlend
            mode="normal"
            in2="effect3_dropShadow_4339_43087"
            result="effect4_dropShadow_4339_43087"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect4_dropShadow_4339_43087"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_4339_43087"
          x1="29"
          y1="4"
          x2="29"
          y2="52"
          gradientUnits="userSpaceOnUse">
          <stop stop-color="#9459E8" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Movies;
