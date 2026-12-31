/** @type {import('next').NextConfig} */
export default {
  output: 'export', // builds a plain "out" folder that any host can serve
  trailingSlash: true,
  images: { unoptimized: true },
};
