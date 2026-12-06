import { createRoot } from 'react-dom/client';
import './lanyard-mount.css';
import Lanyard from "./components/Lanyard.jsx";

const container = document.getElementById('lanyard-root');

if (container) {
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
}