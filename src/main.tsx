import { Toaster } from '@/components/ui/sonner';
import ReactQueryProvider from '@/lib/react-query-provider.tsx';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <ReactQueryProvider>
      <App />
    </ReactQueryProvider>
    <Toaster />
  </BrowserRouter>
);
