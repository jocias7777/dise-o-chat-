# Instructions for the bot

Chat built with Nuxt 4, Vue 3, TypeScript and pnpm. Frontend only, with mock data.

**Before creating or changing any screen, read `DISENO.md` in full and follow it.** Every module must look the same.

- Interface text is in Spanish. Code and documentation are in English.
- Use the existing pieces, icons and variables. Do not install design or icon libraries.
- For a new module, start from the template in section 7 of `DISENO.md`.
- The layout (rail, sidebar, panel) already exists: follow section 4 and never build another one.
- If a piece is missing or the guide does not cover something, ask the user; do not invent another style.
- Before saying it is done, run `pnpm revisar` and look at the screen in the browser.
- Do not modify `scripts/revisar-diseno.mjs` or `app/assets/tokens.css` without the user's permission.

Commands: `pnpm dev` (http://localhost:3055) · `pnpm revisar` · `pnpm build`
