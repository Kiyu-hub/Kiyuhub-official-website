# Kiyuhub Official Website

## Overview
This is the public website for Kiyuhub. The main homepage is served from `index.html` and uses `styles.css` and `script.js` for styling and interactivity.

## Public Admin Access
The admin interface is intentionally separated from the public site.

- Public homepage: `index.html`
- Admin page: `/kiyuhub-admin/`
- Admin page entry file: `kiyuhub-admin/index.html`

## Admin credentials
The admin login uses secure hashed credentials in `script.js`. The actual email and password are not stored in plain text in the public source files.

## How to access admin page
1. Open the site in your browser.
2. Navigate to `/kiyuhub-admin/` (for example `http://localhost:5173/kiyuhub-admin/`).
3. Enter the authorized admin credentials.

## Updating content
The admin page allows authorized users to:
- Add new portfolio projects
- Update hero text and CTA buttons
- Edit homepage stats
- Edit about story, mission, and vision text
- Update contact email, phone, and location

## Notes
- The admin form and login page are separate from the public homepage.
- The main site does not expose login credentials.
- For local development, ensure the app is served from the project root so `/kiyuhub-admin/` resolves correctly.
