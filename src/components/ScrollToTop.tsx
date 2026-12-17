import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Route changes start at the top of the page.
 * Hash links (e.g. /#work) scroll to their section once that section exists in the DOM,
 * which matters when the target page is a React route that renders after the browser's
 * first anchor attempt.
 */
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
      return;
    }

    const id = decodeURIComponent(hash.slice(1));
    if (!id) return;

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (!target) return false;
      target.scrollIntoView();
      return true;
    };

    if (scrollToTarget()) return;

    let attempts = 0;
    const timer = window.setInterval(() => {
      attempts += 1;
      if (scrollToTarget() || attempts >= 30) window.clearInterval(timer);
    }, 100);

    return () => window.clearInterval(timer);
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
