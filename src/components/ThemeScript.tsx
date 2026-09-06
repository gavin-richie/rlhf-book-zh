/**
 * Inline blocking script that sets `<html class="dark">` (or removes it)
 * before the first paint, based on the user's stored preference or system
 * setting. This eliminates the brief flash-of-wrong-theme that happens if
 * we let React apply the class post-hydration.
 *
 * State values: "light" | "dark" | "system" (default "system").
 * Mapped to <html> classes:
 *   "light"  → no class
 *   "dark"   → "dark"
 *   "system" → "dark" if prefers-color-scheme: dark, else no class
 *
 * Stored in localStorage under key "theme".
 */
const SCRIPT = `(function(){try{var s=localStorage.getItem("theme")||"system";var c=document.documentElement.classList;c.remove("light","dark");if(s==="dark"||(s==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches)){c.add("dark");}else if(s==="light"){c.add("light");}}catch(e){}})();`;

export function ThemeScript() {
  return (
    <script
      // dangerouslySetInnerHTML keeps Next from escaping the inline JS.
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}