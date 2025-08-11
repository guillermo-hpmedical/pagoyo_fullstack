/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // You can configure an HTTP proxy here if running both frontend and backend
  // on different ports, but the backend already sets CORS headers allowing
  // requests from localhost:3000.  For production you may wish to set up
  // rewrite rules so API calls `/api` are proxied to the backend.
};

module.exports = nextConfig;