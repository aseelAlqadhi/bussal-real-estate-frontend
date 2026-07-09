import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate } from "react-router-dom";
import { LanguageToggle } from "./LanguageToggle";

const links = [
  { id: "hero", labelKey: "navbar.Home" },
  { id: "types", labelKey: "navbar.Properties" },
  { id: "gallery", labelKey: "navbar.Gallery" },
  { id: "contact", labelKey: "navbar.Contact" },
];

export function Navbar() {
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  // Plain `href="#id"` only works while already sitting on the home page —
  // it never changes the route, so from /types/villas it does nothing.
  // This navigates to "/" first (if needed), then scrolls to the section
  // once the home page has actually rendered.
  const goToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();

    if (location.pathname === "/") {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    navigate("/");
    // Wait a tick for the home page to mount before scrolling to the section.
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 150);
  };

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="w-full px-6 md:px-8 lg:px-10 py-4">
        <div className="flex items-center justify-between rounded-full bg-white/80 backdrop-blur-md shadow-lg px-6 py-3">
          <h1 className="text-lg font-semibold">
            {t("appName")}
          </h1>

          <div className="hidden md:flex gap-8 text-sm">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={goToSection(link.id)}
                className="hover:text-bussal-teal"
              >
                {t(link.labelKey)}
              </a>
            ))}
          </div>

          <LanguageToggle />
        </div>
      </div>
    </motion.nav>
  );
}
