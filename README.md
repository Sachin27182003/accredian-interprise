# README.md

## Project Setup

### Install Dependencies

Make sure you have Node.js installed, then run:

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

### View Application

Open your browser and visit:

```bash
http://localhost:3000
```

---

## 🏗️ Approach Taken

My goal was to prioritize clarity, component reusability, and scalable structure instead of hard-coding a pixel-perfect page in a single file.

### Component-Driven Architecture

I broke the UI into reusable atoms such as Button, Container, and SectionHeading, along with reusable molecules like StatCard, ResultCard, and ImageCard. This kept the main `page.tsx` clean, maintainable, and easy to scale.

### Design System Integration

Before building layouts, I configured `tailwind.config.ts` with the required brand colors and established consistent custom drop-shadows to recreate the floating card aesthetic of the original design.

### Responsive Layouts

I followed Tailwind’s mobile-first approach for responsiveness. For more complex alignments like the 7-item Domain Expertise section, I shifted from CSS Grid to Flexbox to ensure perfect desktop centering while maintaining a clean stacked layout on mobile devices.

### Performance Optimization

All major SVGs and images were implemented using Next.js `<Image />` with `fill`, `object-contain`, and `object-cover` to prevent layout shifts and ensure proper scaling across all screen sizes.

---

## 🤖 AI Usage Explanation

As required in the assignment, I used AI tools such as ChatGPT and Gemini to accelerate development and improve UI precision.

### Where AI Helped

### Boilerplate Generation

AI helped generate the initial structure for reusable functional components, Tailwind grids, and layout skeletons, which saved time on repetitive setup work.

### Complex CSS Tuning

AI assisted in creating specific layered drop-shadows such as:

```css
shadow-[0_4px_20px_rgba(0,0,0,0.06)]
```

It also helped position absolutely placed decorative elements like blue sidebars on the Methodology cards to better match the reference design.

### Layout Debugging

When flex wrapping caused alignment issues or Next.js `<Image />` components collapsed because of missing relative parent heights, AI helped debug the DOM structure and suggested the correct Tailwind utility combinations.

---

## What I Improved Manually

### Visual Parity

I iteratively refined the UI by comparing screenshots and DevTools output, adjusting border radius, spacing, padding, and layout behavior until it closely matched the reference design.

### Asset Management

I manually extracted SVGs and images from the live website, organized them inside the `public/` directory, and mapped them into reusable data arrays.

### Project Architecture

I designed the folder structure using:

```text
/components/ui
/components/sections
```

and decided which elements should be isolated into reusable components for long-term maintainability.

---

## 🔮 Improvements I Would Make With More Time

### Lead Capture Backend (Bonus Feature)

I would implement the full “Enquire Now” modal form using `react-hook-form` and `zod` for frontend validation, then connect it to a Next.js App Router API route:

```text
app/api/leads/route.ts
```

with PostgreSQL using Prisma or Drizzle ORM to store lead submissions.

### Scroll Animations

I would integrate `framer-motion` to add smooth fade-ins and subtle vertical transitions while scrolling to create a more polished and premium user experience.

### Accessibility (a11y) Improvements

I would improve accessibility by ensuring SVG icons use proper `aria-hidden` attributes, all interactive elements are keyboard accessible, and color contrast passes WCAG standards.

### Unit Testing

I would add testing using Jest and React Testing Library to validate reusable components and ensure consistent rendering across multiple prop variations.
