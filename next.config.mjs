export default {
  experimental: { cpus: 2 },
  async redirects() {
    return [
      {
        source: "/services/geo",
        destination: "/services/ai-search",
        permanent: true,
      },
      {
        source: "/work/posters",
        destination: "/work?filter=Branding",
        permanent: true,
      },
    ];
  },
};
