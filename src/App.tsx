import { useEffect, useState } from 'react';

function Page() {
  const [path, setPath] = useState(window.location.pathname);
  useEffect(() => {
    const onPop = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  const go = (to: string) => { window.history.pushState({}, '', to); setPath(to); };

  return (
    <main style={{ fontFamily: 'system-ui', padding: 32 }}>
      <h1>Deploy demo front-end</h1>
      <p>Built with Vite. API: {import.meta.env.VITE_API_URL ?? 'not set'}</p>
      <p>You are on <code>{path}</code></p>
      <nav style={{ display: 'flex', gap: 12 }}>
        <button onClick={() => go('/')}>Home</button>
        <button onClick={() => go('/about')}>About</button>
        <button onClick={() => go('/pricing/yearly')}>Pricing</button>
      </nav>
    </main>
  );
}

export default Page;
