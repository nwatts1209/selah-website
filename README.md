# Selah Consulting Website

The public website for selahimpact.com. Next.js on Vercel. Consultation requests and blog posts live in the **Selah Portal** Supabase project.

- **Consultation requests** → `website_inquiries` table (anyone can submit; only admins can read).
- **Blog posts** → `blog_posts` table. A post shows on the site when `published` is true and `published_at` is in the past. `content_md` is Markdown. Changes appear within about 5 minutes.
- **Optional scheduler** → set `NEXT_PUBLIC_BOOKING_URL` in Vercel (Microsoft Bookings, Calendly, etc.) to add a "Pick a Time" button after someone submits the form.

Local development: copy `.env.example` to `.env.local`, then `npm install && npm run dev`.
