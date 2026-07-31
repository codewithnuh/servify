 // Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful

import path from 'path';
import "./src/env.js";

const config = {
  turbopack: {
      root: path.join(__dirname, '..'),
    },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default config;
