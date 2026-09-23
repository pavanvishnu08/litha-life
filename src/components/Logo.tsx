import { cn } from '../lib/utils';

export function Logo({
  className,
  imgClassName,
  variant = 'dark',
}: {
  className?: string;
  imgClassName?: string;
  variant?: 'dark' | 'light';
}) {
  return (
    <div className={cn('flex items-center shrink-0', className)}>
      <img
        src="/litha-logo-tight.png"
        alt="Litha Life Sciences logo"
        className={cn('h-14 sm:h-16 w-auto object-contain transition-all duration-300', imgClassName)}
        loading="eager"
      />
      <span className="sr-only">Litha Life Sciences</span>
    </div>
  );
}

