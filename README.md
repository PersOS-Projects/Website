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

## License

The website source code is distributed under the MIT License. See [LICENSE](LICENSE). Third-party software and assets retain their own licenses.
