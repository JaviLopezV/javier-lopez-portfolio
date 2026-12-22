"use client";

import { ArrowOutward, ArrowUpward, MailOutline } from "@mui/icons-material";
import { Container } from "@jlopvil/mui-kit";
import { useTranslations } from "next-intl";
import { Link } from "../../i18n/navigation";
import "./site-footer.css";

import { email } from "../portfolio";

export default function SiteFooter() {
  const t = useTranslations("Home");

  return (
    <footer className="portfolio-footer">
      <Container maxWidth={false} sx={{ px: { xs: 2.5, md: 5, lg: 8 } }}>
        <div className="footer-main">
          <div className="footer-intro">
            <h2>{t("footerTitle")}</h2>
            <p>{t("footerIntro")}</p>
          </div>
          <a className="footer-contact" href={`mailto:${email}`}>
            <MailOutline aria-hidden="true" />
            <span>
              <strong>{t("footerContact")}</strong>
              <small>{email}</small>
            </span>
            <ArrowOutward aria-hidden="true" />
          </a>
        </div>

        <div className="footer-bottom">
          <div className="footer-identity">
            <Link href="/" className="footer-mark" aria-label="Javier López Villanueva">
              JL.
            </Link>
            <div>
              <p>{t("footerCopyright")}</p>
              <p>{t("location")}</p>
            </div>
          </div>
          <nav className="footer-links" aria-label={t("footerNavigation")}>
            <Link href="/legal/legal">{t("legalNotice")}</Link>
            <Link href="/legal/privacy">{t("privacyPolicy")}</Link>
            <Link href="/legal/cookies">{t("cookiePolicy")}</Link>
          </nav>
          <a className="footer-top" href="#">
            <ArrowUpward aria-hidden="true" />
            <span>{t("footerBackToTop")}</span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
