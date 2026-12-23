// Rendered on the server for every request, so the time below is fresh each time.
export const dynamic = 'force-dynamic';

export default function Home() {
  const renderedAt = new Date().toISOString();

  return (
    <main>
      <h1>Your Next.js app is running</h1>
      <p>
        This page was rendered on the server at <code>{renderedAt}</code>.
        Edit <code>app/page.js</code> and deploy again to change it.
      </p>
      <ul>
        <li><a href="/api/hello">/api/hello</a>: a JSON route</li>
        <li><a href="/health">/health</a>: the health check Dmaap waits for</li>
      </ul>
      <p className="small">
        Hosted on <a href="https://dmaap.com">Dmaap</a>.
        Docs: <a href="https://app.dmaap.com/docs">app.dmaap.com/docs</a>
      </p>
    </main>
  );
}
