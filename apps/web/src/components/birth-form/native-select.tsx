import { cn } from '@/lib/utils';

/** 기기 기본 고르기 상자 (입력 칸과 같은 모양). 휴대폰에서는 기기의 목록 화면이 뜬다 */
export function NativeSelect({ className, ...props }: React.ComponentProps<'select'>) {
  return (
    <select
      className={cn(
        'flex h-10 touch:min-h-11 w-full min-w-0 rounded-md border border-input bg-card px-2 py-1 text-base shadow-xs outline-none',
        'focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50',
        'aria-invalid:border-destructive aria-invalid:ring-destructive/20',
        className,
      )}
      {...props}
    />
  );
}
