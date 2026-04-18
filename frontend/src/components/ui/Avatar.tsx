import { cn } from '@/lib/utils';

interface AvatarProps {
  initials: string;
  color: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  isOnline?: boolean;
  isTyping?: boolean;
  className?: string;
}

const sizeMap = {
  xs: { avatar: 'w-7 h-7 text-xs',    dot: 'w-2 h-2 -bottom-px -right-px', ring: 'ring-1' },
  sm: { avatar: 'w-9 h-9 text-sm',    dot: 'w-2.5 h-2.5 bottom-0 right-0',  ring: 'ring-1' },
  md: { avatar: 'w-11 h-11 text-sm',  dot: 'w-3 h-3 bottom-0 right-0',      ring: 'ring-[1.5px]' },
  lg: { avatar: 'w-14 h-14 text-base',dot: 'w-3.5 h-3.5 bottom-0 right-0',  ring: 'ring-2' },
  xl: { avatar: 'w-20 h-20 text-xl',  dot: 'w-4 h-4 bottom-0.5 right-0.5',  ring: 'ring-2' },
};

export function Avatar({
  initials,
  color,
  size = 'md',
  isOnline,
  isTyping,
  className,
}: AvatarProps) {
  const s = sizeMap[size];

  return (
    <div className={cn('relative flex-shrink-0', className)}>
      <div
        className={cn(
          'rounded-full flex items-center justify-center font-semibold text-white select-none',
          `bg-gradient-to-br ${color}`,
          s.avatar,
        )}
        style={{ textShadow: '0 1px 2px rgba(0,0,0,0.3)' }}
      >
        {initials}
      </div>

      {isOnline && (
        <span
          className={cn(
            'absolute rounded-full border-2 border-[#050a12]',
            s.dot,
            s.ring,
            isTyping
              ? 'bg-amber-400 ring-amber-400/30 anim-ring-pulse'
              : 'bg-green-400 ring-green-400/20',
          )}
        />
      )}
    </div>
  );
}
