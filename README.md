# Trimarga · Next.js App Router

Use Node.js 22.13+ or Node.js 24 and npm. Open this folder in your editor. Run these commands from the directory containing package.json.

```sh
npm ci
npm run dev
```

Open http://localhost:3000. For local production testing run `npm test`, `npm run build` and `npm start`. Run one server at a time. This app requires a Next.js runtime for work filters and the enquiry API.

## How to edit the site

- src/app/layout.jsx mounts Navbar, Footer, the social links, the floating consultation drawer and page effects once. Routes use Next.js folders. To add /insights, create src/app/insights/page.jsx and add its link in src/data/site.js.
- src/screens contains the composition of each page. HomePage.jsx defines section order. Use src/components for reusable UI. Interactive components have a client boundary. Static content can render on the server.
- src/components/Navbar.jsx and src/hooks/useAutoHideNavbar.js handle responsive navigation and scroll direction. src/data/navigation.js supplies menu groups and footer services. src/siteConfig.js supplies business links.
- src/components/Hero.jsx sets the homepage width to 92% up to 1600px, and 90% on small screens. src/components/PageContainer.jsx controls the remaining content width.
- src/components/CardSwap.jsx, CircularGallery.jsx, ScrollRail.jsx and MediaPreview.jsx can be reused separately. ScrollRail accepts a title, child buttons and a positive pace. A higher pace requires more vertical scrolling. The default is 1.3. Reduced motion and short screens support manual horizontal scrolling.
- src/components/ConsultationForm.tsx is used on Contact and inside FloatingContact.tsx. The selected date is a request, not a booking. StartProject.jsx opens the same drawer.
- Tailwind classes live in the components. src/app/globals.css loads shared styles and Tailwind. src/styles holds shared typography, compound states, form container queries and custom art and animation rules. Use the shared button and container styles to keep spacing consistent.
- src/services.json defines active services. src/copy.json stores editorial copy. src/app/services/[slug] and src/app/work/[slug] build the dynamic details. src/routes/metadata.js provides metadata and sitemap entries.
- Edit private/projects.json and media-source, then restart the dev server. scripts/prepare.mjs regenerates src/catalog.json and public/work-assets before dev and build. Keep sensitive information out of project descriptions and media.
- src/app/api/enquiry/route.js receives POST requests. src/server/enquiry.js validates and contacts the providers. Copy .env.example to .env.local for local credentials. The public Turnstile key is NEXT_PUBLIC_TURNSTILE_SITE_KEY. Restart after changing environment variables.
- Review mode is the default. The contact page uses trimarga.business@gmail.com while the footer uses contact@triopathcareers.com. Confirm both with the owner.
- The ZIP excludes node_modules and .next. npm ci restores packages from package-lock.json.
## Before publication

1. Check REVIEW.md with the owner. For each cleared project set approved to true only after checking all associated media, dates, rights, description and external links. Unapproved projects drop out of release. Leave unverified metrics empty. Confirm current service scope. No internal rate card is published.
2. Enter the confirmed HTTPS origin without trailing slash, company name, full privacy policy, terms and consent wording in private/approval.json. Verify contact channels and social links. Confirm media rights and set the approval flags only after sign-off.
3. Configure a protected Vercel preview with the project root at trimarga, the Next.js preset and build command npm run build. Leave the output directory at its default. Keep the source repository private. Never serve the project root as static content.
4. Create a dedicated Supabase project, run private/enquiries.sql and set DB_URL to its HTTPS project origin. Use the server-only service_role JWT for DB_KEY. Restrict database access and agree retention and deletion procedures. Set up Turnstile for the actual preview and production hosts. Set a verified Resend sender and approved inbox. Configure .env.example keys in the host environment. Only the Turnstile site key is public.
5. Test /api/enquiry on a protected deployment with test data. Verify invalid input and rejected CAPTCHA, a saved row, inbox delivery and recovery from provider failure. If email fails after saving, check the database before asking anyone to resubmit. Configure host rate limits. Automated tests simulate the providers.
6. Set RELEASE=yes for a final protected build with the real domain. Review rendered routes, redirects, mobile menus, video playback, keyboard navigation, focus, analytics consent if applicable and social previews. Run Lighthouse on the hosted site and test real phones. Verify sitemap.xml and robots.txt. Move to production only after approval. Keep the last working deployment available for rollback.
