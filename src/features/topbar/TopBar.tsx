'use client';

import React from 'react';
import { usePathname, useRouter } from 'next/navigation';

export default function TopBar() {
  // Language switcher functionality
  const router = useRouter();
  const pathname = usePathname();

  function switchLocale(nextLocale: 'en' | 'es') {
    const parts = pathname.split('/');
    if (parts[1] === 'en' || parts[1] === 'es') {
      parts[1] = nextLocale;
    } else {
      parts.splice(1, 0, nextLocale);
    }
    const nextPath = parts.join('/') || '/';
    router.push(nextPath);
  }

  const currentLocale = pathname.startsWith('/es') ? 'es' : 'en';

  return (
    <header className="w-full bg-white border-b border-gray-200">
      <div className="px-2 xl:px-10 py-2 xl:py-2.5 shadow-md shadow-current/5">
        <div className="flex items-center justify-end col-span-12 col-start-0">
          <div className="mx-3">
            {/* Language Switcher */}
            <div className="inline-flex rounded-md border border-light-grey overflow-hidden">
              <button
                onClick={() => switchLocale('en')}
                className={`px-3 py-1 text-xs uppercase tracking-[2px] transition-colors ${
                  currentLocale === 'en'
                    ? 'bg-primary-default text-white'
                    : 'text-dark-grey hover:bg-light-grey'
                }`}
                aria-pressed={currentLocale === 'en'}
              >
                EN
              </button>
              <button
                onClick={() => switchLocale('es')}
                className={`px-3 py-1 text-xs uppercase tracking-[2px] transition-colors ${
                  currentLocale === 'es'
                    ? 'bg-primary-default text-white'
                    : 'text-dark-grey hover:bg-light-grey'
                }`}
                aria-pressed={currentLocale === 'es'}
              >
                ES
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
