import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Building2, Mail, Phone, MapPin } from "lucide-react";

const socialLinks = [
  { label: "Instagram", abbr: "IG", href: "#" },
  { label: "Twitter / X", abbr: "X", href: "#" },
  { label: "Facebook", abbr: "FB", href: "#" },
];

const companyLinks = [
  { key: "home", href: "/" },
  { key: "propertiesLink", href: "/#gallery" },
  { key: "gallery", href: "/#gallery" },
  { key: "contactLink", href: "/#contact" },
];

const propertyLinks = [
  { key: "villas", href: "/villas" },
  { key: "apartments", href: "#" },
  { key: "penthouses", href: "#" },
  { key: "waterfront", href: "/waterfront" },
];

export function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="rounded-[var(--radius-panel)] bg-bussal-white px-6 py-10 md:px-10 md:py-14">
      <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">

        {/* Brand */}
        <div>
          <div className="flex items-center gap-2">
            <Building2
              size={22}
              className="text-bussal-ink"
            />

            <span className="text-xl font-semibold text-bussal-ink">
              {t("appName")}
            </span>
          </div>

          <p className="mt-4 max-w-xs text-sm leading-relaxed text-bussal-ink/60">
            {t("footer.description")}
          </p>

          <div className="mt-6 flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="
                  flex h-10 w-10 items-center justify-center
                  rounded-full
                  border border-bussal-ink/10
                  bg-bussal-sand
                  text-xs font-semibold
                  text-bussal-ink
                  transition
                  hover:bg-bussal-ink
                  hover:text-white
                "
              >
                {social.abbr}
              </a>
            ))}
          </div>
        </div>

        {/* Company */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bussal-ink/40">
            {t("footer.company")}
          </p>

          <ul className="mt-5 flex flex-col gap-3">
            {companyLinks.map((link) => (
              <li key={link.key}>
                <Link
                  to={link.href}
                  className="
                    text-sm
                    text-bussal-ink/70
                    transition
                    hover:text-bussal-ink
                  "
                >
                  {t(`footer.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Property Types */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bussal-ink/40">
            {t("footer.properties")}
          </p>

          <ul className="mt-5 flex flex-col gap-3">
            {propertyLinks.map((link) => (
              <li key={link.key}>
                <Link
                  to={link.href}
                  className="
                    text-sm
                    text-bussal-ink/70
                    transition
                    hover:text-bussal-ink
                  "
                >
                  {t(`footer.${link.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bussal-ink/40">
            {t("footer.contact")}
          </p>

          <ul className="mt-5 flex flex-col gap-4 text-sm text-bussal-ink/70">

            <li className="flex items-start gap-3">
              <MapPin
                size={17}
                className="mt-0.5 shrink-0 text-bussal-ink/40"
              />
              {t("footer.address")}
            </li>

            <li className="flex items-center gap-3">
              <Phone
                size={17}
                className="shrink-0 text-bussal-ink/40"
              />
              +966 11 234 5678
            </li>

            <li className="flex items-center gap-3">
              <Mail
                size={17}
                className="shrink-0 text-bussal-ink/40"
              />
              hello@bussal.com
            </li>

          </ul>
        </div>

      </div>

      {/* Bottom */}
      <div className="mt-10 flex flex-col gap-4 border-t border-bussal-ink/10 pt-6 md:flex-row md:items-center md:justify-between">

        <p className="text-xs text-bussal-ink/50">
          {t("footer.rights")}
        </p>

        <div className="flex gap-6 text-xs">

          <a
            href="#"
            className="text-bussal-ink/50 transition hover:text-bussal-ink"
          >
            {t("footer.privacy")}
          </a>

          <a
            href="#"
            className="text-bussal-ink/50 transition hover:text-bussal-ink"
          >
            {t("footer.terms")}
          </a>

        </div>
      </div>
    </footer>
  );
}