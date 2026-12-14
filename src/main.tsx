import React from 'react';
import ReactDOM from 'react-dom/client';
import { App } from './app/App';
import { ThemeProvider } from './app/providers/ThemeProvider';
import { MotionProvider } from './app/providers/MotionProvider';
import './styles/tokens.css';
import './styles/theme.css';
import './styles/global.css';
import './styles/layout.css';
import './styles/signals.css';
import './styles/motion.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <MotionProvider><App /></MotionProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
