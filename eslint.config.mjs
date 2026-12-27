import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = [
  ...nextVitals,
  // A static export can't optimise images, so plain <img> is intended
  { rules: { "@next/next/no-img-element": "off" } },
];

export default eslintConfig;
