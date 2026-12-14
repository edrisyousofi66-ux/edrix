# EDRIX — ENTER A NEW WORLD

A playable browser-based 3D island prototype built with React, TypeScript, Three.js and React Three Fiber.

## Included in this first build
- Procedural 3D island with trees, mountain, coast, bridge-like structures and landmark tower.
- Drivable car: WASD / arrow keys, Space brake, Shift boost.
- Third-person, first-person-style and cinematic follow camera modes.
- Five collectible crystals, mission progress and local save via localStorage.
- Day/night toggle and visual weather modes (Sunny, Rain, Fog, Snow).
- HUD, mini-map, world map panel, pause screen and settings.
- Responsive desktop/mobile UI. Touch drive controls are not yet implemented; mobile currently supports touch UI and camera/world viewing.
- Optional Supabase Realtime Presence integration. Without credentials, the app clearly reports that online service is not configured and does not invent an online count.
- Netlify configuration and `.env.example`.

## Run locally
1. Install Node.js 20 or newer.
2. In this folder run `npm install`.
3. Run `npm run dev` and open the local URL shown by Vite.
4. Run `npm run build` to create `dist/` for deployment.

## Supabase presence setup
Create a Supabase project, copy its Project URL and anon/public key into a local `.env` file using the names in `.env.example`. The app uses a Realtime Presence channel named `edrix-world`. Do not put a service-role key in the frontend. Presence counts represent active channel presences, not authenticated unique people; the app uses a per-tab key in this prototype.

## Deploy to Netlify
Connect the repository to Netlify. Build command: `npm run build`; publish directory: `dist`. Add the two `VITE_SUPABASE_*` environment variables in Netlify if online presence is desired.

## Known prototype limitations
- This is the first playable foundation, not the full 26-part production specification.
- The island and vehicle are procedural placeholder art, not high-detail authored assets.
- Collision handling is limited to island bounds; no full rigid-body physics yet.
- Camera modes are follow-camera variants; first-person is not a fully modeled cockpit.
- Rain/snow are currently lightweight atmospheric approximations, not particle systems.
- No account authentication, cloud save, durable visit analytics, multiplayer avatars, or backend mission validation yet.
- Mobile touch driving controls are not yet implemented.
- No automated test suite has been added. Build and device testing must be run in a Node-enabled environment.
