import { useNavigate, useLocation } from "react-router-dom";
import logoConcrete from "@/assets/logos/logo-concrete.webp";

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const scrollTo = (id: string) => {
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="relative" style={{ background: "var(--v2-deep)", borderTop: "1px solid var(--v2-rule)" }}>
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <img src={logoConcrete} width={1920} height={819} loading="lazy" alt="Lïef" className="h-6 w-auto mb-4" />
            <p className="v2-headline text-sm mb-2" style={{ color: "var(--v2-white)" }}>
              BUDGETS, BIDDING AND OWNER'S REPRESENTATION
            </p>
            <p style={{ fontSize: "1.25rem", color: "var(--v2-neon)" }}>Built. Different.</p>
            <p className="mt-2" style={{ fontSize: "1.25rem", color: "var(--v2-dim)" }}>Phoenix, Arizona</p>
            <p className="mt-4">
              <a href="https://kanopibuild.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1rem", textTransform: "uppercase", letterSpacing: "0.14em", color: "var(--v2-neon)", textDecoration: "none", borderBottom: "1px solid var(--v2-neon)", paddingBottom: "2px" }} className="hover:brightness-110 transition-all duration-300">
                Powered by Kanopi &#8599;
              </a>
            </p>
          </div>

          {/* Services */}
          <div>
            <h2 className="mb-4" style={{ fontSize: "1.25rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--v2-neon)" }}>Services</h2>
            <ul className="space-y-3">
              <li><span style={{ fontSize: "1.25rem", color: "var(--v2-dim)" }}>Budgets From Your Plans</span></li>
              <li><span style={{ fontSize: "1.25rem", color: "var(--v2-dim)" }}>Bidding and Placement</span></li>
              <li><span style={{ fontSize: "1.25rem", color: "var(--v2-dim)" }}>Owner's Representation</span></li>
              <li><span style={{ fontSize: "1.25rem", color: "var(--v2-dim)" }}>Fire Rebuilds</span></li>
              <li>
                <a
                  href="/sabs"
                  onClick={(e) => { e.preventDefault(); navigate("/sabs"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  SABS&#8482; Technology
                </a>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div>
            <h2 className="mb-4" style={{ fontSize: "1.25rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--v2-neon)" }}>Explore</h2>
            <ul className="space-y-3">
              <li>
                <a
                  href="/"
                  onClick={(e) => { e.preventDefault(); navigate("/"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/national"
                  onClick={(e) => { e.preventDefault(); navigate("/national"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  National
                </a>
              </li>
              <li>
                <a
                  href="/ai"
                  onClick={(e) => { e.preventDefault(); navigate("/ai"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  AI
                </a>
              </li>
              <li>
                <a
                  href="/projects"
                  onClick={(e) => { e.preventDefault(); navigate("/projects"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="/sabs"
                  onClick={(e) => { e.preventDefault(); navigate("/sabs"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  L&iuml;ef x SABS
                </a>
              </li>
              <li>
                <a
                  href="/team"
                  onClick={(e) => { e.preventDefault(); navigate("/team"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  Team
                </a>
              </li>
              <li>
                <a
                  href="/testimonials"
                  onClick={(e) => { e.preventDefault(); navigate("/testimonials"); window.scrollTo({ top: 0 }); }}
                  style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none", display: "inline-block", cursor: "pointer", padding: 0 }}
                  className="hover:text-[#C2B8A7] transition-colors duration-300"
                >
                  Testimonials
                </a>
              </li>
              <li>
                <a href="https://anewlief.com" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none" }} className="hover:text-[#C2B8A7] transition-colors duration-300">
                  L&iuml;ef Development
                </a>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h2 className="mb-4" style={{ fontSize: "1.25rem", textTransform: "uppercase", letterSpacing: "0.16em", color: "var(--v2-neon)" }}>Connect</h2>
            <ul className="space-y-3">
              <li>
                <a href="tel:6024926479" style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none" }} className="hover:text-[#C2B8A7] transition-colors duration-300">
                  (602) 492-6479
                </a>
              </li>
              <li>
                <a href="mailto:hello@commonground.ventures" style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none" }} className="hover:text-[#C2B8A7] transition-colors duration-300">
                  hello@commonground.ventures
                </a>
              </li>
              <li>
                <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer" style={{ fontSize: "1.25rem", color: "var(--v2-dim)", textDecoration: "none" }} className="hover:text-[#C2B8A7] transition-colors duration-300">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Partner disclosure (was its own band on three pages; now once, sitewide) */}
        <p className="mb-6 max-w-[900px]" style={{ fontSize: "0.95rem", color: "var(--v2-dim)", lineHeight: 1.6, opacity: 0.8 }}>
          Jon Armstrong of Armstrong Construction Group (ACG) is a managing partner of L&iuml;ef Development. Work is carried out by ACG and/or its trades and network.
        </p>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4" style={{ borderTop: "1px solid var(--v2-rule)" }}>
          <div>
            <p style={{ fontSize: "1.25rem", color: "var(--v2-dim)" }}>&copy; 2026 L&iuml;ef Builders. All rights reserved.</p>
          </div>
          <p style={{ fontSize: "1.25rem", color: "var(--v2-dim)", opacity: 0.5 }}>
            Created by{" "}
            <a href="https://www.commonground.ventures/" target="_blank" rel="nofollow noopener noreferrer" style={{ color: "inherit", textDecoration: "none" }} className="hover-cg transition-colors duration-300">
              Common Ground
            </a>
            {" · "}
            <a href="/wiki" style={{ color: "inherit", textDecoration: "none" }} className="hover-cg transition-colors duration-300">
              About this build
            </a>
            {" · "}
            <a href="/privacy" style={{ color: "inherit", textDecoration: "none" }} className="hover-cg transition-colors duration-300">
              Privacy
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
