export default function NotFound() {
  return (
    <section className="shell route-page error-page">
      <div className="error-panel">
        <p className="eyebrow"><span /> ERROR / 404</p>
        <p className="error-code" aria-hidden="true">404</p>
        <h1>Page not found.</h1>
        <p className="intro">The page you're looking for doesn't exist or may have moved.</p>
        <div className="actions"><a className="button primary" href="/">Back to home</a><a className="button secondary" href="/download">Get Pers OS</a></div>
      </div>
    </section>
  );
}
