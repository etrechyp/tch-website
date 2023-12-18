/**
 * @type {import('next').NextConfig}
 */

const nextConfig = {
  reactStrictMode: true,
  serverRuntimeConfig: {
    secret: process.env.secret,
  },
  publicRuntimeConfig: {
    apiUrl: process.env.NODE_ENV === 'development'
      ? process.env.NEXT_LOCAL // development api
      : process.env.NEXTAUTH_URL // production api
  },
  httpAgentOptions: {
    keepAlive: true,
  },
}

module.exports = nextConfig
