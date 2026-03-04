"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from "@/components/navbar/NavbarStyleApple/NavbarStyleApple";
import HeroLogoBillboardSplit from "@/components/sections/hero/HeroLogoBillboardSplit";
import FeatureBento from "@/components/sections/feature/FeatureBento";
import PricingCardTwo from "@/components/sections/pricing/PricingCardTwo";
import TextAbout from "@/components/sections/about/TextAbout";
import FaqSplitText from "@/components/sections/faq/FaqSplitText";
import ContactCTA from "@/components/sections/contact/ContactCTA";
import FooterLogoEmphasis from "@/components/sections/footer/FooterLogoEmphasis";
import {
  AlertCircle,
  Smartphone,
  Zap,
  MessageSquare,
  TrendingDown,
  Shield,
  TrendingUp,
  Trophy,
  DollarSign,
  Package,
  Target,
  Phone,
  MapPin,
  Users
} from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="entrance-slide"
      borderRadius="pill"
      contentWidth="compact"
      sizing="large"
      background="circleGradient"
      cardStyle="gradient-bordered"
      primaryButtonStyle="radial-glow"
      secondaryButtonStyle="glass"
      headingFontWeight="light"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple
          brandName="TrueNorth Web"
          navItems={[
            { name: "Problem", id: "problem" },
            { name: "Solution", id: "solution" },
            { name: "Pricing", id: "pricing" },
            { name: "FAQ", id: "faq" },
            { name: "Contact", id: "contact" }
          ]}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroLogoBillboardSplit
          logoText="TRUENORTH"
          description="Professional Websites That Turn Visitors Into Customers. We build high-converting websites that help businesses grow, attract more leads, and stand out from the competition."
          buttons={[
            { text: "Book Your Free Strategy Call", href: "#contact" },
            { text: "Call: 403-505-5714", href: "tel:403-505-5714" }
          ]}
          layoutOrder="default"
          background={{ variant: "radial-gradient" }}
          mediaAnimation="slide-up"
          buttonAnimation="slide-up"
          frameStyle="card"
          ariaLabel="TrueNorth Web Hero Section"
        />
      </div>

      <div id="problem" data-section="problem">
        <FeatureBento
          title="The Problem"
          description="Most businesses are losing customers every day. Your website is your first impression. If it doesn't build trust instantly — customers leave and go to your competitors."
          tag="Why You're Losing Leads"
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              title: "Outdated Design",              description: "Your website looks like it's from 2010",              bentoComponent: "reveal-icon",              icon: AlertCircle
            },
            {
              title: "Mobile Issues",              description: "Doesn't work properly on mobile devices",              bentoComponent: "reveal-icon",              icon: Smartphone
            },
            {
              title: "Slow Loading",              description: "It loads too slowly and frustrates visitors",              bentoComponent: "reveal-icon",              icon: Zap
            },
            {
              title: "Poor Messaging",              description: "Doesn't clearly explain what you offer",              bentoComponent: "reveal-icon",              icon: MessageSquare
            },
            {
              title: "No Conversions",              description: "Doesn't convert visitors into leads",              bentoComponent: "reveal-icon",              icon: TrendingDown
            }
          ]}
        />
      </div>

      <div id="solution" data-section="solution">
        <FeatureBento
          title="The Solution"
          description="We Build Websites That Work For Your Business 24/7. TrueNorth Web creates digital storefronts built to grow your business while you sleep."
          tag="What We Deliver"
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              title: "Build Instant Credibility",              description: "A polished site that makes your brand look established and trustworthy from the first click.",              bentoComponent: "reveal-icon",              icon: Shield
            },
            {
              title: "Capture Leads Automatically",              description: "Smart contact forms and CTAs designed to turn browsers into real inquiries.",              bentoComponent: "reveal-icon",              icon: Zap
            },
            {
              title: "Turn Visitors Into Customers",              description: "Every page is crafted to guide your visitor toward taking action.",              bentoComponent: "reveal-icon",              icon: TrendingUp
            },
            {
              title: "Look Established & Professional",              description: "Stand out from competitors with a site that reflects the quality of your work.",              bentoComponent: "reveal-icon",              icon: Trophy
            }
          ]}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardTwo
          title="What's Included"
          description="$999 Professional Website Package — Everything you need to get online and start growing."
          tag="Transparent Pricing"
          tagIcon={DollarSign}
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          plans={[
            {
              id: "1",              badge: "Professional Package",              badgeIcon: Package,
              price: "$999",              subtitle: "One-time investment. No hidden fees.",              buttons: [
                { text: "Get Started", href: "#contact" },
                { text: "Call: 403-505-5714", href: "tel:403-505-5714" }
              ],
              features: [
                "Custom Professional Design",                "Mobile & Tablet Optimization",                "Lead Capture & Contact Forms",                "SEO-Ready Structure",                "Fast Loading Speed Optimization",                "Up to 5 Core Pages",                "30 Days of Post-Launch Support"
              ]
            }
          ]}
        />
      </div>

      <div id="why-us" data-section="why-us">
        <FeatureBento
          title="Why Choose TrueNorth Web?"
          description="We focus on helping local and growing businesses gain real traction online — not just a pretty page that sits there."
          tag="Why Businesses Choose Us"
          tagAnimation="slide-up"
          textboxLayout="default"
          animationType="slide-up"
          useInvertedBackground={false}
          features={[
            {
              title: "Clear, Simple Pricing",              description: "Know exactly what you're paying — no surprises ever.",              bentoComponent: "reveal-icon",              icon: DollarSign
            },
            {
              title: "Fast Turnaround",              description: "Most sites are live in 1–3 weeks so you can start getting leads fast.",              bentoComponent: "reveal-icon",              icon: Zap
            },
            {
              title: "Business-Focused Design",              description: "We don't just make things look pretty — we design for results.",              bentoComponent: "reveal-icon",              icon: Target
            },
            {
              title: "Direct Communication",              description: "No big agency runaround. You talk directly with us.",              bentoComponent: "reveal-icon",              icon: Phone
            },
            {
              title: "Built for Results",              description: "Every decision is made to help you get more leads and grow.",              bentoComponent: "reveal-icon",              icon: TrendingUp
            },
            {
              title: "Local & Growing Focus",              description: "We specialize in helping businesses like yours gain traction.",              bentoComponent: "reveal-icon",              icon: MapPin
            }
          ]}
        />
      </div>

      <div id="who-we-work-with" data-section="who-we-work-with">
        <TextAbout
          tag="Built for Businesses Like Yours"
          tagIcon={Users}
          tagAnimation="slide-up"
          title="If you want more leads and a stronger online presence, we can help. We work with contractors, service businesses, small companies, local professionals, and startups."
          useInvertedBackground={false}
          buttons={[
            { text: "Book Your Free Strategy Call", href: "#contact" }
          ]}
        />
      </div>

      <div id="faq" data-section="faq">
        <FaqSplitText
          sideTitle="Frequently Asked Questions"
          sideDescription="Everything you need to know about our website services."
          textPosition="left"
          useInvertedBackground={false}
          faqs={[
            {
              id: "1",              title: "How long does it take?",              content: "Most websites are completed within 1–3 weeks. We understand the importance of getting your site live quickly so you can start generating leads."
            },
            {
              id: "2",              title: "Do I need to provide content?",              content: "We guide you through exactly what's needed and can help structure your messaging. You don't have to figure it all out alone."
            },
            {
              id: "3",              title: "Is $999 the full cost?",              content: "Yes. Transparent pricing. No surprises. What you see is what you pay — no hidden fees, no unexpected charges."
            },
            {
              id: "4",              title: "Will my site work on mobile?",              content: "Absolutely. Every site is fully mobile optimized. Your customers access your business from their phones, and we make sure it looks perfect."
            },
            {
              id: "5",              title: "What happens after launch?",              content: "We provide 30 days of post-launch support to ensure everything runs smoothly. After that, your site is yours to manage or we can discuss ongoing support options."
            }
          ]}
          faqsAnimation="slide-up"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactCTA
          tag="Stop Losing Clients"
          tagIcon={AlertCircle}
          tagAnimation="slide-up"
          title="Stop Losing Customers to Competitors With Better Websites"
          description="Your business deserves a website that looks professional and drives real results. Let's build something that makes your business the obvious choice."
          buttons={[
            { text: "Book Your Free Strategy Call", href: "#" },
            { text: "Call: 403-505-5714", href: "tel:403-505-5714" }
          ]}
          background={{ variant: "plain" }}
          useInvertedBackground={false}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterLogoEmphasis
          logoText="TrueNorth Web"
          columns={[
            {
              items: [
                { label: "Home", href: "#" },
                { label: "About", href: "#why-us" },
                { label: "Pricing", href: "#pricing" }
              ]
            },
            {
              items: [
                { label: "Services", href: "#solution" },
                { label: "FAQ", href: "#faq" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              items: [
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
                { label: "Call: 403-505-5714", href: "tel:403-505-5714" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
