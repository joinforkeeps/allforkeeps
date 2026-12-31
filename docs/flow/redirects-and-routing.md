# Redirects and routing

## Local routes

- The introduction lives at `/enter-the-dungeon`.
- `/start` redirects visitors to `/enter-the-dungeon`.
- `/not-live` is a hidden, noindex landing page for offers that are not available yet.
- Keep shop, cloud storage, and community links pointed at `/not-live` until each destination is ready.
- Do not publish private app hostnames, local addresses, tunnel details, or infrastructure ports.

## Redirect the root domain to `www`

Create this in Cloudflare when the account owner is ready. This requires access to the Cloudflare dashboard; no DNS or application secrets are needed.

1. Select the `allforkeeps.com` zone.
2. Open **Rules**, then **Redirect Rules**, and choose **Create rule**.
3. Use a descriptive name such as `Root domain to www`.
4. Match requests where `http.host` equals `allforkeeps.com`.
5. Set the destination to `concat("https://www.allforkeeps.com", http.request.uri.path)`.
6. Choose a **301** redirect and preserve the query string.
7. Place the rule before any broader redirect rules, deploy it, then test the root page and a nested URL.

The hostname condition intentionally matches only the apex domain. It must not redirect requests already served from `www`.
