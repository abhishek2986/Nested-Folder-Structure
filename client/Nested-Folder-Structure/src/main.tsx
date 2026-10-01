import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { PrimeReactProvider } from '@primereact/core';
import Aura from '@primeuix/themes/aura';
import { definePreset } from '@primeuix/themes';
// import { Routing } from './routing.tsx';
import { Routing } from './routing.tsx';

const MyPreset = definePreset(Aura, {
    semantic: {
        primary: {
            50: '{violet.50}',
            500: '{violet.500}',
            950: '{violet.950}'
        }
    },
    components: {
        button: {
            root: { borderRadius: '2rem' }
        }
    }
});
const primereact = {
    theme: {
        preset: MyPreset,
         options: {
            darkModeSelector: '.my-app-dark'
        }
    },
    license: 'PrimeUI-Commercial-Key...',
  }

createRoot(document.getElementById('root')!).render(
  <StrictMode>
      <PrimeReactProvider {...primereact}>
    {/* <ResponsiveDemo/> */}
    <Routing/>
      </PrimeReactProvider>
  </StrictMode>,
)
