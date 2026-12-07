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

Set `NEXT_PUBLIC_PERSOS_RELEASE_URL` to a public release or ISO URL before building to enable the single Download button on the homepage. If it is unset, the button is disabled.

## Static deployment

The production build exports to `out/`. Deploy that directory with clean URLs and a custom 404 page. For example, on Nginx use these directives within the site's server configuration:

```nginx
location / {
    try_files $uri $uri.html $uri/ =404;
}
error_page 404 /404.html;
```

Languages: `/en` (English) and `/fa` (Persian, RTL). Both languages provide `/features`, `/about`, `/resources`, `/license`, `/oss`, and `/builds` under their language prefix. Existing unprefixed English URLs continue to work. Unknown routes should respond with HTTP 404 and the exported `404.html` page.

## Vercel bot protection

Pers OS uses a static Next.js export and can be deployed on Vercel. Apache and the native Anubis reverse proxy are not needed.

To enable a managed browser challenge before requests reach the website:

1. Open the Pers OS project in the Vercel dashboard.
2. Select Firewall → Configure.
3. Under Bot Management, open Bot Protection.
4. Start with Log to observe legitimate traffic. When ready, switch to Challenge.
5. Review and publish the firewall changes.

This protection is managed by Vercel at its edge, so it covers the deployed pages and assets without changing the app or requiring a redeployment. It cannot be enabled by a client-side CAPTCHA or merely committing a file.

If another CDN or proxy is in front of Vercel, verify that Bot Protection can see the required client signals before enabling Challenge.

See [Vercel Bot Management](https://vercel.com/docs/bot-management) and [Firewall custom rules](https://vercel.com/docs/vercel-firewall/vercel-waf/custom-rules).

## License

The website source code is distributed under the MIT License. See [LICENSE](LICENSE). Third-party software and assets retain their own licenses.
