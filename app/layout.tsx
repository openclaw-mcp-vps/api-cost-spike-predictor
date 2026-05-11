import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "API Cost Spike Predictor — Stop Surprise Bills Before They Happen",
  description: "ML-powered predictions that forecast API cost spikes 24-48 hours in advance. Integrates with OpenAI, Stripe, AWS and more."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="63974805-391e-4285-8246-6019e74b2996"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
