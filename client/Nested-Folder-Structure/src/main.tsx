import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrimeReactProvider } from '@primereact/core';
import Aura from '@primeuix/themes/aura';

import ResponsiveDemo from './DashboardLayout.tsx';


const primereact = {
    theme: {
        preset: Aura
    },
    license: 'PrimeUI-Commercial-Key...'
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <PrimeReactProvider {...primereact}>
    <ResponsiveDemo/>
      </PrimeReactProvider>
  </StrictMode>,
)
