
export default function Bluee() {
  const bodyPath = `
    M250 110
    C340 110 395 175 410 265
    C422 335 420 385 385 398
    C340 410 160 410 115 398
    C80 385 78 335 90 265
    C105 175 160 110 250 110
    Z
  `;

  return (
    <div className="w-64 mx-auto">
      <svg
        viewBox="0 0 500 500"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full overflow-visible"
      >
        <defs>
          <clipPath id="bluee-clip">
            <path d={bodyPath} />
          </clipPath>
        </defs>

        {/* Character: main animation target */}
        <g id="bluee-character">

          {/* Body */}
          <g id="bluee-body">
            <path
              d={bodyPath}
              fill="#a8e3e7"
              stroke="#eef0f0"
              strokeWidth="5"
              strokeLinejoin="round"
            />
          </g>

          {/* Liquid stays inside body */}
          <g clipPath="url(#bluee-clip)">

            {/* Main liquid */}
            <g id="bluee-liquid">
              <path
                d="
                  M70 280
                  Q160 245 250 280
                  T430 280
                  L440 450
                  L60 450
                  Z
                "
                fill="#054c92"
              />
            </g>

            {/* Independent liquid surface */}
            <g id="bluee-wave">
              <path
                d="
                  M70 280
                  Q160 245 250 280
                  T430 280
                "
                fill="none"
                stroke="#55B9EE"
                strokeWidth="7"
                strokeLinecap="round"
              />
            </g>
          </g>

          {/* Eyes */}
          <g id="bluee-eyes">
            <g id="bluee-eye-left">
              <circle
                cx="165"
                cy="215"
                r="19"
                fill="#054c92"
              />
            </g>

            <g id="bluee-eye-right">
              <circle
                cx="335"
                cy="215"
                r="19"
                fill="#054c92"
              />
            </g>
          </g>

          {/* Mouth */}
          <g id="bluee-mouth">
            <path
              d="M236 242 Q250 257 264 242"
              fill="none"
              stroke="#054c92"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </g>

        </g>
      </svg>
    </div>
  );
}
