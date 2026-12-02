import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  useReducedMotion,
} from 'motion/react';

/**
 * Global visible mouse-motion system:
 * 1. Ambient cyan/emerald spotlight across the viewport.
 * 2. Interactive coordinate grid revealed around the cursor.
 * 3. Multi-stage spring cursor reticle (tight core dot + trailing ring + outer echo).
 */
export const CursorSpotlight: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isPointerInteractive, setIsPointerInteractive] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  const mouseX = useMotionValue(-1000);
  const mouseY = useMotionValue(-1000);

  // Stage 1: Tight core dot
  const coreX = useSpring(mouseX, { stiffness: 900, damping: 42, mass: 0.2 });
  const coreY = useSpring(mouseY, { stiffness: 900, damping: 42, mass: 0.2 });

  // Stage 2: Smooth primary reticle ring
  const ringX = useSpring(mouseX, { stiffness: 240, damping: 24, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 240, damping: 24, mass: 0.45 });

  // Stage 3: Trailing echo & ambient glow
  const trailX = useSpring(mouseX, { stiffness: 120, damping: 22, mass: 0.7 });
  const trailY = useSpring(mouseY, { stiffness: 120, damping: 22, mass: 0.7 });

  const ambientGlow = useMotionTemplate`radial-gradient(520px circle at ${trailX}px ${trailY}px, rgba(0, 229, 255, 0.16), rgba(78, 222, 163, 0.06) 38%, transparent 72%)`;
  const gridMask = useMotionTemplate`radial-gradient(240px circle at ${ringX}px ${ringY}px, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.35) 45%, transparent 78%)`;

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, select, [role="button"], [data-interactive="true"]')
      );
      setIsPointerInteractive(interactive);
    };

    const handleDown = () => setIsPressed(true);
    const handleUp = () => setIsPressed(false);
    const handleLeave = () => {
      setVisible(false);
      setIsPressed(false);
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    window.addEventListener('mousedown', handleDown);
    window.addEventListener('mouseup', handleUp);
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mousedown', handleDown);
      window.removeEventListener('mouseup', handleUp);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [prefersReducedMotion, mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Ambient spotlight glow */}
      <motion.div
        className="absolute inset-0"
        style={{ background: ambientGlow }}
      />

      {/* Interactive micro-grid revealed beneath the cursor */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(0, 229, 255, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 229, 255, 0.14) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          WebkitMaskImage: gridMask,
          maskImage: gridMask,
        }}
      />

      {/* Outer trailing echo halo */}
      <motion.div
        className="fixed top-0 left-0 -ml-7 -mt-7 w-14 h-14 rounded-full border border-[#4edea3]/30 bg-[#00e5ff]/[0.03]"
        style={{
          x: trailX,
          y: trailY,
          scale: isPressed ? 0.75 : isPointerInteractive ? 1.35 : 1,
        }}
        transition={{ scale: { type: 'spring', stiffness: 300, damping: 20 } }}
      />

      {/* Primary spring reticle ring */}
      <motion.div
        className={`fixed top-0 left-0 -ml-4 -mt-4 w-8 h-8 rounded-full border-[1.5px] transition-colors duration-150 ${
          isPointerInteractive
            ? 'border-[#4edea3] bg-[#4edea3]/10 shadow-[0_0_16px_rgba(78,222,163,0.45)]'
            : 'border-[#00e5ff]/85 shadow-[0_0_14px_rgba(0,229,255,0.4)]'
        }`}
        style={{
          x: ringX,
          y: ringY,
          scale: isPressed ? 0.8 : isPointerInteractive ? 1.45 : 1,
        }}
        transition={{ scale: { type: 'spring', stiffness: 350, damping: 22 } }}
      />

      {/* Precision core dot */}
      <motion.div
        className={`fixed top-0 left-0 -ml-1 -mt-1 w-2 h-2 rounded-full ${
          isPointerInteractive
            ? 'bg-[#4edea3] shadow-[0_0_10px_#4edea3]'
            : 'bg-[#00e5ff] shadow-[0_0_10px_#00e5ff]'
        }`}
        style={{
          x: coreX,
          y: coreY,
          scale: isPressed ? 1.5 : 1,
        }}
      />
    </div>
  );
};

interface MouseSpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tiltMax?: number;
  onClick?: () => void;
  title?: string;
}

/**
 * Interactive card wrapper with visible cursor-tracking radial spotlight sheen,
 * dynamic edge highlight, subtle hover lift, and smooth 3D spring tilt.
 */
export const MouseSpotlightCard: React.FC<MouseSpotlightCardProps> = ({
  children,
  className = '',
  spotlightColor = 'rgba(0, 229, 255, 0.22)',
  tiltMax = 5.5,
  onClick,
  title,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const localX = useMotionValue(-300);
  const localY = useMotionValue(-300);
  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);

  const rotateX = useSpring(rawRotateX, { stiffness: 240, damping: 20 });
  const rotateY = useSpring(rawRotateY, { stiffness: 240, damping: 20 });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${localX}px ${localY}px, ${spotlightColor}, transparent 70%)`;
  const borderGlowBg = useMotionTemplate`radial-gradient(220px circle at ${localX}px ${localY}px, rgba(0, 229, 255, 0.55), transparent 72%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    localX.set(x);
    localY.set(y);

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const normX = (x - centerX) / centerX;
    const normY = (y - centerY) / centerY;

    rawRotateX.set(-normY * tiltMax);
    rawRotateY.set(normX * tiltMax);
  };

  const handleMouseLeave = () => {
    localX.set(-300);
    localY.set(-300);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      title={title}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      transition={{ y: { type: 'spring', stiffness: 320, damping: 22 } }}
      style={
        prefersReducedMotion
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 950,
              transformStyle: 'preserve-3d',
            }
      }
      className={`relative overflow-hidden group/motion ${className}`}
    >
      {/* Dynamic cursor border sheen */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px rounded-[inherit] opacity-0 group-hover/motion:opacity-100 transition-opacity duration-200 z-0"
          style={{
            background: borderGlowBg,
            WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            maskComposite: 'exclude',
            padding: '1px',
          }}
        />
      )}

      {/* Dynamic cursor spotlight surface overlay */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 group-hover/motion:opacity-100 transition-opacity duration-200 z-0"
          style={{ background: spotlightBg }}
        />
      )}

      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};
