import React from "react";

const Bulb = () => {
  return (
    <svg
      width="75"
      height="84"
      viewBox="0 0 75 84"
      xmlns="http://www.w3.org/2000/svg">
      <g filter="url(#filter0_dddd_4339_43085)">
        <rect
          y="18.1428"
          width="48"
          height="48"
          rx="24"
          transform="rotate(-22.2083 0 18.1428)"
          fill="white"
        />
        <rect
          fill="white"
          x="-1.30379"
          y="17.595"
          width="50"
          height="50"
          rx="25"
          transform="rotate(-22.2083 -1.30379 17.595)"
          stroke="url(#paint0_linear_4339_43085)"
          stroke-width="2"
        />

        <text
          x="31"
          y="31"
          text-anchor="middle"
          dominant-baseline="central"
          font-size="24"
          font-family="Apple Color Emoji, Segoe UI Emoji, Noto Color Emoji, system-ui, sans-serif">
          💡
        </text>
      </g>

      <defs>
        <filter
          id="filter0_dddd_4339_43085"
          x="-3"
          y="-2"
          width="82.582"
          height="90.582"
          filterUnits="userSpaceOnUse"
          color-interpolation-filters="sRGB">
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
            result="effect1_dropShadow_4339_43085"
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
            in2="effect1_dropShadow_4339_43085"
            result="effect2_dropShadow_4339_43085"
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
            in2="effect2_dropShadow_4339_43085"
            result="effect3_dropShadow_4339_43085"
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
            in2="effect3_dropShadow_4339_43085"
            result="effect4_dropShadow_4339_43085"
          />
          <feBlend
            mode="normal"
            in="SourceGraphic"
            in2="effect4_dropShadow_4339_43085"
            result="shape"
          />
        </filter>
        <linearGradient
          id="paint0_linear_4339_43085"
          x1="24"
          y1="18.1428"
          x2="24"
          y2="66.1428"
          gradientUnits="userSpaceOnUse">
          <stop stop-color="#9459E8" />
          <stop offset="1" stop-color="white" stop-opacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
};

export default Bulb;
