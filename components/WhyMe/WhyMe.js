"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WhyMe.module.css";

const strengths = [
  {
    title: "5+ Years of Experience",
    variant: "experience",
    before: "5+ Years",
    after: "of Experience",
    image: "/why-me/experience.png",
    lead: "With over five years of experience, I have worked across different stages of the design process—from understanding user needs and defining product direction to creating, testing, and refining digital experiences.",
    detail: "Over time, I have learned to balance user needs, business goals, and technical constraints while staying curious, practical, and open to feedback. This experience has helped me become comfortable with ambiguity, collaborate effectively with cross-functional teams, and turn complex problems into clear, useful solutions.",
  },
  {
    title: "Great Collaborator",
    variant: "collaborator",
    before: "GREAT",
    after: "COLLABORATOR",
    image: "/why-me/collaborator.png",
    lead: "Collaboration is the ability to bring different people and perspectives together to solve a problem better and faster.",
    detail: "I believe 1 + 1 can be 11 when people are properly aligned. I use my understanding of human psychology to understand different perspectives, communicate ideas and handle the ego, confusion and misalignment that naturally happen while working in teams.",
  },
  {
    title: "Prototyper",
    variant: "prototyper",
    before: "PROTOTYPER",
    after: "",
    image: "/why-me/prototyper.png",
    lead: "Rapid prototyping is about turning an idea into something testable as quickly as possible.",
    detail: "I used to rely mostly on Figma for prototyping. Now, in the vibe-coding era, I often directly code the experience and make it functional enough for users to try. It helps me test assumptions early, get feedback faster and improve before investing too much time in the final product.",
  },
  {
    title: "First-Principle Thinker",
    variant: "principle",
    before: "",
    after: "FIRST-PRINCIPLE THINKER",
    image: "/why-me/Firstpriciple.png",
    lead: "First-principles thinking is about breaking a problem down to its fundamentals instead of solving it based on assumptions.",
    detail: "I use first-principles thinking whenever I’m solving a complex issue. I break the system into smaller parts, understand what each part is actually supposed to do and question the assumptions around it. It helps me find the real problem before I start designing the solution.",
  },
];

export default function WhyMe() {
  const [animated, setAnimated] = useState(() => new Set());
  const cards = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries.filter((entry) => entry.isIntersecting).map((entry) => Number(entry.target.dataset.strength));
        if (entering.length) setAnimated((current) => new Set([...current, ...entering]));
      },
      { threshold: 0.25 }
    );

    cards.current.forEach((card) => card && observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="why-me" className={styles.section} aria-labelledby="why-me-title">
      <header data-scroll-stop>
        <h2 id="why-me-title" className={styles.title}>About Me</h2>
        <p className={styles.intro}>My approach, process, and what I value.</p>
      </header>

      <div className={styles.panel} data-scroll-stop>
        <div className={styles.grid}>
          {strengths.map((strength, index) => (
            <article
              key={strength.title}
              className={`${styles.strength} ${animated.has(index) ? styles.strengthAnimated : ""}`}
              data-strength={index}
              ref={(element) => { cards.current[index] = element; }}
            >
              <h3 className={`${styles.banner} ${styles[strength.variant]}`} aria-label={strength.title}>
                {strength.before && <span className={styles.headingBefore}>{strength.before}</span>}
                <img className={styles.icon} src={strength.image} alt="" />
                {strength.after && <span className={styles.headingAfter}>{strength.after}</span>}
              </h3>
              <p className={styles.lead}>{strength.lead}</p>
              <p className={styles.detail}>{strength.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
