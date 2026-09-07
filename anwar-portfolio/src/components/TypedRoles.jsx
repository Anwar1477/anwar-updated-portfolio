import { useEffect, useRef, useState } from 'react';
import { roles } from '../data/portfolio';
import { prefersReducedMotion } from '../lib/gsap';

// The longest phrase reserves the box size so the line never reflows while the
// text types/erases (prevents layout shift).
const LONGEST = roles.reduce((a, b) => (b.length >= a.length ? b : a), '');

/**
 * Looping job title: types a phrase, holds, erases, moves to the next — then
 * repeats. Pure timers + a CSS-blinking caret, so it's cheap. Under
 * prefers-reduced-motion it simply cross-fades between the phrases instead.
 * The visible text is aria-hidden; a static sr-only label carries the meaning.
 */
export default function TypedRoles() {
  const [display, setDisplay] = useState(roles[0]);
  const [visible, setVisible] = useState(true);
  const timer = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion) {
      let i = 0;
      const id = setInterval(() => {
        setVisible(false);
        timer.current = setTimeout(() => {
          i = (i + 1) % roles.length;
          setDisplay(roles[i]);
          setVisible(true);
        }, 300);
      }, 3000);
      return () => {
        clearInterval(id);
        clearTimeout(timer.current);
      };
    }

    const TYPE = 65;
    const ERASE = 32;
    const HOLD = 1500;
    const BETWEEN = 320;

    let roleIndex = 0;
    let charIndex = roles[0].length;
    let phase = 'holding'; // holding | erasing | typing

    const step = () => {
      if (phase === 'holding') {
        phase = 'erasing';
        timer.current = setTimeout(step, HOLD);
        return;
      }

      if (phase === 'erasing') {
        charIndex -= 1;
        setDisplay(roles[roleIndex].slice(0, Math.max(charIndex, 0)));
        if (charIndex <= 0) {
          roleIndex = (roleIndex + 1) % roles.length;
          phase = 'typing';
          timer.current = setTimeout(step, BETWEEN);
        } else {
          timer.current = setTimeout(step, ERASE);
        }
        return;
      }

      // typing
      charIndex += 1;
      setDisplay(roles[roleIndex].slice(0, charIndex));
      if (charIndex >= roles[roleIndex].length) {
        phase = 'holding';
        timer.current = setTimeout(step, HOLD);
      } else {
        timer.current = setTimeout(step, TYPE);
      }
    };

    timer.current = setTimeout(step, HOLD);
    return () => clearTimeout(timer.current);
  }, []);

  return (
    // inline-grid stacks a hidden longest-phrase sizer under the live text, so
    // the box width is fixed (no reflow) while the text stays left-anchored.
    <span className="inline-grid text-left align-bottom">
      <span aria-hidden="true" className="invisible col-start-1 row-start-1 whitespace-nowrap">
        {LONGEST}
      </span>

      <span
        className={`text-gradient col-start-1 row-start-1 justify-self-start whitespace-nowrap transition-opacity duration-300 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="sr-only">
          {roles.slice(0, -1).join(', ')}, and {roles[roles.length - 1]}
        </span>
        <span aria-hidden="true">{display}</span>
      </span>
    </span>
  );
}
