"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";


type Props = {
  children: React.ReactNode;
  id: string; // unique id
};

export default function Reveal({ children, id }: Props) {
  const pathname = usePathname();
  const key = `reveal-${pathname}-${id}`;

  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const saved = sessionStorage.getItem(key);
    if (saved === "true") {
      setRevealed(true);
    }
  }, [key]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
    >
      {children}
    </motion.div>
  );
}