<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Project rules
- Competition facts (team size, timings, Round 2 criteria) and the registration validation schema live in `src/lib/competition.ts`; UI reads from there so one edit updates every section. Rules are covered by `src/test/competition.test.ts`.
- The landing page is one scrolling page (`src/routes/index.tsx`) composed of section components in `src/components/apfu/`, because the brief explicitly asked for a single landing page with in-page navigation.
- Registrations are appended to the organizers' Google Sheet by the `submitRegistration` server function (`src/lib/registration.functions.ts`) via the linked Google Sheets connection; setting `GOOGLE_APPS_SCRIPT_WEBHOOK_URL` switches delivery to an Apps Script web app. Sheet ID/tab/column order live in `src/lib/sheets-config.ts` and must match the sheet's header row.
