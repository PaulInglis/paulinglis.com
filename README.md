# paulinglis.com

Personal CV / portfolio site for Paul Inglis, aimed at recruiters and hiring managers.

- **Stack:** React 19, TypeScript, Vite (static build, no server code)
- **Pages:** `/` (main site) and `/cv/` (printable A4 CV, "Save as PDF")
- **Hosting:** Hostinger shared hosting, deployed over SSH by GitHub Actions
- **Contact form:** [Web3Forms](https://web3forms.com)

## Editing content

All content lives in **[`src/data/profile.ts`](src/data/profile.ts)**: experience, skills, education,
testimonials, the availability banner and contact details. Both pages render from it.

- `availability: null` hides the banner. Set `{ headline, detail }` to show it.
- An empty `testimonials` array hides that section and its nav link.
- A role with no `highlights` shows just its title and dates.
- Year counts ("23+ years", "9+ years at Zonal") are calculated from the dates, so they stay current.

## Local development

```bash
npm ci
npm run dev        # http://localhost:5173
npm run build      # type-check + production build → dist/
npm run preview    # serve dist/ locally
npm run lint
```

To test the contact form locally, copy `.env.example` to `.env.local` and add the Web3Forms key.

## Deployment

`.github/workflows/deploy.yml`:

1. **Every push and PR:** lint, type-check and build.
2. **Push to `main`** (or a manual run): `rsync --delete` mirrors `dist/` into the
   site's `public_html` over SSH, then checks that the site returns HTTP 200.
   - The mirror deletes anything on the server that isn't in the build, except `.well-known/`,
     which SSL certificate renewal uses.
   - The job refuses to run unless `DEPLOY_PATH` ends in `public_html`.
   - If any secret is missing, the deploy step is skipped with a warning; it doesn't fail.

### One-off setup

**Repository secrets** (Settings → Secrets and variables → Actions → Secrets):

| Secret            | Where to find it (hPanel → Advanced → SSH Access)       |
| ----------------- | ------------------------------------------------------- |
| `SSH_HOST`        | IP / hostname                                           |
| `SSH_PORT`        | Port (usually `65002`)                                  |
| `SSH_USER`        | Username (e.g. `u123456789`)                            |
| `DEPLOY_PATH`     | e.g. `/home/u123456789/domains/paulinglis.com/public_html` |
| `SSH_PRIVATE_KEY` | Private half of the deploy key (see below)              |
| `SSH_KNOWN_HOSTS` | Pinned host keys: `ssh-keyscan -p 65002 <IP>`, checked against hPanel's fingerprints |

**Repository variable** (same page, Variables tab):

| Variable               | Value                    |
| ---------------------- | ------------------------ |
| `WEB3FORMS_ACCESS_KEY` | Access key from web3forms.com |

**Deploy key:** an ed25519 key pair used only for deploys. Add the public half in
hPanel → Advanced → SSH Access → SSH keys, and store the private half as `SSH_PRIVATE_KEY`.
To rotate it:

```bash
ssh-keygen -t ed25519 -C "github-actions-deploy@paulinglis.com" -N "" -f deploy_key
gh secret set SSH_PRIVATE_KEY < deploy_key   # then add deploy_key.pub in hPanel and delete both files
```

## Credits

Contact-section photo by Steve Halama on [Unsplash](https://unsplash.com/photos/Yhc7YGZlz3g).
