# WinApps Store

## Project Purpose

The AppStore Platform is a user-centric web application designed to allow users to discover, install, and review mobile applications tailored to their interests. It features trending apps, categorized browsing, and user reviews, promoting engagement and simplifying app management. The platform ensures a seamless experience across devices with a responsive design and secure authentication.

## Live URL

AppStore Live Demo

## npm Packages Used

- "firebase": "^11.6.1",
- "react": "^19.0.0",
- "react-dom": "^19.0.0",
- "react-hot-toast": "^2.5.2",
- "react-icons": "^5.5.0",
- "react-router": "^7.5.3",
- "swiper": "^11.2.6",
- "tailwindcss": "^4.1.5"

## Key Features

- Responsive Design: Fully responsive layout for mobile, tablet, and desktop devices.

- Dynamic Navigation: Navbar with AppStore logo, "Apps" and "My Profile" routes, active route highlighting, and user-specific content (profile image/logout for logged-in users, login button for guests).

- Main Sections:

  Apps Page:

  Rotating slider with 3+ promotional/new app slides.

  Trending Apps section displaying 4+ top-rated apps in card format.

  Three category sections (e.g., Productivity, Gaming, Education) showing apps in card format with thumbnail, name, rating, and downloads.

  Extra section: "Editor's Picks" showcasing curated apps.

- App Details Page (Protected):

  Displays app details (name, developer, thumbnail, banner, downloads, category, rating, description, features, reviews).

  Install/Uninstall button toggle (prevents review submission without prior installation).

  Review submission form with text comment and 1-5 star rating, displayed instantly (non-persistent after refresh).

- Authentication:

  Email/password-based login and registration with Google login option.

  Registration enforces password rules (uppercase, lowercase, minimum 6 characters).

  Forgot Password feature (without email verification, as per update).

  Persistent user info on navbar using Firebase's onAuthStateChanged.

- My Profile (Protected): Displays user info (name, email, photoURL) with a form to update name and photoURL via Firebase's updateProfile().

  Extra Route: "Developer Hub" with resources for app developers (guides, APIs, submission process).

  404 Page: Custom not found page for invalid routes.

  Footer: Includes links to Terms of Service, Privacy Policy, Developer Resources, and social media.

- Dynamic Titles: Page-specific titles for SEO and user experience.

- Error Handling: Toast/sweet alert notifications for success (e.g., login, review submission) and error messages (e.g., invalid password).

- Single-Page Application: No errors on route reloads, with Firebase authorized domains configured for hosting.
