import packageJson from "../../package.json";

const currentYear = new Date().getFullYear();

export const APP_CONFIG = {
  name: "Finance Flow",
  version: packageJson.version,
  copyright: `© ${currentYear}, Finance Flow.`,
  meta: {
    title: "Finance Flow - Modern Next.js Dashboard Starter Template",
    description:
      "Finance Flow is a modern, open-source dashboard starter template built with Next.js 15, Tailwind CSS v4, and shadcn/ui. Perfect for SaaS apps, admin panels, and internal tools—fully customizable and production-ready.",
  },
};
