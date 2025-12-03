'use client';

import { useTheme } from './theme-provider';
import { MoonStar, SunDim } from 'lucide-react';
import { Button } from '@/components/ui/button'; // ✅ 경로 확인

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  return (
    <Button
      variant='outline'
      size='icon'
      onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}>
      {theme === 'dark' ? (
        <SunDim className='w-5 h-5' />
      ) : (
        <MoonStar className='w-5 h-5' />
      )}
    </Button>
  );
}
