export const THEME_KEY = "promociones_tema";

/**
 * Se ejecuta en <head> antes de pintar: blanco puro por defecto,
 * y solo activa oscuro si el usuario lo guardó explícitamente.
 * Vive fuera del componente cliente para que el layout (servidor) reciba el texto real.
 */
export const themeScript = `try{if(localStorage.getItem("${THEME_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
