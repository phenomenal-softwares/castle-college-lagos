# Castle Royal College Website

A responsive school website and portal demonstration for Castle Royal College in Lagos, Nigeria. The project presents the college, its academic programmes and campus life, and provides sample student, staff and parent dashboard experiences.

> **Demonstration project:** Website content, portal records and dashboards use local sample data. The sign-in and enquiry forms do not authenticate users or submit information to a server. Generated report cards are clearly marked as samples and are not official school records.

## Features

- **School information:** Home, About, Academics, Admissions, Campus, News and Contact pages.
- **Admissions guidance:** Application steps, frequently asked questions and a client-side enquiry form with input validation and demo confirmation.
- **News and announcements:** Sample stories, category filters and individual story pages.
- **Campus content:** Facilities, activities and a browsable image gallery.
- **Student portal preview:** Demo sign-in and dashboard sections for student progress, subjects, timetable, notices, events, attendance, results, teachers and e-library content.
- **Staff and parent portal previews:** Sample dashboard summaries, school updates and student progress information.
- **Sample results PDFs:** Downloadable report cards generated in the browser, with sample-only watermarks, signatures and stamps.
- **Responsive interface:** Reusable page components, animated transitions, toast notifications and reduced-motion support.

## Technology

- **React 19** for the component-based interface.
- **Vite 8** for the development server and production builds.
- **React Router 7** for client-side page routing.
- **CSS Modules and CSS** for component and site styling.
- **Motion** for interface animation.

## Dependencies

### Runtime

| Package | Purpose |
| --- | --- |
| `react`, `react-dom` | Build and render the user interface. |
| `react-router-dom` | Client-side navigation and routes. |
| `motion` | Page and component animations. |
| `react-countup` | Animated statistics. |
| `react-icons` | Interface icons. |
| `react-toastify` | Demo form feedback and notifications. |
| `yet-another-react-lightbox` | Image lightbox for gallery content. |
| `pdfkit`, `qrcode` | Generate sample results PDFs and their QR codes in the browser. |

### Development

| Package | Purpose |
| --- | --- |
| `vite`, `@vitejs/plugin-react` | Local development and production bundling for React. |
| `oxlint` | JavaScript and JSX linting. |
| `@types/react`, `@types/react-dom` | React type definitions used by development tooling. |

## Requirements

- Node.js compatible with the installed Vite version.
- npm.

## Getting started

From the project directory, install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite in your browser.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Create a production build in `dist/`. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Run Oxlint on the project. |

## Project structure

```text
src/
  app/          Application routes and shared shell
  components/   Reusable interface components
  data/         Sample school, news and student content
  pages/        Website and portal pages
  styles/       Shared site styles
  utils/        Browser-side utilities, including PDF generation
public/         Static assets
```

## Prospective features

The following are potential future enhancements and are **not currently implemented**:

- Secure authentication, role-based authorization and account recovery.
- A backend and database for student, staff, parent and school records.
- Persistent admissions enquiries, contact messages and news management.
- Live grades, attendance, timetables, assignments and school announcements.
- Fee invoices, payment processing and receipts.
- Email or SMS notifications and parent–school messaging.
- A connected digital library and administrative tools for managing portal content.

Before using this project with real school or student information, connect it to an appropriately secured backend and replace all sample content and demo flows.

## Authorship

**Author:** Abiodun Ojo | **Company:** PHENOMENAL SOFTWARES NIG. LTD | **Date:** 20 December 2026
