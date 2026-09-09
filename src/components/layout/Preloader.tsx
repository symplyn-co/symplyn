import { useLayoutEffect } from 'react';

export default function Preloader({ hidden }: { hidden: boolean }) {
  // Remove the static pre-hydration loader (in index.html) the instant this
  // component has committed to the DOM. Runs before the browser paints, so
  // there's no double-render / no visible handoff between the two loaders.
  useLayoutEffect(() => {
    const staticLoader = document.getElementById('initial-loader');
    if (staticLoader) staticLoader.remove();
  }, []);

  return (
    <div id="loader" className={hidden ? 'hidden' : ''} aria-hidden={hidden}>
      <div className="loader-inner">
        <div className="loader-logo">SYMPLYN</div>
        <div className="loader-bar">
          <span />
        </div>
        <div className="loader-text">Launching Symplyn...</div>
      </div>
    </div>
  );
}
