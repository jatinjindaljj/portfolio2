"use client";

import useDragToScroll from "../useDragToScroll";
import styles from "./Projects.module.css";

export default function ProjectStrip({ children }) {
  const { isDragging, ...dragHandlers } = useDragToScroll(":scope > *");
  return <div className={`${styles.strip} ${isDragging ? styles.dragging : ""}`} {...dragHandlers}>{children}</div>;
}
