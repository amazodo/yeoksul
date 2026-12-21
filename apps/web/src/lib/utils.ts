import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

/** Tailwind 클래스 이름을 합친다 (뒤의 값이 앞의 충돌 클래스를 덮음) */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
