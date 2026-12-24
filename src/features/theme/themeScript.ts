export const THEME_KEY = "promociones_tema";

/**
 * Se ejecuta en <head> antes de pintar: fuerza color-scheme explícito ("only light" / "only dark")
 * para evitar que navegadores móviles como Brave o Chrome Android inviertan colores en modo claro.
 */
export const themeScript = `try{var d=document.documentElement,dark=localStorage.getItem("${THEME_KEY}")==="dark";d.classList.toggle("dark",dark);d.style.colorScheme=dark?"only dark":"only light"}catch(e){}`;
