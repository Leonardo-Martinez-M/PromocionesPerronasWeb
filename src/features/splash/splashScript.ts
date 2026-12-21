export const SPLASH_KEY = "promociones_bienvenida";

/** Va en <head>: si la bienvenida ya se vio en esta sesión, no llega a pintarse. */
export const splashScript = `try{if(sessionStorage.getItem("${SPLASH_KEY}"))document.documentElement.classList.add("splash-off")}catch(e){}`;
