# Avalon Admin Panel & Supabase Setup

## Node.js version

- **Recommended:** Node **22+** (native WebSocket; matches current `@supabase/supabase-js`).
- **Node 20:** `npm run seed` and `grant-admin` work via the `ws` package (`lib/supabase/nodeClient.js`). You may still see a deprecation warning until you upgrade.

## 1. Create a Supabase project

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run (in order):
   - `supabase/migrations/001_admin_schema.sql`
   - `supabase/migrations/002_align_frontend_schema.sql`
   - `supabase/migrations/003_storage_catalog_media.sql` (image/PDF uploads)

See **`docs/FRONTEND_ADMIN_MAPPING.md`** for frontend ↔ admin mapping.

## 2. Environment variables

Copy `.env.example` to `.env.local` and set:

| Variable | Where to find it |
|----------|------------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Project Settings → API |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Project Settings → API (anon public) |
| `SUPABASE_SERVICE_ROLE_KEY` | Project Settings → API (**server only**, never expose to browser) |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASSWORD` | Your mail provider (Gmail App Password, etc.) — **password only in `.env.local`** |
| `SMTP_FROM`, `SMTP_FROM_NAME` | Optional; can also set in Admin → Settings |
| `RESEND_API_KEY` | Optional — if provider is set to Resend in admin |
| `MAIN_CONTACT_EMAIL` | Fallback notification address |
| `DEALER_LEAD_FALLBACK_EMAIL` | Optional inbox when a matched dealer has no email in the directory |

### SMTP (Gmail example)

In **Admin → Settings → SMTP**:

- Provider: **SMTP**
- Host: `smtp.gmail.com`, Port: `587`, SSL off
- Username: your Gmail address
- From name / from email: Avalon / `theavalonlifestyle@gmail.com`

In **`.env.local`** only:

```
SMTP_PASSWORD=your-16-char-google-app-password
```

Use **Send SMTP test** on the settings page to verify.

## 3. Create an admin user (Supabase Authentication)

1. In Supabase **Authentication → Users** → **Add user** → **Create new user**.
   - Enter the admin email and a **strong password** (or send invite).
   - Confirm the user if your project requires email confirmation.
2. Link that Auth user to the admin panel (required — login alone is not enough):

**Option A — CLI (easiest)**

```bash
npm run grant-admin -- your@email.com "Your Name"
```

**Option B — SQL**

Copy the user UUID from Authentication → Users, then run `supabase/snippets/grant_admin_user.sql` (fill in UUID and email).

3. Sign in at **`/admin/login`** with the same email and password.

If you see *“not authorized for admin access”*, the Auth user exists but `admin_profiles` is missing — run step 2 again.

Only users in `admin_profiles` can access `/admin` (middleware + RLS).

## 4. Seed entire frontend into Supabase (recommended)

From the project root (with `.env.local` configured):

```bash
npm run seed
```

This syncs **everything currently on the website** into the admin database:

- Company, email, branding, and FAQ settings (`lib/site.js`)
- All mattress **categories** and **products** (full payload from `lib/products.js`)
- Featured flags matching the home/mattresses collection order
- All **dealers** from Find a Dealer
- **Brochures & catalogues** from the Resources page
- **Stories** from Home insights, resource guides, and resource videos

Re-run `npm run seed` any time you change static frontend data and want admin to match.

### Products & categories (what gets seeded)

| Item | Count (today) | Details in admin |
|------|----------------|------------------|
| Categories | 6 filter types (excludes “All Mattresses”) | `name`, `slug`, `description`, `sort_order`, `image_url` |
| Products | 9 mattresses | Columns + **full `payload`**: price, specs, sizes, highlights, layers, badge, ratings, `image`, `layersImage`, etc. |

**Images during seed:** nothing is copied to Supabase Storage. URLs point at the **existing `public/` files** (e.g. `/products/1000276743.jpg`, `/products/layers/prince.jpg`, category thumbnails from `lib/seed/frontendSnapshot.js`). The site and admin both load those paths the same way as before.

**Later:** in Admin → Products or Categories, use **Upload to Supabase (optional)** to store files in the `catalog-media` bucket and save the returned URL. Until then, keep editing copy/specs in admin and leave image fields on `/products/…` paths.

## 5. Admin URL

- Sign in: `/admin/login`
- Console: `/admin`

## 6. Contact flow

When a customer submits **Contact** (or **Send enquiry** from Find a Dealer):

1. Submission is stored in `contact_submissions`.
2. Up to N matching dealers are saved: by GPS distance when location is shared, otherwise by city/pincode (and city mentioned in the message).
3. **Main enquiry email** receives the full message and dealer list (Admin → Settings, or `MAIN_CONTACT_EMAIL`). Optional **Sales email** gets the same copy.
4. When **Email nearest dealers** is enabled, each matched dealer with an email (or **Dealer lead fallback**) receives a lead notification. Add dealer emails in Admin → Dealers.

## 7. Security notes

- Never commit `.env.local` or the service role key.
- Use Supabase **Auth** only for admins; public forms use API routes + service role inserts.
- Rotate keys if leaked; restrict Supabase **Database** network if needed.
- Enable **Leaked password protection** and MFA for admin emails in Supabase Auth settings (recommended).
