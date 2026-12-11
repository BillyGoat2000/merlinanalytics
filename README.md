# Merlin Analytics Group

A responsive, dependency-free marketing site with an original SVG identity. Source: https://github.com/BillyGoat2000/merlinanalytics. Configured for Vercel deployment.

## Local development

Run `npm run dev`, then visit http://localhost:3000. Node.js 20 or later is required. No dependency installation is necessary.

## Build and deployment

Run `npm run build` to generate `dist/`. Import BillyGoat2000/merlinanalytics into Vercel. The included `vercel.json` sets the build command and output directory. Use the Other framework preset if prompted. Connect the production domain in Vercel after deployment.

## Contact

The inquiry form opens the visitor’s email application with a prepared message to sales@merlinanalyticsgroup.com. It does not submit to a server or claim that a message was delivered. A server-side email integration can be added later if desired. No form data is stored by this site.

## Brand assets

- `assets/merlin-mark.svg`: scalable falcon-wing M symbol and favicon.
- `assets/merlin-logo.svg`: horizontal logo on transparent background.
- Colors: navy `#102441`, blue `#3166FF`, ice blue `#8EB6FF`.
- Website typography: Manrope and DM Sans, loaded through Google Fonts with system fallbacks.

The logo symbol is original vector artwork. The hero illustration extends that symbol into a layered architectural form. Service descriptions are proposed marketing copy; there are no invented customer testimonials, certifications, or performance statistics.

## Security copy

The security section states the company’s secure-development approach using applicable NIST SP 800-53 controls and OWASP ASVS guidance. It lists common controls, tailored by engagement, and optional FedRAMP readiness support. It does not claim independent certification or an agency ATO. This marketing site itself has no login, database, or server-side inquiry processing; the controls list describes client delivery practices rather than features implemented in this static page.

References reviewed December 11, 2026:
- https://csrc.nist.gov/pubs/sp/800/53/r5/upd1/final
- https://owasp.org/www-project-application-security-verification-standard/
- https://www.fedramp.gov/2026/agencies/use/
