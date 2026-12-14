import { Outlet } from "react-router-dom";
import NavbarPixelBar from "@/components/navbars/NavbarPixelBar";
import FooterIndexColumns from "@/components/sections/footer/FooterIndexColumns";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarPixelBar
          brand="Tech Engg Services"
          navItems={[
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Projects",
              href: "#gallery"
            },
            {
              name: "Testimonials",
              href: "#testimonial"
            },
            {
              name: "Contact",
              href: "#contact"
            }
          ]}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterIndexColumns
          brand="Tech Engg Services"
          columns={[
            {
              title: "Navigation",
              links: [
                {
                  text: "Home",
                  href: "#hero"
                },
                {
                  text: "About Us",
                  href: "#about"
                },
                {
                  text: "Engineering Services",
                  href: "#services"
                },
                {
                  text: "Project Gallery",
                  href: "#gallery"
                },
                {
                  text: "Client Reviews",
                  href: "#testimonial"
                },
                {
                  text: "Contact",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Solutions",
              links: [
                {
                  text: "Commercial Builds",
                  href: "#services"
                },
                {
                  text: "Residential Construction",
                  href: "#services"
                },
                {
                  text: "Structural Engineering",
                  href: "#services"
                },
                {
                  text: "Request Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Contact",
              links: [
                {
                  text: "Call: +923459070806",
                  href: "tel:+923459070806"
                },
                {
                  text: "Request Quote",
                  href: "#contact"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                }
              ]
            }
          ]}
          infoLabel="Overview"
          statement="Tech Engg Services provides premium construction and structural engineering solutions. Reach our office directly at +923459070806 or request a quotation online."
          copyright="© 2026 Tech Engg Services. All rights reserved."
        />
      </footer>
    </div>
  );
}
