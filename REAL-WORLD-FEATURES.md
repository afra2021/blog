# Real Blog — Real World Experiments

This feature set is being developed on `feature/real-world-experiments` and is intentionally isolated from the current production branch until reviewed.

## Included

- **Living Background:** shared, subtle turquoise/blue ambient gradients with reduced-motion support.
- **Time-Based Homepage:** greeting and visual mood based on the visitor's local clock.
- **Random Quote:** a lightweight rotating quote card on the homepage.
- **Behind the Article:** optional author note stored in `posts.behind_the_article`, editable from the admin editor and shown only when non-empty.
- **Ambient Mode:** distraction-reduced reading mode, plus local text-size controls. It does not autoplay audio.
- **REAL / TIMELINE:** standalone timeline page with a curated project-history section and live published-article chronology.
- **THE WALL:** standalone community message wall. Signed-in submissions are inserted as hidden/pending; an administrator with `app_metadata.role = 'admin'` can approve them. Users can delete their own messages.
- **THE VOID:** standalone mystery page; the small, low-contrast `R` in the site footer is the hidden entry point.
- **REAL / UNIVERSE:** standalone experimental article constellation. It reads published posts and never changes the main blog layout.

## Supabase

The existing `posts.behind_the_article` column and `wall_messages` table are reused.

Migration applied to the connected Supabase project:
- `20261206220141_wall_message_moderation`

The migration:
- removes anonymous insert/update/delete grants on `wall_messages`;
- allows anonymous users to read only approved messages through the existing RLS policy;
- requires authenticated submissions to belong to the current user, be pending (`is_hidden = true`), and meet text-length constraints;
- retains the existing admin-only approval policy.

The admin approval UI checks `session.user.app_metadata.role === 'admin'`, matching the database policy. Do not assign this role through user-editable metadata.

## Pages and assets

- `timeline.html`
- `wall.html`
- `universe.html`
- `void.html`
- `assets/real-world.css`
- `assets/real-world.js`

The new pages use relative links and are compatible with the repository's static GitHub Pages layout.

## Verification notes

JavaScript syntax was checked for the shared script and inline scripts on the changed pages. HTML structure and expected asset references were checked through the GitHub file API. Supabase RLS policies and grants were re-read after applying the migration.

A full browser interaction pass is still recommended before merging. In particular, test The Wall with a normal account and an administrator account, and test the site at mobile widths.
