# Urban Bloom - Version History

## Version 1.0.0 (Current - Stable)
**Release Date:** December 2024

### Features
- ✅ Modern single-page scroll experience with liquid glassmorphism header
- ✅ Smooth scroll animations with Framer Motion
- ✅ Responsive design (mobile-first)
- ✅ Events calendar page with Supabase integration
- ✅ Next event display on landing page (with placeholder)
- ✅ Contact form (sends to info@urban-bloom.co.za)
- ✅ Feedback form (sends to info@urban-bloom.co.za)
- ✅ Facebook feed integration
- ✅ WhatsApp button
- ✅ Location section with Google Maps
- ✅ Glassmorphism UI design throughout
- ✅ Supabase environment variable setup (server-side injection)
- ✅ Event inquiry system

### Technical Stack
- Next.js 16.1.1 (App Router)
- TypeScript
- Tailwind CSS 3.4
- Framer Motion
- Supabase (authentication & database)
- Lucide React icons

### Known Issues
- Email forms currently log to console (require email service integration)
- Environment variables injected via script tag (workaround for Turbopack)

---

## Version 1.1.0 (Planned)
**Status:** In Development

### Planned Features
- TBD

---

## How to Create a New Version

1. **Update package.json version**
2. **Add entry to VERSION.md** with changes
3. **Create backup** (if no git):
   - Copy entire project folder
   - Name it `UrbanBloom-v1.0.0-backup`
4. **Continue development** on current folder



