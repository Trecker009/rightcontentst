import {StrictMode} from 'react';
import {createRoot} from 'react-dom/client';
import {Theme} from '@astryxdesign/core/theme';
import './index.css';
import {rightcontentTheme} from './themes/rightcontent/rightcontentTheme';
import {App} from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Theme theme={rightcontentTheme}>
      <App />
    </Theme>
  </StrictMode>,
);
