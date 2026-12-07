# Pers OS Website

## Run locally

```sh
bun install
bun run dev
```

Production preview:

```sh
bun run build
bun run start
```

Open http://localhost:3000. Internal links are root-relative, so the same site works on any host or port.

## Static deployment

The production build exports to `out/`. Deploy that directory with clean URLs and a custom 404 page. For example, on Nginx use these directives within the site's server configuration:

```nginx
location / {
    try_files $uri $uri.html $uri/ =404;
}
error_page 404 /404.html;
```

Routes: `/`, `/features`, `/about`, `/download`, `/resources`, `/license`, `/oss`, and `/builds`. Unknown routes should respond with HTTP 404 and the exported `404.html` page.

## Apache + Anubis (optional)

A reverse-proxy example is available in [deploy/apache/persos.conf](deploy/apache/persos.conf), with the matching [Anubis environment](deploy/apache/anubis.env.example). It is designed for an Apache 2.4 host, not Cloudflare Pages.

1. Build the site and deploy its `out/` folder to `/var/www/persos.top/out`.
2. Install Anubis on the same host and set its bind address to `127.0.0.1:9000` and target to `http://127.0.0.1:3001`.
3. Ensure Apache has the required modules, listens on ports 80 and 443, and has valid Let's Encrypt certificate files for `persos.top`. Install the example into the appropriate Apache configuration directory, replacing any conflicting virtual host or duplicate 3001 listener.
4. Run `apachectl configtest` before reloading Apache. Test the HTTPS site, a clean URL such as `/download`, and an unknown URL (HTTP 404).

Only ports 80 and 443 should be public. If Cloudflare proxies the domain, configure Apache's trusted proxy IP handling according to Cloudflare's official IP ranges before using the forwarded client IP for bot filtering. Do not trust arbitrary client-provided IP headers.

See the [official Anubis Apache guide](https://anubis.techaro.lol/docs/admin/environments/apache/) for installation details.

## License

The website source code is distributed under the MIT License. See [LICENSE](LICENSE). Third-party software and assets retain their own licenses.
