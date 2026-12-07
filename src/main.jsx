import { createRoot } from 'react-dom/client';
import './lanyard-mount.css';

const container = document.getElementById('lanyard-root');

function mountLanyard() {
  if (!container) return;
  import('./components/Lanyard.jsx').then(({ default: Lanyard }) => {
    if (!container.isConnected) return;
    const root = createRoot(container);
    root.render(
      <Lanyard
        position={[0, 0, 20]}
        gravity={1}
        size={0.55}
        anchor="right"
        strapWidth={0.6}
        elasticity={0.3}
        intro
      />
    );
  }).catch(error => {
    console.error('Unable to load the 3D lanyard.', error);
  });
}

if ('requestIdleCallback' in window) {
  window.requestIdleCallback(mountLanyard, { timeout: 1500 });
} else {
  window.setTimeout(mountLanyard, 0);
}