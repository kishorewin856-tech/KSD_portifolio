import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  target,
  rel,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  ...rest
}) {
  const classes = `btn btn--${variant} ${size !== 'md' ? `btn--${size}` : ''} ${className}`.trim();

  if (href) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={classes}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        {...rest}
      >
        {children}
      </motion.a>
    );
  }

  return (
    <motion.button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      whileTap={disabled ? undefined : { scale: 0.98 }}
      {...rest}
    >
      {children}
    </motion.button>
  );
}
