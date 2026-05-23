import { useRef, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'motion/react';

interface MagneticButtonProps {
  children: ReactNode;
  href?: string;
  to?: string;
  onClick?: () => void;
  className?: string;
  strength?: number;
  as?: 'link' | 'button';
  id?: string;
  type?: 'button' | 'submit';
  disabled?: boolean;
}

export default function MagneticButton({
  children,
  href,
  to,
  onClick,
  className = '',
  strength = 0.3,
  as = 'button',
  id,
  type = 'button',
  disabled = false,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isTouch = useRef(false);

  const handleMouse = (e: MouseEvent<HTMLDivElement>) => {
    if (isTouch.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    ref.current.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleTouchStart = () => { isTouch.current = true; };
  const handleReset = () => {
    if (!ref.current) return;
    isTouch.current = false;
    ref.current.style.transform = 'translate(0px, 0px)';
  };

  const content = (
    <div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={handleReset}
      onTouchStart={handleTouchStart}
      className="inline-block transition-transform duration-200 ease-out will-change-transform"
    >
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );

  if (as === 'button') {
    return (
      <button type={type} onClick={onClick} id={id} disabled={disabled} className="p-0 bg-none border-none cursor-pointer touch-action-manipulation">
        {content}
      </button>
    );
  }

  return <>{content}</>;
}
