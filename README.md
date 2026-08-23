# 🔷 SynthetixStudio — Official Agency Website

> A premium, high-performance portfolio and software agency platform engineered with Next.js, TypeScript, and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

## 🚀 Overview

The official website for **SynthetixStudio**, a software engineering and UI/UX design agency based in Kolkata, India. This application serves as a dynamic portfolio, service catalog, and client onboarding portal. It features seamless page transitions, interactive budgetary tools, and a dark/light mode optimized architecture.

## ✨ Key Features

- **Dynamic Case Studies & Services:** Utilizes Next.js App Router dynamic segments (`[slug]`) to automatically generate SEO-optimized pages for individual portfolio projects and service offerings.
- **Interactive Budget Estimator:** A custom React component allowing potential clients to calculate live project estimates and forward their scope directly via WhatsApp.
- **Serverless Contact Routing:** Integrated with Web3Forms to securely route client inquiries directly to `synthetixstudiodev@gmail.com` without a custom backend.
- **Fluid Animations:** Powered by Framer Motion for scroll-linked animations, hover states, and smooth mobile menu interactions.
- **System-Aware Theme:** Full Dark/Light mode support using `next-themes`, reacting instantly to the user's OS preferences.
- **Bespoke Branding:** Custom-coded SVG geometric logo and unified iconography system via Lucide React.

## 🛠️ Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Forms API:** Web3Forms
- **Deployment:** Vercel (Recommended)

## 📦 Getting Started

### 1. Clone the repository

```bash
git clone [https://github.com/yourusername/synthetix-studio.git](https://github.com/yourusername/synthetix-studio.git)
cd synthetix-studio
```

### 2. Install dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Setup Environment Variables

Create a `.env.local` file in the root directory and add your Web3Forms Access Key to enable the contact page functionality:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key_here
```

### 4. Run the development server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📂 Project Structure

```text
├── app/
│   ├── about/              # About page & founder story
│   ├── contact/            # Contact form (Web3Forms integrated)
│   ├── faq/                # Accordion FAQ section
│   ├── portfolio/          # Portfolio grid overview
│   │   └── [slug]/         # Dynamic case study generator
│   ├── pricing/            # Interactive budget calculator
│   ├── services/           # Services grid overview
│   │   └── [slug]/         # Dynamic service detail generator
│   ├── globals.css         # Global Tailwind layers
│   ├── layout.tsx          # Root layout, metadata & providers
│   └── page.tsx            # Main hero & landing page
├── components/
│   ├── footer.tsx          # Global footer
│   ├── navbar.tsx          # Responsive navigation & dropdowns
│   ├── theme-provider.tsx  # Dark mode context provider
│   ├── theme-toggle.tsx    # Dark/Light mode switch
│   ├── whatsapp-button.tsx # Global floating CTA
│   └── whatsapp-icon.tsx   # Custom SVG asset
├── public/
│   ├── logo.svg            # Primary brand mark & Favicon
│   └── myimage.png         # Founder portrait
├── tailwind.config.ts      # Tailwind theme configuration
└── package.json            # Project dependencies
```

## 🌐 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).

1. Push your code to a GitHub repository.
2. Import the project into your Vercel dashboard.
3. Add your `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to the Vercel Environment Variables settings.
4. Click **Deploy**.

## 📄 License & Copyright

© 2026 SynthetixStudio. All rights reserved.
Designed and engineered by SynthetixStudio.
