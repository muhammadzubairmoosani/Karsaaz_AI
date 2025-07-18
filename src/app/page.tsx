"use client";
import Hero from "@/components/Hero";
import AboutUs from "@/components/AboutUs";
import Features from "@/components/Features";
import ServicesCarousel from "@/components/ServicesCarousel";
import BusinessStream from "@/components/BusinessStream";
import HelpingBusinesses from "@/components/HelpingBusinesses";
import FAQSection from "@/components/FAQSection";
import ContactSection from "@/components/ContactSection";
import DownloadAppSection from "@/components/DownloadAppSection";
import FooterSection from "@/components/FooterSection";
import PricingSection from "@/components/PricingSection";

export default function Home() {
  const featuresCards = [
    {
      icon: "/7.png",
      alt: "Hammer Icon",
      title: "Competitor Intelligence",
      description:
        "This attribute offers insights into competitors' strategy, strengths, and weaknesses. Examine their positioning in the market, pricing strategy, customer attitudes, and product offerings. Through data-driven insights, companies can tweak their strategies so as to remain competitive in the challenging market.",
    },
    {
      icon: "/8.png",
      alt: "Hammer Icon",
      title: "Digital Safety Scanner (Cybersecurity Tools)",
      description:
        "In today’s digital world, one wrong click can expose your data or finances. Karsaaz AI provides AI-powered tools to assess digital safety before clicking. Scan websites, domains, emails, IPs, and QR codes. Get AI-estimated trust scores and scam alerts.",
    },
    {
      icon: "/9.png",
      alt: "Hammer Icon",
      title: "⁠Business Idea Validation (Trade & Market Insight)",
      description:
        "Don’t invest based on guesswork. Karsaaz AI offers AI-supported insights on market trends, demand analysis, import/export flows, and global logistics. Discover what’s trending, who’s importing your product, and more.",
    },
    {
      icon: "/10.png",
      alt: "Hammer Icon",
      title: "Find Buyers & Sellers (Trade Assistant)",
      description:
        "Looking to export or find suppliers? With Karsaaz AI, access buyer/seller leads based on public trade databases. Filter by product, region, and demand index. Connect with verified leads from trusted sources.",
    },
    {
      icon: "/11.png",
      alt: "Hammer Icon",
      title: "Health AI – Health & Wellness Assistant",
      description:
        "Describe your symptoms and let Shifa AI provide personalized wellness guidance. Receive mental health support, symptom tips, and smart nutrition advice.",
    },
    {
      icon: "/12.png",
      alt: "Hammer Icon",
      title: "Global Trade Intelligence (Import/Export Flows)",
      description:
        "Explore real-time data on top importing/exporting nations, demand trends, and product-specific flows. Get country-level insights to support your export strategy.",
    },
  ];

  // Statistics data object
  const statisticsData = [
    {
      id: 1,
      icon: "/users.svg",
      iconAlt: "Users Icon",
      // iconClass: "w-12 h-12",
      iconClass: "w-full",
      containerClass: "w-16 h-16",
      value: "150,000+",
      label: "Active Users",
    },
    {
      id: 2,
      icon: "/ai.svg",
      iconAlt: "Hands Icon",
      // iconClass: "w-14 h-14",
      iconClass: "w-full",
      containerClass: "w-14 h-14",
      value: "500,000+",
      label: "AI-Generated Reports",
    },
    {
      id: 3,
      icon: "/click.svg",
      iconAlt: "Click Icon",
      iconClass: "w-14 h-14",
      containerClass: "w-14 h-14",
      value: "3,000,000+",
      label: "Verified Trade Records",
    },
    {
      id: 4,
      icon: "/visa.svg",
      iconAlt: "Visa Icon",
      iconClass: "w-12 h-12",
      containerClass: "w-12 h-12",
      value: "1,200,000+",
      label: "Security Checks",
    },
  ];

  const faqItems = [
    {
      question: "Morbi fringilla metus ac lacus dapibus.",
      answer:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
      isOpen: false,
    },
    {
      question: "What we like to do & what we don't like to do",
      answer:
        "Sed nec pharetra felis, in ultrices neque. Phasellus varius semper tellus, ac imperdiet erat commodo id. Aenean lobortis justo et velit ornare malesuada. Nam lacus orci, elementum eu odio ac, molestie venenatis turpis. Mauris ex ipsum, dictum gravida pretium sed, molestie nec ante. Sed ac ullamcorper nisl.",
      isOpen: false,
    },
    {
      question:
        "Fusce fermentum tempus sapien a sagittis tellus mattis id. Cras et enim ex.",
      answer:
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      isOpen: false,
    },
    {
      question: "Nunc aliquam tempus iaculis. Ut eu imperdiet velit.",
      answer:
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
      isOpen: false,
    },
    {
      question:
        "Nam sit amet neque auctor, dignissim augue eu, condimentum justo.",
      answer:
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt.",
      isOpen: false,
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <Hero />

      {/* About Us Section */}
      <AboutUs />

      {/* Features Section */}
      <Features featuresCards={featuresCards} />

      {/* Services Carousel Section */}
      <ServicesCarousel />

      {/* Business Stream Section */}
      <BusinessStream />

      {/* Helping Businesses Section */}
      <HelpingBusinesses statisticsData={statisticsData} />

      {/* Pricing Section */}
      <PricingSection />

      {/* FAQ Section */}
      <FAQSection faqs={faqItems} />

      {/* Contact Section */}
      <ContactSection />

      {/* Download App Section */}
      <DownloadAppSection />

      {/* Footer Section */}
      <FooterSection />
    </>
  );
}
