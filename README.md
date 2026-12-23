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

## Color palette

The primary palette is defined in [`src/index.css`](src/index.css) as reusable CSS variables.

### Core colors

| Role | Hex code | Usage |
| --- | --- | --- |
| Primary / Navy | `#142C35` | Main text, headings, header elements and dark backgrounds. |
| Secondary / Teal | `#176B68` | Buttons, links, icon backgrounds, highlights and secondary gradients. |
| Accent / Gold | `#D9B66D` | Eyebrows, links, tags and primary button accents. |
| Background / Ivory | `#F8F6F0` | Page, section and form backgrounds. |
| Secondary text / Slate | `#52636A` | Supporting text and descriptions. |
| Neutral / White | `#FFFFFF` | Cards, text on dark backgrounds and neutral surfaces. |

### Supporting colors

| Hex code | Usage |
| --- | --- |
| `#F0C678` | Lighter gold used in gradients and selected highlights. |
| `#FFDC94` | Light gold footer accent. |
| `#174E50` | Deep teal used in dashboard gradients. |
| `#49A28C` | Soft teal used in dashboard progress and gradient accents. |
| `#88D3AE` | Positive status and attendance indicator. |
| `#E8CA85` | Warm gold text accent in the dashboards. |
| `#53739A` | Blue subject/category accent. |
| `#9B762E` | Brown-gold subject/category accent. |
| `#765D85` | Purple subject/category accent. |
| `#78878B` | Muted gray-blue label accent. |
| `#899599` | Muted dashboard text and secondary labels. |
| `#F3EAD4` | Warm ivory highlight background. |
| `#FBF8F0` | Light warm panel background. |
| `#81652F` | Dark gold text used on warm-highlight panels. |
| `#A13B3B` | Form and validation error text. |
| `#A52C2C` | Dashboard warning and negative status text. |
| `#25D366` | WhatsApp brand green. |
| `#1EBE5D` | WhatsApp hover green. |

### PDF report palette

Generated sample PDF report cards use a small additional palette:

| Hex code | Usage |
| --- | --- |
| `#527078` | PDF secondary text. |
| `#F3F6F3` | PDF alternate row and panel fill. |
| `#DFE7E4` | PDF borders and dividers. |
| `#D9A441` | PDF gold accent. |
| `#A83F3F` | PDF warning and failure text. |
| `#9AA9A8` | PDF muted progress and chart line. |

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

- **Author:** Abiodun Ojo
- **Company:** PHENOMENAL SOFTWARES NIG. LTD (RC 9615166)
- **Website:** https://phenomenalproductions.com.ng
- **Date:** December 20, 2026