"use client";

import React from "react";
import Logo from "../svg/logo";
import { FooterRoutes } from "@/lib/constants";
import Link from "next/link";
import LoginSignupModal from "../modals/loginSignupModal";
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "@/lib/redux/hooks";

const SpotifyIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-5 w-5"
    aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4.57 14.53a.7.7 0 0 1-.97.22c-2.66-1.62-6.02-1.98-10-1.05a.7.7 0 0 1-.32-1.36c4.35-1.02 8.06-.61 11.05 1.2.33.2.43.64.24.99zm1.38-2.68a.88.88 0 0 1-1.21.29c-3.04-1.87-7.68-2.41-11.28-1.3a.88.88 0 1 1-.52-1.68c4.1-1.26 9.2-.65 12.72 1.52.42.26.54.8.29 1.17zm.12-2.8c-3.65-2.17-9.67-2.37-13.16-1.26a1.05 1.05 0 1 1-.64-2c4-1.27 10.65-1.03 14.86 1.47a1.05 1.05 0 1 1-1.06 1.79z" />
  </svg>
);

const TikTokIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-5 w-5"
    aria-hidden="true">
    <path d="M16.78 2h-3.1v12.02a2.78 2.78 0 1 1-2.78-2.78c.2 0 .4.02.58.06V8.12c-.2-.02-.39-.03-.58-.03a5.92 5.92 0 1 0 5.92 5.93v-6.1c1.1.8 2.45 1.28 3.89 1.28V6.08A4.53 4.53 0 0 1 16.78 2z" />
  </svg>
);

const Footer = () => {
  const router = useRouter();
  const isAuthenticated = useAppSelector((state) => state.auth.isAuthenticated);

  const socialLinks = [
    { label: "YouTube", href: "#", icon: <Youtube className="h-5 w-5" /> },
    { label: "Spotify", href: "#", icon: <SpotifyIcon /> },
    { label: "Facebook", href: "#", icon: <Facebook className="h-5 w-5" /> },
    { label: "Twitter", href: "#", icon: <Twitter className="h-5 w-5" /> },
    { label: "Instagram", href: "#", icon: <Instagram className="h-5 w-5" /> },
    { label: "TikTok", href: "#", icon: <TikTokIcon /> },
  ];

  return (
    <div className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link href="/">
            <Logo color="black" />
          </Link>
          <p>Trending Music for Creators Free & Copyright-Safe</p>
        </div>
        <div className="footer-actions">
          <div className="footer-links">
            {FooterRoutes.map((route) => (
              <Link href={route.path} key={route.title}>
                {route.title}
              </Link>
            ))}
          </div>
          <div className="footer-links">
            <Link href="#">Creator Toolkit</Link>
            <Link href="#">Contact Us</Link>
            <Link href="#">Submit Music</Link>

            {!isAuthenticated && (
              <>
                <LoginSignupModal
                  buttonText="Login"
                  buttonType="Outline"
                  type="login"
                />
                <LoginSignupModal
                  buttonText="Create Free Account"
                  type="signup"
                />
              </>
            )}
          </div>
        </div>
      </div>

      <div className="footer-socials" aria-label="Social media links">
        {socialLinks.map((social) => (
          <Link
            href={social.href}
            key={social.label}
            aria-label={social.label}
            className="social-link">
            {social.icon}
          </Link>
        ))}
      </div>

      <div className="footer-bottom">
        <p>© 2026 Thematic. All rights reserved.</p>
        <Link href="#" className="policy-link">
          Terms of Use & Privacy Policy
        </Link>
        <p className="dev-credit">
          developed with <span>YouTube</span>
        </p>
      </div>
    </div>
  );
};

export default Footer;
