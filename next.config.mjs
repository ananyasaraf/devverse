/** @type {import('next').NextConfig} */
const gh = process.env.GITHUB_PAGES === 'true';

/** @type {import('next').NextConfig} */
export default {
  reactStrictMode: true,
  transpilePackages: ['three'],
  ...(gh && {
    output: 'export',
    basePath: '/devverse',      // must match your repo name
    assetPrefix: '/devverse/',
    images: { unoptimized: true },
  }),
};