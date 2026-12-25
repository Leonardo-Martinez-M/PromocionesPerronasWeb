"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";

/** El pingüino de la marca entra con un rebote y se queda saludando desde la esquina. */
export function HeroPenguin() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { y: 120, rotate: 8, opacity: 0 }}
      animate={{ y: 0, rotate: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 160, damping: 13, delay: 0.15 }}
      whileHover={reduceMotion ? undefined : { rotate: [0, -6, 5, -3, 0], transition: { duration: 0.7 } }}
      className="pointer-events-auto absolute -bottom-6 right-2 z-20 w-[165px] origin-bottom drop-shadow-[0_18px_28px_rgb(0_0_0/0.42)] sm:-bottom-8 sm:right-3 sm:w-[215px] lg:-bottom-8 lg:-right-2 lg:w-[235px] xl:-bottom-10 xl:-right-4 xl:w-[275px]"
    >
      <Image src="/brand/pinguino-dark.svg" alt="Mascota de Promociones Perronas" width={400} height={400} priority className="h-auto w-full" />
    </motion.div>
  );
}
