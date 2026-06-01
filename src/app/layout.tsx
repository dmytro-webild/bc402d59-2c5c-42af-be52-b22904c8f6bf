import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Source_Sans_3 } from "next/font/google";



export const metadata: Metadata = {
  title: 'ViralAI Studio - Turn Ideas into Viral Videos with AI',
  description: 'Generate professional YouTube Shorts, TikToks, ads, and animations from text, scripts, or images using ViralAI Studio\'s cutting-edge AI video platform. Easy, fast, and viral-ready.',
  keywords: ["AI video generator, text to video, script to video, viral videos, YouTube Shorts, TikToks, Instagram Reels, marketing videos, AI animation, content creation platform, generative AI"],
  openGraph: {
    "title": "ViralAI Studio - Turn Ideas into Viral Videos with AI",
    "description": "Generate professional YouTube Shorts, TikToks, ads, and animations from text, scripts, or images using ViralAI Studio's cutting-edge AI video platform. Easy, fast, and viral-ready.",
    "url": "https://www.viral-ai-studio.com",
    "siteName": "ViralAI Studio",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/view-robotic-vacuum-cleaner-flat-surface_23-2151736796.jpg",
        "alt": "AI video generation studio dashboard"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "ViralAI Studio - Turn Ideas into Viral Videos with AI",
    "description": "Generate professional YouTube Shorts, TikToks, ads, and animations from text, scripts, or images using ViralAI Studio's cutting-edge AI video platform. Easy, fast, and viral-ready.",
    "images": [
      "http://img.b2bpic.net/free-photo/view-robotic-vacuum-cleaner-flat-surface_23-2151736796.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const sourceSans3 = Source_Sans_3({
  variable: "--font-source-sans-3",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${sourceSans3.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
