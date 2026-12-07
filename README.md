# Where Is Eric Now? — Vercel-ready static site

A self-contained fictional companion website for the *Grid Coordinates: Eric* series.

## Deploy on Vercel
1. Create a GitHub repository named `where-is-eric-now`.
2. Upload the contents of this folder (not the containing folder) to the repository root.
3. In Vercel, choose **Add New → Project**, import the GitHub repository, and deploy.
4. Framework preset: **Other**. Build command: leave blank. Output directory: `.` (or leave default if Vercel detects static HTML).
5. After deployment, add the custom domain `whereisericnow.com` in Vercel → Project → Settings → Domains. Follow the exact DNS records Vercel displays at your registrar.

## Notes
- This is plain HTML/CSS/JavaScript; no build step or environment variables are required.
- The map is an illustrative story map, not live GPS.
- Sighting reports are stored in the visitor's browser local storage only. They are not sent to a server.
- Replace the episode archive placeholders with your Substack post URLs when ready.
