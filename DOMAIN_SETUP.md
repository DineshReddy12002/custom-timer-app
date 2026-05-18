# Custom domain: www.customtimer.com

Your Vercel project **custom-timer-app** already has these domains attached:

- `customtimer.com`
- `www.customtimer.com`

They will work as soon as you **own the domain** and point DNS to Vercel.

## Important: customtimer.com is already taken

`customtimer.com` is registered by someone else (not available as a new $10 domain). To use `www.customtimer.com` you must either:

1. **Buy it from the current owner** — search “buy customtimer.com” or check [Namecheap](https://www.namecheap.com/domains/) / [GoDaddy](https://www.godaddy.com/domainsearch/find?domainToCheck=customtimer.com) for a purchase or broker price, or  
2. **Pick a similar name** you can register fresh, for example:
   - `mycustomtimer.com`
   - `customtimer.app`
   - `getcustomtimer.com`
   - `yourcustomtimer.com`

Then add that domain in [Vercel → custom-timer-app → Settings → Domains](https://vercel.com/dineshs-projects-ebc4cca5/custom-timer-app/settings/domains).

## After you own the domain — DNS setup

At your registrar (Namecheap, Cloudflare, GoDaddy, etc.), use **one** of these options:

### Option A — DNS records (keep your registrar)

| Type | Name | Value |
|------|------|--------|
| **A** | `@` (root) | `76.76.21.21` |
| **A** | `www` | `76.76.21.21` |

### Option B — Vercel nameservers (easiest)

Change nameservers to:

- `ns1.vercel-dns.com`
- `ns2.vercel-dns.com`

Vercel will manage DNS and HTTPS automatically.

DNS can take from a few minutes up to 48 hours. Vercel will email you when verification succeeds.

## Until then

Your app stays live at: **https://custom-timer-app-psi.vercel.app**
