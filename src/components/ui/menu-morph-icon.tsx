import { motion } from "framer-motion";

interface MenuMorphIconProps {
  open: boolean;
  size?: number;
  color?: string;
}

/**
 * Morphing Menu <-> X animation inspired by #19 AnimatedStateIcons (MenuCloseIcon),
 * controlled directly by drawer state — zero surrounding circle/bubble.
 */
export function MenuMorphIcon({
  open,
  size = 28,
  color = "#DFC197",
}: MenuMorphIconProps) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      style={{ width: size, height: size, display: "block" }}
    >
      <motion.line
        x1="6"
        x2="26"
        y1="10"
        y2="10"
        stroke={color}
        strokeWidth={2.1}
        strokeLinecap="round"
        animate={open ? { y: 6, rotate: 45 } : { y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        style={{ transformOrigin: "16px 10px" }}
      />
      <motion.line
        x1="6"
        x2="26"
        y1="16"
        y2="16"
        stroke={color}
        strokeWidth={2.1}
        strokeLinecap="round"
        animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.18 }}
        style={{ transformOrigin: "16px 16px" }}
      />
      <motion.line
        x1="6"
        x2="26"
        y1="22"
        y2="22"
        stroke={color}
        strokeWidth={2.1}
        strokeLinecap="round"
        animate={open ? { y: -6, rotate: -45 } : { y: 0, rotate: 0 }}
        transition={{ type: "spring", stiffness: 320, damping: 24 }}
        style={{ transformOrigin: "16px 22px" }}
      />
    </svg>
  );
}
