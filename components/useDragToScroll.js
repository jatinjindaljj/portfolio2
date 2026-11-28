"use client";

import { useEffect, useRef, useState } from "react";

export default function useDragToScroll(itemSelector) {
  const drag = useRef(null);
  const settleTimer = useRef(null);
  const suppressClick = useRef(false);
  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    const cancelDrag = () => {
      const current = drag.current;
      if (!current) return;
      drag.current = null;
      if (current.scroller.hasPointerCapture(current.pointerId)) {
        current.scroller.releasePointerCapture(current.pointerId);
      }
      setIsDragging(false);
    };
    window.addEventListener("pointerup", cancelDrag);
    window.addEventListener("pointercancel", cancelDrag);
    window.addEventListener("blur", cancelDrag);
    return () => {
      clearTimeout(settleTimer.current);
      window.removeEventListener("pointerup", cancelDrag);
      window.removeEventListener("pointercancel", cancelDrag);
      window.removeEventListener("blur", cancelDrag);
    };
  }, []);

  function settle(scroller, velocity = 0) {
    const items = [...scroller.querySelectorAll(itemSelector)];
    if (!items.length) {
      setIsDragging(false);
      return;
    }

    const scrollerLeft = scroller.getBoundingClientRect().left;
    const scrollPadding = parseFloat(getComputedStyle(scroller).scrollPaddingLeft) || 0;
    const positions = items.map((item) =>
      item.getBoundingClientRect().left - scrollerLeft + scroller.scrollLeft - scrollPadding
    );
    if (positions[0] > 50) positions.unshift(0);
    const nearest = (left) => positions.reduce((best, position, index) =>
      Math.abs(position - left) < Math.abs(positions[best] - left) ? index : best, 0);
    const currentIndex = nearest(scroller.scrollLeft);
    const projectedIndex = nearest(scroller.scrollLeft + velocity * 180);
    const direction = Math.sign(velocity);
    const targetIndex = Math.abs(velocity) > 0.45 && projectedIndex === currentIndex
      ? Math.max(0, Math.min(positions.length - 1, currentIndex + direction))
      : projectedIndex;

    scroller.scrollTo({ left: positions[targetIndex], behavior: "smooth" });
    clearTimeout(settleTimer.current);
    settleTimer.current = setTimeout(() => setIsDragging(false), 360);
  }

  return {
    isDragging,
    onPointerDown(event) {
      if (event.pointerType !== "mouse" || event.button !== 0) return;
      clearTimeout(settleTimer.current);
      event.currentTarget.scrollTo({ left: event.currentTarget.scrollLeft, behavior: "instant" });
      setIsDragging(false);
      suppressClick.current = false;
      drag.current = {
        x: event.clientX,
        y: event.clientY,
        scroller: event.currentTarget,
        pointerId: event.pointerId,
        left: event.currentTarget.scrollLeft,
        lastX: event.clientX,
        lastTime: event.timeStamp,
        velocity: 0,
        active: false,
      };
    },
    onPointerMove(event) {
      const current = drag.current;
      if (!current) return;
      if (!(event.buttons & 1)) {
        drag.current = null;
        if (event.currentTarget.hasPointerCapture(event.pointerId)) {
          event.currentTarget.releasePointerCapture(event.pointerId);
        }
        setIsDragging(false);
        return;
      }
      const distance = event.clientX - current.x;
      if (!current.active && Math.abs(event.clientY - current.y) > Math.max(5, Math.abs(distance))) {
        drag.current = null;
        return;
      }
      if (!current.active && Math.abs(distance) < 5) return;
      if (!current.active) {
        current.active = true;
        event.currentTarget.setPointerCapture(event.pointerId);
        window.getSelection()?.removeAllRanges();
        setIsDragging(true);
      }
      event.preventDefault();
      const elapsed = event.timeStamp - current.lastTime;
      if (elapsed > 0) {
        const instantVelocity = (current.lastX - event.clientX) / elapsed;
        current.velocity = current.velocity * 0.35 + instantVelocity * 0.65;
      }
      current.lastX = event.clientX;
      current.lastTime = event.timeStamp;
      event.currentTarget.scrollLeft = current.left - distance;
      suppressClick.current = true;
    },
    onPointerUp(event) {
      const current = drag.current;
      drag.current = null;
      if (current?.active && event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.releasePointerCapture(event.pointerId);
      }
      if (current?.active) {
        const velocity = event.timeStamp - current.lastTime < 80 ? current.velocity : 0;
        settle(event.currentTarget, velocity);
      } else {
        setIsDragging(false);
      }
      window.setTimeout(() => { suppressClick.current = false; }, 0);
    },
    onPointerCancel() {
      clearTimeout(settleTimer.current);
      drag.current = null;
      setIsDragging(false);
    },
    onLostPointerCapture() {
      if (!drag.current) return;
      drag.current = null;
      setIsDragging(false);
    },
    onPointerLeave() {
      if (drag.current && !drag.current.active) drag.current = null;
    },
    onClickCapture(event) {
      if (!suppressClick.current) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick.current = false;
    },
    onDragStart(event) {
      event.preventDefault();
    },
  };
}
