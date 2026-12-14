import HeroGlyphField from "@/components/sections/hero/HeroGlyphField";
import AboutStatementBoxes from "@/components/sections/about/AboutStatementBoxes";
import ServicesPixelBoxes from "@/components/sections/features/ServicesPixelBoxes";
import CtaGlyphResolve from "@/components/sections/statement/CtaGlyphResolve";
import LiquidGlassGallery from "@/components/sections/gallery/LiquidGlassGallery";
import TestimonialPixelCarousel from "@/components/sections/testimonial/TestimonialPixelCarousel";
import FaqPixelToggleRows from "@/components/sections/faq/FaqPixelToggleRows";
import ContactFormPhoto from "@/components/sections/contact/ContactFormPhoto";
import GlyphFieldStage from "@/components/kit/GlyphFieldStage";
import LoaderGlyphColumns from "@/components/loaders/LoaderGlyphColumns";

export default function HomePage() {
  return (
    <>
      <GlyphFieldStage
        introDelay={1.4}
        variant="architecture"
      />

      <LoaderGlyphColumns
        brand="Tech Engg Services"
        introDelay={1.4}
      />

      <div id="hero" data-webild-section="HeroGlyphField" data-webild-section-id="HeroGlyphField-1" data-section="hero">
        <HeroGlyphField
          title="Build With Precision"
          description="Tech Engg Services delivers premium construction and structural engineering solutions for commercial and residential builds."
          primaryButton={{
            text: "Get in Touch",
            href: "#contact"
          }}
          secondaryButton={{
            text: "Call +923459070806",
            href: "tel:+923459070806"
          }}
          introDelay={1.4}
        />
      </div>

      <div id="about" data-webild-section="AboutStatementBoxes" data-webild-section-id="AboutStatementBoxes-1" data-section="about">
        <AboutStatementBoxes
          number="01"
          label="SEC-01"
          title="About Us"
          tag="Expertise"
          description="Tech Engg Services delivers high-grade structural engineering and reliable construction solutions for both commercial and residential projects across the region."
          body="Our team of licensed engineers and construction specialists works closely with clients from initial concept through final delivery. We prioritize structural integrity, site safety, and timely project completion on every build."
          items={[
            {
              title: "Projects Done",
              value: "250+",
              description: "Completed residential and commercial builds."
            },
            {
              title: "Active Clients",
              value: "150+",
              description: "Trusted partners across the region."
            },
            {
              title: "Years Active",
              value: "20+",
              description: "Delivering engineering excellence since 2006."
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="ServicesPixelBoxes" data-webild-section-id="ServicesPixelBoxes-1" data-section="services" data-scene>
        <ServicesPixelBoxes
          number="02"
          label="SERVICES"
          title="Engineering Services"
          imageSrc="https://img.b2bpic.net/free-photo/low-angle-shot-big-blue-metal-bridge-sunny-day_181624-2755.jpg?_wi=2"
          imageAlt="Low angle shot of a big blue metal bridge on a sunny day"
          items={[
            {
              title: "Civil Infrastructure",
              description: "High-grade civil infrastructure engineering for bridges, highways, and public works.",
              tag: "Civil",
              href: "#contact",
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-shot-big-blue-metal-bridge-sunny-day_181624-2755.jpg?_wi=3",
              imageAlt: "Civil Infrastructure Engineering"
            },
            {
              title: "Urban Master Planning",
              description: "Sustainable urban design and land development planning for high-density modern spaces.",
              tag: "Planning",
              href: "#contact",
              imageSrc: "https://img.b2bpic.net/free-photo/hotel_1127-4045.jpg",
              imageAlt: "Hotel"
            },
            {
              title: "Commercial Construction",
              description: "Large-scale commercial building projects built to strict safety and engineering codes.",
              tag: "Commercial",
              href: "#contact",
              imageSrc: "https://img.b2bpic.net/free-photo/construction-site-silhouette-sky-city-material_1127-2350.jpg",
              imageAlt: "construction site silhouette sky city material"
            },
            {
              title: "Steel Frame Engineering",
              description: "Precision structural steel frameworks designed for maximum durability and stability.",
              tag: "Structural",
              href: "#contact",
              imageSrc: "https://img.b2bpic.net/free-photo/low-angle-view-modern-ceiling_1359-791.jpg",
              imageAlt: "Low angle view of modern ceiling"
            },
            {
              title: "Eco-Friendly Building",
              description: "Sustainable construction practices reducing energy costs and environmental footprint.",
              tag: "Eco",
              href: "#contact",
              imageSrc: "https://img.b2bpic.net/free-photo/eco-friendly-skyscraper-with-lush-vertical-gardens_23-2151990785.jpg",
              imageAlt: "Eco-friendly skyscraper with lush vertical gardens"
            },
            {
              title: "Foundation Engineering",
              description: "Robust deep foundation designs engineered to support complex structural loads.",
              tag: "Foundation",
              href: "#contact",
              imageSrc: "https://img.b2bpic.net/free-photo/closeup-shot-ongoing-construction-with-tracks-bulldozer-abandoned-land_181624-32699.jpg",
              imageAlt: "Closeup shot of an ongoing construction with tracks and a bulldozer on an abandoned land"
            }
          ]}
        />
      </div>

      <div id="cta" data-webild-section="CtaGlyphResolve" data-webild-section-id="CtaGlyphResolve-1" data-section="cta">
        <CtaGlyphResolve
          title="Quality You Can Trust"
          imageSrc="https://img.b2bpic.net/free-photo/contractor-talking-phone_23-2147710780.jpg"
          imageAlt="Contractor talking on phone"
          primaryButton={{
            text: "Request a Quote",
            href: "#contact"
          }}
          secondaryButton={{
            text: "View Services",
            href: "#services"
          }}
        />
      </div>

      <div id="gallery" data-webild-section="LiquidGlassGallery" data-webild-section-id="LiquidGlassGallery-1" data-section="gallery" data-scene>
        <LiquidGlassGallery
          number="05"
          title="Portfolio"
          code="SEC-05"
          items={[
            {
              title: "Compute for every lab",
              description: "High-performance AI compute infrastructure scaled for research labs and model training.",
              tag: "AI Infrastructure",
              imageSrc: "https://img.b2bpic.net/free-photo/it-expert-uses-mockup-pc-server-hub-establishing-performance-benchmarks_482257-124886.jpg",
              imageAlt: "IT expert uses mockup PC in server hub establishing performance benchmarks"
            },
            {
              title: "Robots that learn on the line",
              description: "Autonomous industrial robotics and adaptive manufacturing systems powered by edge AI.",
              tag: "Robotics",
              imageSrc: "https://img.b2bpic.net/free-photo/mechanic-controls-robotic-arm-futuristic-production-line-generated-by-ai_188544-20028.jpg",
              imageAlt: "Mechanic controls robotic arm on futuristic production line generated by AI"
            },
            {
              title: "Treasury on autopilot",
              description: "Automated treasury management and financial flow operations for high-growth tech teams.",
              tag: "Fintech",
              imageSrc: "https://img.b2bpic.net/free-photo/economical-research_1098-15688.jpg",
              imageAlt: "Economical research"
            },
            {
              title: "Uptime you can read",
              description: "Real-time system observability and infrastructure reliability monitoring platform.",
              tag: "Infrastructure",
              imageSrc: "https://img.b2bpic.net/free-photo/diverse-people-addicted-their-smart-devices-scrolling-through-looking-into-their-screens_23-2151487257.jpg",
              imageAlt: "Diverse people addicted to their smart devices scrolling through and looking into their screens"
            },
            {
              title: "Underwriting in minutes",
              description: "AI-driven automated risk assessment and instant credit decisioning engine for enterprise financing.",
              tag: "Fintech AI",
              imageSrc: "https://img.b2bpic.net/free-photo/empty-modern-office-used-as-financial-insurance-agency-headquarters_482257-106441.jpg",
              imageAlt: "Empty modern office used as financial insurance agency headquarters"
            }
          ]}
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialPixelCarousel" data-webild-section-id="TestimonialPixelCarousel-1" data-section="testimonial">
        <TestimonialPixelCarousel
          number="06"
          title="Client Voices"
          label="REVIEWS"
          items={[
            {
              quote: "Exceptional communication and precision throughout the building process.",
              name: "Luke Fletcher",
              role: "Project Manager",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-man-standing-office-medium-shot_23-2148327019.jpg",
              imageAlt: "Smiley man standing in an office medium shot"
            },
            {
              quote: "Their engineering team consistently meets our complex structural requirements.",
              name: "Abigail Foster",
              role: "Lead Architect",
              imageSrc: "https://img.b2bpic.net/free-photo/portrait-beautiful-female-architect-place-work_329181-4281.jpg",
              imageAlt: "Portrait of beautiful female architect in place of work"
            },
            {
              quote: "Reliable and transparent. They are my go-to firm for all local projects.",
              name: "Caleb Barnes",
              role: "Property Developer",
              imageSrc: "https://img.b2bpic.net/free-photo/thoughtful-mature-person-reading-educational-papers-university-library_482257-127645.jpg",
              imageAlt: "Thoughtful mature person reading educational papers in a university library"
            },
            {
              quote: "Safety was prioritized at every stage. A highly professional construction team.",
              name: "Holly Price",
              role: "Civil Engineer",
              imageSrc: "https://img.b2bpic.net/free-photo/friendly-female-architect-with-helmet_23-2147702530.jpg",
              imageAlt: "Friendly female architect with helmet"
            }
          ]}
        />
      </div>

      <div id="faq" data-webild-section="FaqPixelToggleRows" data-webild-section-id="FaqPixelToggleRows-1" data-section="faq">
        <FaqPixelToggleRows
          index="09"
          tag="SEC-09"
          title="FAQ"
          items={[
            {
              title: "What regions do Tech Engg Services cover?",
              description: "We provide comprehensive structural engineering and construction services across the entire metropolitan area and surrounding regions for commercial and residential builds."
            },
            {
              title: "Do you provide complimentary initial consultations?",
              description: "Yes, we offer free initial project consultations and structural assessments to evaluate your site requirements, budget, and construction timeline."
            },
            {
              title: "How long does a typical construction project take?",
              description: "Project timelines vary based on scope and structural complexity. We establish detailed, realistic schedules after completing our initial site analysis and engineering review."
            },
            {
              title: "Are your engineering and construction teams fully licensed?",
              description: "Yes, Tech Engg Services is fully licensed, bonded, and insured for all structural engineering, general contracting, and site construction operations."
            },
            {
              title: "Can you work with existing architectural drawings?",
              description: "Our engineering specialists regularly review third-party architectural plans to refine structural integrity, ensure local code compliance, and optimize construction costs."
            },
            {
              title: "How do I request a project estimate or site inspection?",
              description: "You can call our engineering office directly at +923459070806 or submit your project details through our online inquiry form to schedule a site review with our team."
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactFormPhoto" data-webild-section-id="ContactFormPhoto-1" data-section="contact">
        <ContactFormPhoto
          index="08"
          tag="QUOTATION & INQUIRIES"
          title="Request a Quotation"
          subtitle="Submit your project details and attach your PDF drawings or blueprints for an accurate engineering cost estimate, or call our team directly at +923459070806."
          directPhone="+923459070806"
          topics={[
            "Commercial Build",
            "Residential Project",
            "Civil Infrastructure",
            "Structural Design"
          ]}
          buttonText="Submit Quotation Request"
          successText="Thank you! Your quotation request and PDF drawings have been submitted. Our engineering team will review your plans and contact you within 24 hours."
          imageSrc="https://img.b2bpic.net/free-photo/view-steel-hammer-with-other-construction-elements-tools_23-2150576378.jpg"
          imageAlt="View of steel hammer with other construction elements and tools"
          sendingText="Submitting Request..."
          errorText="Not sent, please try again"
          labels={{
            firstName: "First name *",
            lastName: "Last name *",
            email: "Email *",
            phone: "Phone number",
            company: "Company / Organization",
            message: "Project specifications & scope *",
            topic: "Project category *",
            pdfDrawing: "Upload PDF Drawings / Blueprints"
          }}
          placeholders={{
            firstName: "First name",
            lastName: "Last name",
            phone: "",
            company: "Company name (optional)",
            message: "Describe your project scope, location, dimensions, timeline, or structural specifications..."
          }}
        />
      </div>
    </>
  );
}
