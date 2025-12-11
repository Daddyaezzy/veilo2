import Link from 'next/link';
import clsx from 'clsx';
import { twMerge } from 'tailwind-merge';

const variantStyles = {
  primary:
    'bg-white text-zinc-900 hover:bg-zinc-100 active:bg-zinc-100/80 active:text-zinc-900/70',
  secondary:
    'bg-zinc-800 text-white hover:bg-zinc-700 active:bg-zinc-800/80 active:text-white/70',
  outline:
    'text-white ring-1 ring-inset ring-white/10 hover:bg-white/5 hover:ring-white/20 active:bg-white/10 active:text-white/70 active:ring-white/10',
};

type ButtonProps = {
  variant?: keyof typeof variantStyles;
  className?: string;
  href?: string;
} & (
  | React.ComponentPropsWithoutRef<'button'>
  | React.ComponentPropsWithoutRef<typeof Link>
);

export function Button({
  variant = 'primary',
  className,
  href,
  ...props
}: ButtonProps) {
  className = twMerge(
    clsx(
      'inline-flex items-center gap-2 justify-center  px-6 py-2 text-sm font-medium transition duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2',
      variantStyles[variant],
      className,
    )
  );

  if (href) {
    return (
      <Link href={href} className={className} {...(props as Omit<React.ComponentPropsWithoutRef<typeof Link>, 'href'>)}>
        {props.children}
      </Link>
    );    
  }

  return (
    <button className={className} {...(props as React.ComponentPropsWithoutRef<'button'>)}>
      {props.children}
    </button>
  );
}
