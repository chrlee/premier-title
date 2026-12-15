import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';

const root = document.getElementById('root')!;
const path = root.dataset.path ?? location.pathname;
const app = <App path={path} />;

if (root.dataset.path) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
