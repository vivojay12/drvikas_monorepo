# Client Simulation: Rejection Risks Fixed

1. **Risk: fabricated testimonials or review copy.**  
   Fixed by using only public review signals and linking each card to its external profile.

2. **Risk: fake or placeholder doctor/patient imagery.**  
   Fixed by omitting unverifiable human images and using institutional layout, icons, typography, and verified content instead.

3. **Risk: startup-style visual treatment.**  
   Fixed by using deep blues, greys, muted green accents, solid surfaces, restrained shadows, and radius capped at 10px.

4. **Risk: card-heavy template homepage.**  
   Fixed by mixing row lists, split profile sections, a location table, timeline content, and text-led detail pages.

5. **Risk: broken navigation and service discovery.**  
   Fixed by supporting homepage navigation, service index, service detail routes, legacy service paths, article routes, locations, reviews, and contact.

6. **Risk: inquiry form looks decorative but does not work.**  
   Fixed by wiring the form to `POST /api/inquiries`, with Firestore-ready persistence and local JSONL fallback.

7. **Risk: production services block local startup.**  
   Fixed by making Firestore and Cloudinary graceful locally while allowing `REQUIRE_PRODUCTION_ENV=true` to enforce critical variables in production.
