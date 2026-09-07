import { useEffect, useState } from 'react';

/**
 * Scroll-spy: given an ordered list of section ids, returns the id of the
 * section currently occupying the reading area of the viewport. Used to drive
 * the active state in both the desktop nav and the mobile bottom bar.
 *
 * Pass a stable `ids` reference (declare it outside the component).
 */
export function useActiveSection(ids, { topOffset = 88 } = {}) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    if (!ids.length) return undefined;

    let frame = 0;

    const resolve = () => {
      frame = 0;
      const sections = ids
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      if (!sections.length) return;

      const scrollY = window.scrollY;
      // A line ~1/3 down the viewport decides which section we're "in".
      const marker = scrollY + topOffset + window.innerHeight * 0.28;

      let current = sections[0].id;
      for (const section of sections) {
        if (section.offsetTop <= marker) current = section.id;
      }

      // Snap to the last section once we've hit the bottom of the page, so the
      // final nav item still lights up even if that section is short.
      const atBottom =
        window.innerHeight + scrollY >=
        document.documentElement.scrollHeight - 2;
      if (atBottom) current = sections[sections.length - 1].id;

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(resolve);
    };

    resolve();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ids, topOffset]);

  return activeId;
}
