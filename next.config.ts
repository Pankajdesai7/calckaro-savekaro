import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/sip-calculator",
        destination: "/calculators/investment/sip-calculator",
        permanent: true,
      },
      {
        source: "/step-up-sip-calculator",
        destination: "/calculators/investment/step-up-sip-calculator",
        permanent: true,
      },
      {
        source: "/lumpsum-calculator",
        destination: "/calculators/investment/lumpsum-calculator",
        permanent: true,
      },
      {
        source: "/cagr-calculator",
        destination: "/calculators/investment/cagr-calculator",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
