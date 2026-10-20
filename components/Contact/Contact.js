// ─── Edit your contact info here ──────────────────────────────────────────────
const CONTACT_INFO = {
  email: "jatin@example.com",       // ← your email
  linkedin: "#",                     // ← your LinkedIn URL
  behance: "#",                      // ← your Behance URL
  dribbble: "#",                     // ← your Dribbble URL
  twitter: "#",                      // ← your Twitter/X URL
};
// ─────────────────────────────────────────────────────────────────────────────

import styles from "./Contact.module.css";

const SOCIAL_LINKS = [
  {
    name: "LinkedIn",
    href: CONTACT_INFO.linkedin,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    name: "Behance",
    href: CONTACT_INFO.behance,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029H23.7zM15.999 13c-.029-1.336 1.029-1.98 2.024-1.98 1.023 0 1.965.672 1.979 1.98h-4.003zm-9.996 3h-3V7H6s1.004 0 1.463.001c.925.002 1.537.737 1.537 1.499C9 9.26 8.462 10 7.463 10H6.003m0 1H8c1.102 0 2 .897 2 2s-.898 2-2 2H6.003v-3z" />
      </svg>
    ),
  },
  {
    name: "Dribbble",
    href: CONTACT_INFO.dribbble,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32" />
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    href: CONTACT_INFO.twitter,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Contact() {
  return (
    <section id="contact" className={styles.section}>
      <div className={styles.blob1} aria-hidden="true" />
      <div className={styles.blob2} aria-hidden="true" />

      <div className={styles.container}>
        <span className={styles.eyebrow}>Contact</span>
        <h2 className={styles.title}>Let&apos;s work together</h2>
        <p className={styles.subtitle}>
          Have a project in mind or want to explore how good design can help your business?<br />
          I&apos;d love to hear from you.
        </p>

        <a
          href={`mailto:${CONTACT_INFO.email}`}
          id="contact-email-btn"
          className={styles.emailBtn}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          {CONTACT_INFO.email}
        </a>

        <div className={styles.socials}>
          {SOCIAL_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              id={`social-${link.name.toLowerCase().replace(/\s|\//g, "-")}`}
              className={styles.socialLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              title={link.name}
            >
              {link.icon}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
