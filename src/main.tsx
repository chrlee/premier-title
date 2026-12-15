import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';

const root = document.getElementById('root')!;
const path = location.pathname.replace(/(\/index)?\.html$|\/$/, '') || '/';
const app = <App path={path} />;

if (root.dataset.path === path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
