import Icon from './Icon';

// Variants: primary (green), dark (ink), ghost (outline on light), ghost-light (outline on dark)
const VARIANTS = {
  primary: 'bg-nole-green text-ink-900 hover:bg-nole-dim',
  dark: 'bg-ink-900 text-white hover:bg-ink-700',
  ghost: 'bg-transparent text-ink-900 ring-1 ring-inset ring-ink-900/15 hover:ring-ink-900/45 hover:bg-ink-900/[0.03]',
  'ghost-light': 'bg-transparent text-white ring-1 ring-inset ring-white/25 hover:ring-nole-green hover:text-nole-green',
};

export default function Button({
  as = 'a',
  variant = 'primary',
  children,
  icon = 'arrow-right',
  showIcon = true,
  className = '',
  ...rest
}) {
  const Tag = as;
  const shine = variant === 'primary' || variant === 'dark' ? 'btn-shine' : '';
  return (
    <Tag
      className={`group/btn inline-flex items-center justify-center gap-2.5 rounded-sm px-7 py-3.5 text-[14px] font-semibold tracking-[0.005em] transition-colors duration-300 ease-premium ${shine} ${VARIANTS[variant]} ${className}`}
      {...rest}
    >
      <span>{children}</span>
      {showIcon && (
        <Icon
          name={icon}
          size={16}
          className="transition-transform duration-300 ease-premium group-hover/btn:translate-x-0.5"
        />
      )}
    </Tag>
  );
}
