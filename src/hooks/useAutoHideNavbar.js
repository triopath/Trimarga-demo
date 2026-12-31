import { useEffect } from "react";
export default function useAutoHideNavbar(ref) {
  useEffect(() => {
    let last = Math.max(0, window.scrollY);
    function follow() {
      const now = Math.max(0, window.scrollY),
        el = ref.current;
      if (now === last) return;
      el.classList.toggle(
        "tucked",
        now > 95 &&
          now > last &&
          !el.querySelector('[aria-expanded="true"]') &&
          !el.matches(":focus-within:has(:focus-visible)"),
      );
      last = now;
    }
    window.addEventListener("scroll", follow, {
      passive: true,
    });
    return () => window.removeEventListener("scroll", follow);
  }, [ref]);
}
