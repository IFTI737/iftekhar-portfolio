export type ThemePref = "auto" | "light" | "dark";
/** Bumped from "theme" so every earlier saved choice is ignored and everyone starts in light mode. */
export const THEME_KEY = "theme-v2";

/**
 * Runs inline in <head> before the page paints, so the saved theme is applied
 * with no flash. First-time visitors (nothing saved) get the light theme. Kept as a plain string: it must not depend on React.
 */
export const themeInitScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var p=localStorage.getItem('theme-v2');if(p!=='light'&&p!=='dark'&&p!=='auto')p='light';var t=p==='auto'?(window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'):p;d.dataset.theme=t;d.dataset.themePref=p;}catch(e){d.dataset.theme='light';d.dataset.themePref='light';}})();`;

export function resolveTheme(pref: ThemePref): "light" | "dark" {
  if (pref !== "auto") return pref;
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

export function applyTheme(pref: ThemePref) {
  const d = document.documentElement;
  d.dataset.theme = resolveTheme(pref);
  d.dataset.themePref = pref;
  try {
    localStorage.setItem(THEME_KEY, pref);
  } catch {
    /* private mode: theme still applies for this visit */
  }
}
