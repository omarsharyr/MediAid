'use client';

import { useState } from 'react';

export function Providers({ children }: { children: React.ReactNode }) {
  // We'll add more providers here later (React Query, Auth, etc.)
  return (
    <>
      {children}
    </>
  );
}
