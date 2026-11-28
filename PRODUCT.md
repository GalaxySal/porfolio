# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static site built with TypeScript, HTML and CSS. No framework, no runtime libraries, no CSS-in-JavaScript, no icon libraries. Icons and logo are hand-written SVG.
Open: TypeScript must be compiled with `tsc`. The user approved using the `typescript` package as the only added dependency (dev dependency).

## Users

Primary: employers and HR staff reviewing internship and job applications. The portfolio replaces a CV for them.
Secondary: freelance clients looking for web design work.
Languages: Turkish and English, with the same content in both.

## Product Purpose

Personal portfolio of Nazım Pala. It presents education, work experience, internship, skills, projects, hobbies and contact details using real information only.
Success (to confirm): a visitor understands the background quickly and can get in touch.

## Positioning

Open decision. The user has not defined a positioning statement yet.

## Operating Context

Deployed on Netlify or Vercel (host not finally chosen). Visitors use desktop and mobile browsers.
The user is not currently employed by a formal company. Copy must not imply a current job.

## Capabilities and Constraints

- Every section uses real content. No invented projects, testimonials, skills, dates or contact details.
- No photos. The person is represented by a hand-drawn SVG human icon.
- TypeScript: no `any`, no `as T` casts, no `outerHTML`.
- No CSS-in-JavaScript and no third-party libraries.
- Age is computed from the birth date at runtime.

## Brand Commitments

- Name: Nazım Pala.
- Header title: "Nazım Pala" with the subtitle "Kişisel portfolyo". No job title, per the user. Chosen by the assistant under the user's delegation.
- Logo: pure SVG, no icon library.
- No existing logo, palette or typography yet.

## Evidence on Hand

- Birth date: 29 November 2003. Age is 22 today and turns 23 tomorrow.
- Contact: email and phone are kept out of the repository. src/main.ts renders them from encoded values. LinkedIn https://www.linkedin.com/in/naz%C4%B1m-pala-3412452ba/. GitHub https://github.com/GalaxySal.
- Location: Aliağa, İzmir, postal code 35800.
- Education: Aliağa Mesleki ve Teknik Anadolu Lisesi, 2022 (Büro Yönetimi Alanı, Yönetici Sekreterliği dalı). Helvacı Ortaokulu, 2018. Helvacı İlkokulu, 2014.
- Work experience:
  - KFC, Ekip Üyeliği, November 2023 to January 2024 (3 months). Restaurant cleaning duties.
  - Teknokon Servis ve Bakım (now Bilfinger Türkiye), Kalite Kontrol Raporlama Memurluğu, 30 April 2024 to 30 July 2025 (1 year 3 months).
- Internship: high school internship (lise stajı), 2022, 9 months, at Aliağa Belediyesi Nadir Nadi Kütüphanesi. Exact months not provided.
- Skills and tools: English; Adobe Photoshop; Adobe Illustrator; Visual Studio Code; Microsoft Office (Excel, Word); Canva.
- Projects from the user's own GitHub (forks excluded):
  - Okey Oyunu, https://github.com/GalaxySal/okey-game. Turkish classic Okey in TypeScript. 106 tiles, one human and three AI players. Web build in React 19, desktop build in Tauri 2. Turkish and English. MIT. Version 1.0.0.
  - Kern, https://github.com/GalaxySal/Kern. Lightweight code editor built with Rust, Tauri 2 and Monaco Editor. Command palette (Ctrl+P) with fuzzy file search and content search, integrated terminal, Tailwind v4 IntelliSense. Frontend in vanilla JavaScript. MIT.
  - Lumina, https://github.com/GalaxySal/Lumina. Desktop web browser written in Rust on the Servo engine. Early stage, Linux only. Tabs, settings, Turkish and English. MPL-2.0.
  - Whisper-Weather, https://github.com/GalaxySal/Whisper-Weather. Weather app built with Tauri and TypeScript. Real-time weather, Turkish and English, analytics dashboard. MIT.
- Hobbies: playing games, listening to music, software development, football.
- Absent, must not be fabricated: photo.

## Product Principles

- Real information only: every fact traces back to the user's own data. Missing items are left out, never invented.
- One portfolio, two readers: employers and clients both find education, experience, projects and contact details quickly.
- Turkish is the primary language; English mirrors the same facts.
