# noshnosh

Cook with what you've got. A free recipe web app for people on tight budgets, opened by QR code at food banks. A free community project from the Launchpad Project.

## How it fits together
- **The app** (`index.html`, `sw.js`, `manifest.webmanifest`, `icons/`, `fonts/`) is a home-screen web app. Saved recipes stay on each person's phone (localStorage). No accounts.
- **The recipe function** (`supabase/functions/cook/`) runs on Supabase (project "noshnosh"). The phone sends only its choices; the function checks them, builds the prompt (`prompts.ts`), asks Claude and sends back JSON. The Anthropic key is the Supabase secret `ANTHROPIC_API_KEY` and never appears in this repo.
- **Daily limits** live in the database (`goes` table, `take_go` function): 10 recipe goes per phone per day, 100 for the whole app. Only scrambled IDs are stored, and they're deleted after a day. Change the numbers in `LIMITS` in `index.ts`.
- **Usage stats** (`stats_daily`, `stats_people`, read them with the `stats_summary` view): counts only, kept for good, with no phone or connection IDs. Per day: people, first-time phones, recipe goes by type, recipes made, failed goes and limit hits. A phone tells the function it's new (`x-new`) until its first recipe works.
- **Test copy:** the Supabase function `cook-preview` is a copy of `cook` for trying prompt changes safely before they go live (same limits and stats). Deploy changes there first, test, then deploy to `cook`.
- **Emergency off switch:** set the Supabase secret `NOSH_OFF` to `1`.

## Seasonal
- `FESTIVE=true` in `index.html` shows the Christmas button. Set it to `false` in January.

## Changing things
Nothing goes live without Fab or Claude approving it. Suggestions welcome as GitHub issues. After changing the app, bump `VERSION` in `sw.js` so phones pick up the new version.
