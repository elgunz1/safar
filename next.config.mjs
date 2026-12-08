const nextConfig = {
  devIndicators: false,
  redirects: async () => [{ source: '/', destination: '/az', permanent: false }],
};

export default nextConfig;
