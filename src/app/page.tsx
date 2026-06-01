"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import FaqSplitMedia from '@/components/sections/faq/FaqSplitMedia';
import FeatureCardTwentyThree from '@/components/sections/feature/FeatureCardTwentyThree';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroSplitKpi from '@/components/sections/hero/HeroSplitKpi';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import MetricSplitMediaAbout from '@/components/sections/about/MetricSplitMediaAbout';
import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import ProductCardTwo from '@/components/sections/product/ProductCardTwo';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import { Edit, Feather, Film, Globe, MessageSquare, Music, Sparkles, User } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="small"
        sizing="mediumLargeSizeLargeTitles"
        background="none"
        cardStyle="solid"
        primaryButtonStyle="flat"
        secondaryButtonStyle="solid"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingOverlay
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "Dashboard",
          id: "dashboard",
        },
        {
          name: "Collaboration",
          id: "collaboration",
        },
        {
          name: "Templates",
          id: "templates",
        },
        {
          name: "Features",
          id: "features",
        },
        {
          name: "Pricing",
          id: "pricing",
        },
        {
          name: "Community",
          id: "community",
        },
      ]}
      brandName="ViralAI Studio"
      button={{
        text: "Generate Free Video",
        href: "#dashboard",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitKpi
      background={{
        variant: "sparkles-gradient",
      }}
      title="Turn Any Idea Into a Viral Video in Seconds"
      description="Create YouTube Shorts, TikToks, Instagram Reels, marketing videos, ads, animations, and storytelling content with the power of AI."
      kpis={[
        {
          value: "500K+",
          label: "Videos Generated",
        },
        {
          value: "100K+",
          label: "Creators",
        },
        {
          value: "1B+",
          label: "Views",
        },
      ]}
      enableKpiAnimation={true}
      tag="Next-Gen AI Video"
      tagIcon={Sparkles}
      buttons={[
        {
          text: "Generate Free Video",
          href: "#dashboard",
        },
        {
          text: "Watch Demo",
          href: "#",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/view-robotic-vacuum-cleaner-flat-surface_23-2151736796.jpg?_wi=1"
      imageAlt="AI video generation studio dashboard"
      mediaAnimation="slide-up"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/new-quality-young-woman-applying-sample-new-toning-cream-her-hand_259150-60071.jpg",
          alt: "Community Member 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/portrait-handsome-man-night-city-lights_23-2149024717.jpg",
          alt: "Community Member 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/gorgeous-dark-haired-woman-looking-phone-screen-laughing-outdoor-portrait-beautiful-latin-girl-isolated-wooden-wall-with-her-device_197531-10629.jpg",
          alt: "Community Member 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/beautiful-woman-thinking-what-write_23-2148304862.jpg",
          alt: "Community Member 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-handsome-man-standing-winter-park-portrait_1303-13234.jpg",
          alt: "Community Member 5",
        },
      ]}
      avatarText="Join 100K+ Viral Creators"
      marqueeItems={[
        {
          type: "text-icon",
          text: "Text to Video",
          icon: MessageSquare,
        },
        {
          type: "text-icon",
          text: "AI Avatars",
          icon: User,
        },
        {
          type: "text",
          text: "Script Generation",
        },
        {
          type: "text-icon",
          text: "4K Export",
          icon: Film,
        },
        {
          type: "text",
          text: "Global Translation",
        },
        {
          type: "text-icon",
          text: "Custom Soundtracks",
          icon: Music,
        },
      ]}
      marqueeSpeed={40}
    />
  </div>

  <div id="dashboard" data-section="dashboard">
      <MetricSplitMediaAbout
      useInvertedBackground={true}
      title="Your Creative Hub: The ViralAI Studio Dashboard"
      description="Experience a fully interactive AI video generation dashboard designed for seamless creativity. From prompt to publish, control every aspect of your viral content."
      metrics={[
        {
          value: "Prompt to Video",
          title: "Intuitive Interface",
        },
        {
          value: "Customizable Output",
          title: "Tailored Content",
        },
        {
          value: "Real-time Previews",
          title: "Instant Feedback",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/woman-freelancer-talking-people-webinar-lesson-videocall-using-online-class-videoconference-chat-with-colleagues-young-adult-attending-teleconference-call-social-distance_482257-48573.jpg"
      imageAlt="Interactive AI video generator dashboard"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="supported-videos" data-section="supported-videos">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "yt-shorts",
          brand: "Social Media",
          name: "YouTube Shorts",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "1.2M",
          imageSrc: "http://img.b2bpic.net/free-photo/young-content-creator-using-cellphone-film-room-tour-subscribers_482257-118706.jpg?_wi=1",
          imageAlt: "AI generated YouTube Shorts",
        },
        {
          id: "tiktok",
          brand: "Social Media",
          name: "TikTok Videos",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "800K",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-equipment-used-film-online-podcast-episode_482257-82389.jpg",
          imageAlt: "AI generated TikTok Videos",
        },
        {
          id: "instagram-reels",
          brand: "Social Media",
          name: "Instagram Reels",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "750K",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-making-makeup-vlog-with-her-smartphone_23-2149039744.jpg",
          imageAlt: "AI generated Instagram Reels",
        },
        {
          id: "ads",
          brand: "Marketing",
          name: "Product Advertisements",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "500K",
          imageSrc: "http://img.b2bpic.net/free-photo/girl-virtual-reality-glasses-created-with-help-generative-ai-technology_185193-161835.jpg?_wi=1",
          imageAlt: "AI generated Product Advertisements",
        },
        {
          id: "explainer",
          brand: "Education",
          name: "Explainer Videos",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "400K",
          imageSrc: "http://img.b2bpic.net/free-photo/still-life-books-versus-technology_23-2150063014.jpg",
          imageAlt: "AI generated Explainer Videos",
        },
        {
          id: "cartoon",
          brand: "Entertainment",
          name: "Cartoon Videos",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "300K",
          imageSrc: "http://img.b2bpic.net/free-photo/digital-art-style-illustration-graphic-designer_23-2151536934.jpg",
          imageAlt: "AI generated Cartoon Videos",
        },
        {
          id: "storytelling",
          brand: "Creative",
          name: "AI Storytelling",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "250K",
          imageSrc: "http://img.b2bpic.net/free-photo/person-working-late-night-computer-home_52683-105038.jpg",
          imageAlt: "AI Storytelling Videos",
        },
        {
          id: "realestate",
          brand: "Business",
          name: "Real Estate Videos",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "200K",
          imageSrc: "http://img.b2bpic.net/free-photo/ai-generated-house-design_23-2150666353.jpg",
          imageAlt: "AI generated Real Estate Videos",
        },
        {
          id: "business-promo",
          brand: "Business",
          name: "Business Promotions",
          price: "AI-Powered",
          rating: 5,
          reviewCount: "180K",
          imageSrc: "http://img.b2bpic.net/free-photo/professional-architectural-designer-configures-floor-plan-dual-monitors_482257-119148.jpg",
          imageAlt: "AI generated Business Promotions",
        },
      ]}
      title="Generate Any Video Type for Any Platform"
      description="Whether it's for social media, marketing, or education, ViralAI Studio creates diverse video content tailored to your needs."
    />
  </div>

  <div id="collaboration" data-section="collaboration">
      <FeatureCardTwentyThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      features={[
        {
          id: "invite-members",
          title: "Invite Team Members",
          tags: [
            "Easy Setup",
            "Scalable",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/meeting-developers_1098-19850.jpg",
          imageAlt: "Team members collaborating on a project",
        },
        {
          id: "share-projects",
          title: "Share & Manage Projects",
          tags: [
            "Secure",
            "Organized",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/scientific-biochemistry-genetics-engineering-concept_53876-20968.jpg",
          imageAlt: "Project management interface",
        },
        {
          id: "live-comments",
          title: "Live Comments & Feedback",
          tags: [
            "Real-time",
            "Efficient",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/pieces-film-near-camera-cassettes_23-2147852383.jpg",
          imageAlt: "Comments section on a video timeline",
        },
        {
          id: "real-time-edit",
          title: "Real-time Editing Together",
          tags: [
            "Synchronized",
            "Dynamic",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/digital-banking-transparent-screen_53876-105382.jpg",
          imageAlt: "Multiple users editing video timeline",
        },
        {
          id: "approve-content",
          title: "Content Version Approval",
          tags: [
            "Controlled",
            "Streamlined",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/copy-space-cinema-equipment_23-2148470228.jpg",
          imageAlt: "Version control and approval workflow",
        },
      ]}
      title="Collaborate & Create: The AI Workspace"
      description="Bring your team together to craft viral videos. Our collaborative workspace streamlines your production pipeline from concept to final approval."
    />
  </div>

  <div id="community" data-section="community">
      <TestimonialCardSix
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "creator-1",
          name: "Alex Chen",
          handle: "@ViralVisions",
          testimonial: "ViralAI Studio transformed my content creation. The community is so inspiring, and seeing my videos go viral is incredible!",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-developing-photos-darkroom-medium-shot_23-2149893811.jpg",
          imageAlt: "Alex Chen, content creator",
        },
        {
          id: "creator-2",
          name: "Maria Rodriguez",
          handle: "@AI_Artisan",
          testimonial: "I love the challenges! It pushes my creativity and the template marketplace is a fantastic way to earn from my designs.",
          imageSrc: "http://img.b2bpic.net/free-photo/middle-eastern-businessman-does-daily-tasks-corporate-job_482257-116713.jpg",
          imageAlt: "Maria Rodriguez, AI artisan",
        },
        {
          id: "creator-3",
          name: "Sam Patel",
          handle: "@DigitalDreams",
          testimonial: "The easiest way to make professional videos. ViralAI Studio is a game-changer for my marketing efforts and growing my audience.",
          imageSrc: "http://img.b2bpic.net/free-photo/joyful-woman-black-jacket-liking-lip-posing-isolated-background-charming-lady-dark-suit-smiling-white-backdrop_197531-18516.jpg",
          imageAlt: "Sam Patel, digital marketer",
        },
        {
          id: "creator-4",
          name: "Chloe Kim",
          handle: "@ReelGenius",
          testimonial: "From idea to viral short in minutes! The AI tools are intuitive, and I've connected with so many talented creators here.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-organizing-live-shop_23-2149947455.jpg",
          imageAlt: "Chloe Kim, short-form video creator",
        },
        {
          id: "creator-5",
          name: "Ben Carter",
          handle: "@StoryWeaverAI",
          testimonial: "Finally, a platform that empowers my storytelling. The quality is unmatched, and the community support is fantastic.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiley-teacher-with-headphones-holding-online-class-from-home_23-2148680483.jpg",
          imageAlt: "Ben Carter, AI storyteller",
        },
        {
          id: "creator-6",
          name: "Evelyn Reed",
          handle: "@VisualMaven",
          testimonial: "Earning commissions on my templates has been a great bonus. ViralAI Studio is truly a platform for creators by creators.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-handsome-male-smiling_23-2148729639.jpg",
          imageAlt: "Evelyn Reed, visual artist",
        },
      ]}
      title="Join a Thriving Creator Community"
      description="Connect with fellow AI artists, share your masterpieces, discover trending templates, and rise to the top of the leaderboard!"
      speed={40}
      topMarqueeDirection="left"
    />
  </div>

  <div id="templates" data-section="templates">
      <ProductCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      products={[
        {
          id: "template-trending",
          brand: "Top Pick",
          name: "Trending Shorts",
          price: "$9.99",
          rating: 5,
          reviewCount: "1.5K",
          imageSrc: "http://img.b2bpic.net/free-photo/lifestyle-leisure-recreation-activity-icon_53876-21313.jpg",
          imageAlt: "Trending Shorts video template",
        },
        {
          id: "template-business",
          brand: "Professional",
          name: "Business Promotion",
          price: "$19.99",
          rating: 5,
          reviewCount: "1.2K",
          imageSrc: "http://img.b2bpic.net/free-photo/music-player-play-song-concept_53876-122852.jpg",
          imageAlt: "Business Promotion video template",
        },
        {
          id: "template-cartoon",
          brand: "Creative",
          name: "Cartoon Storytelling",
          price: "$14.99",
          rating: 5,
          reviewCount: "900",
          imageSrc: "http://img.b2bpic.net/free-photo/social-media-communication-concept_23-2150822057.jpg",
          imageAlt: "Cartoon Storytelling video template",
        },
        {
          id: "template-educational",
          brand: "Informative",
          name: "Educational Content",
          price: "$12.99",
          rating: 5,
          reviewCount: "850",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-girl-looking-into-microscope-holding-smartphone_23-2148778948.jpg",
          imageAlt: "Educational Content video template",
        },
        {
          id: "template-product",
          brand: "Marketing",
          name: "Product Launch",
          price: "$24.99",
          rating: 5,
          reviewCount: "700",
          imageSrc: "http://img.b2bpic.net/free-photo/cyber-monday-deals-end-tonight_23-2152027046.jpg",
          imageAlt: "Product Launch video template",
        },
        {
          id: "template-seasonal",
          brand: "Events",
          name: "Seasonal Greetings",
          price: "$7.99",
          rating: 5,
          reviewCount: "600",
          imageSrc: "http://img.b2bpic.net/free-photo/tablet-silver-wreath-table_23-2147955756.jpg",
          imageAlt: "Seasonal Greetings video template",
        },
      ]}
      title="Explore Our AI Templates Marketplace"
      description="Unlock endless creativity with a vast library of AI-generated video templates. Customize, sell, and discover the next viral trend."
    />
  </div>

  <div id="features" data-section="features">
      <MetricCardOne
      animationType="depth-3d"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "text-to-video",
          value: "Text-to-Video",
          title: "Generate videos from simple prompts.",
          description: "Transform text, scripts, or ideas into compelling video content instantly.",
          icon: MessageSquare,
        },
        {
          id: "ai-avatars",
          value: "AI Avatars",
          title: "Choose from diverse AI presenters.",
          description: "Select from a library of realistic or stylized AI avatars to host your videos.",
          icon: User,
        },
        {
          id: "ai-script-writer",
          value: "AI Script Writer",
          title: "Auto-generate engaging scripts.",
          description: "Let AI craft persuasive and creative scripts tailored to your video's purpose.",
          icon: Feather,
        },
        {
          id: "background-remover",
          value: "AI Background Remover",
          title: "Seamlessly change video backgrounds.",
          description: "Instantly remove or replace backgrounds for a polished, professional look.",
          icon: Edit,
        },
        {
          id: "ai-translation",
          value: "AI Translation & Dubbing",
          title: "Reach a global audience easily.",
          description: "Translate and dub your videos into multiple languages with AI accuracy.",
          icon: Globe,
        },
        {
          id: "ai-music",
          value: "AI Music Generation",
          title: "Create unique soundtracks.",
          description: "Generate original, royalty-free music that perfectly matches your video's mood.",
          icon: Music,
        },
      ]}
      title="Powerful AI Features to Unleash Your Creativity"
      description="From text to stunning visuals, our advanced AI tools automate every step of video production, making professional content accessible to everyone."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardNine
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      plans={[
        {
          id: "starter",
          title: "Starter",
          price: "$29",
          period: "/month",
          features: [
            "50 Monthly Credits",
            "720p Export",
            "Standard AI Voices",
            "Basic Support",
          ],
          button: {
            text: "Start Free Trial",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-vector/abstract-modern-technology-with-sphere-glowing-particles_1048-12742.jpg",
          imageAlt: "abstract network globe glowing",
        },
        {
          id: "creator",
          title: "Creator",
          price: "$59",
          period: "/month",
          features: [
            "200 Monthly Credits",
            "1080p Export",
            "Premium AI Voices",
            "Priority Support",
            "Community Access",
          ],
          button: {
            text: "Choose Creator",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/view-robotic-vacuum-cleaner-flat-surface_23-2151736796.jpg?_wi=2",
          imageAlt: "abstract network globe glowing",
        },
        {
          id: "pro",
          title: "Pro",
          price: "$129",
          period: "/month",
          features: [
            "1000 Monthly Credits",
            "4K Export",
            "Team Collaboration (5 seats)",
            "Priority Rendering",
            "Brand Customization",
          ],
          button: {
            text: "Go Pro",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/young-content-creator-using-cellphone-film-room-tour-subscribers_482257-118706.jpg?_wi=2",
          imageAlt: "abstract network globe glowing",
        },
        {
          id: "enterprise",
          title: "Enterprise",
          price: "Custom",
          period: "",
          features: [
            "Unlimited Workspaces",
            "Dedicated Account Manager",
            "Custom API Access",
            "White-Label Options",
            "Advanced Security",
          ],
          button: {
            text: "Contact Sales",
            href: "#",
          },
          imageSrc: "http://img.b2bpic.net/free-photo/girl-virtual-reality-glasses-created-with-help-generative-ai-technology_185193-161835.jpg?_wi=2",
          imageAlt: "abstract network globe glowing",
        },
      ]}
      title="Flexible Plans for Every Creator"
      description="Choose the perfect subscription to match your creative needs and scale your video production with ViralAI Studio."
    />
  </div>

  <div id="trust-security" data-section="trust-security">
      <FaqSplitMedia
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "secure-payments",
          title: "Are my payments secure?",
          content: "Yes, all transactions on ViralAI Studio are processed through encrypted, industry-standard payment gateways to ensure maximum security for your financial information.",
        },
        {
          id: "data-protection",
          title: "How is my data protected?",
          content: "We implement robust data protection measures, including GDPR compliance, advanced encryption, and strict access controls, to safeguard your projects and personal data.",
        },
        {
          id: "copyright",
          title: "What about content copyright?",
          content: "ViralAI Studio includes integrated copyright detection and content moderation tools to help ensure the originality and compliance of your AI-generated videos.",
        },
        {
          id: "user-verification",
          title: "Is there user verification?",
          content: "We employ user verification processes to maintain a safe and trustworthy community, preventing misuse and promoting responsible content creation.",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/cybersecurity-concept-secure-data-transfer_23-2152001135.jpg"
      imageAlt="Digital security shield"
      mediaAnimation="slide-up"
      mediaPosition="left"
      title="Trust & Security: Your Data is Safe With Us"
      description="We prioritize the security of your creations and personal information. Our platform is built with industry-leading safeguards."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Product",
          items: [
            {
              label: "Dashboard",
              href: "#dashboard",
            },
            {
              label: "Features",
              href: "#features",
            },
            {
              label: "Templates",
              href: "#templates",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          title: "Company",
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Careers",
              href: "#",
            },
            {
              label: "Blog",
              href: "#",
            },
            {
              label: "Contact",
              href: "#",
            },
          ],
        },
        {
          title: "Resources",
          items: [
            {
              label: "Community",
              href: "#community",
            },
            {
              label: "Support",
              href: "#",
            },
            {
              label: "API Docs",
              href: "#",
            },
            {
              label: "Help Center",
              href: "#",
            },
          ],
        },
        {
          title: "Legal",
          items: [
            {
              label: "Privacy Policy",
              href: "#",
            },
            {
              label: "Terms of Service",
              href: "#",
            },
            {
              label: "Cookie Policy",
              href: "#",
            },
            {
              label: "GDPR Compliance",
              href: "#trust-security",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 ViralAI Studio. All rights reserved."
      bottomRightText="Built with passion, powered by AI."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
