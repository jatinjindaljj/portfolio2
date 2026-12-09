"use client";

import { useEffect, useRef, useState } from "react";
import LinkArrow from "../LinkArrow";
import arrowStyles from "../LinkArrow.module.css";
import styles from "./Writings.module.css";

const writings = [
  { title: "Skills to 10x your value as a designer", href: "https://quill-grip-eea.notion.site/Skills-to-10x-your-value-as-a-designer-3cb4837f3dab80f1b563f004f9723989?source=copy_link" },
  { title: "How Good Design Benefits a Business in Multiple Ways", href: "https://app.notion.com/p/How-Good-Design-Benefits-a-Business-in-Multiple-Ways-3cf4837f3dab801ab87fe33a07738762?source=copy_link" },
  { title: "Systems Thinking - Solve the Problem, Not the Symptom", href: "https://app.notion.com/p/Systems-Thinking_-Solve-the-Problem-Not-the-Symptom-3d04837f3dab8065bb29df205dede231?source=copy_link" },
  { title: "How to Design Immersive Experiences — A Guide for Product Owners", href: "https://app.notion.com/p/How-to-Design-Immersive-Experiences-A-Guide-for-Product-Owners-3d14837f3dab8085b414c960b9d6e865?source=copy_link" },
];

export default function Writings() {
  const itemsRef = useRef([]);
  const [visibleItems, setVisibleItems] = useState({});

  useEffect(() => {
    const items = itemsRef.current.filter(Boolean);

    if (!window.IntersectionObserver) {
      setVisibleItems(Object.fromEntries(items.map((_, index) => [index, true])));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setVisibleItems((current) => ({ ...current, [index]: true }));
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.7 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="writings" className={styles.section} aria-labelledby="writings-title" data-scroll-stop>
      <header className={styles.header}>
        <h2 id="writings-title" className={styles.title}>Articles</h2>
        <p>Ideas, learnings, and perspectives on design.</p>
      </header>
      <ul className={styles.list}>
        {writings.map(({ title, href }, index) => (
          <li
            key={title}
            ref={(element) => { itemsRef.current[index] = element; }}
            data-index={index}
            className={visibleItems[index] ? styles.visible : ""}
            style={{ "--delay": `${index * 110}ms` }}
          >
            {href ? (
              <a className={`${styles.writingText} ${arrowStyles.link}`} href={href} target="_blank" rel="noopener noreferrer">{title}<LinkArrow /></a>
            ) : (
              <span className={styles.writingText}>{title}</span>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
