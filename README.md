# The Prompt Exchange — Thank-You Refresh

Rebuild based on the **original recovered project**. Preserves all 13 prompt texts verbatim from `lib/items.cjs` and the existing server-side protected Vercel functions in `api/` and `lib/auth.cjs`. Only the public homepage styling/copy, link preview, and SEO files changed.

## Deploy on Vercel

1. Extract this ZIP into the repository root used by your existing `prompt.rmoddel.com` Vercel project. Deploy using Git integration or `npx vercel --prod`. No build command required.
2. **Keep existing Production environment variables** `ACCESS_CODE` and `SESSION_SECRET`; never put them in source. If deploying as a new Vercel project, set both. This preserves access-code behavior, but sessions from an older deployment persist only if `SESSION_SECRET` remains the same.
3. Confirm domain is `prompt.rmoddel.com`.
4. Test an incognito visit, correct/wrong code, prompt copy, per-tool links, signout, and mobile. The shared access code does not itself verify donations.
5. Open `https://prompt.rmoddel.com/preview.png` to test the graphic. Paste `https://prompt.rmoddel.com/?preview=20261130` into WhatsApp to test a fresh link preview. WhatsApp ultimately controls its display and caching.

## Why this version

- Visitor-facing homepage explains the appreciation gift without asking people to understand “prompts.”
- Clear donation CTA, then privately supplied access code.
- Open Graph/Twitter large-image metadata, canonical URL, structured metadata, sitemap and robots; protected items remain behind `/api/items`.
- Existing 13 tools and cookie/session/auth flow unchanged.

## Security notes

- Do not publish the access code. `SESSION_SECRET` must be strong, and existing sessions remain valid for 30 days unless rotated.
- Set a Vercel WAF/rate limit on `/api/unlock` to discourage brute force.
- `robots.txt` is advisory, not access control. The prompts are protected server-side rather than merely hidden from search crawlers.
