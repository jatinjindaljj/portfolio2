import LinkArrow from "../LinkArrow";
import arrowStyles from "../LinkArrow.module.css";
import styles from "./Footer.module.css";

// Add the real URL for each item when it is available.
const footerItems = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/jatinjindalux/", target: "_blank" },
  { label: "Resume", href: "https://drive.google.com/file/d/1plcx6YxNknbV9PCHgSie1Lq5LjK4cUZt/view?usp=sharing", target: "_blank" },
];

export default function Footer() {
  return (
    <footer id="contact" className={styles.footer} data-scroll-stop>
      <header>
        <h2 className={styles.title}>Let’s Connect</h2>
      </header>
      <nav className={styles.links} aria-label="Footer">
        {footerItems.map(({ label, href, target }) => {
          const Item = href ? "a" : "span";
          return (
            <Item
              className={arrowStyles.link}
              href={href || undefined}
              target={target}
              rel={target === "_blank" ? "noopener noreferrer" : undefined}
              key={label}
            >
              {label}
                <LinkArrow />
            </Item>
          );
        })}
        <span className={`${arrowStyles.link} ${styles.removedLinkSpace}`} aria-hidden="true">Youtube</span>
      </nav>
      <small className={styles.copyright}>&copy; {new Date().getFullYear()} Jatin Jindal. All rights reserved.</small>
    </footer>
  );
}
