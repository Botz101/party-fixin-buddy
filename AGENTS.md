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

- Gallery uploads use the authenticated browser Storage API and gallery insert under admin RLS, with cleanup after failed inserts, so photos never rely on local persistence.
- Public gallery reads use a publishable-client server function and Query loader; the root owns the auth-change subscription so sign-in state stays consistent.
- Event requests use the hosted Jotform iframe; accept resize messages only from its origin and frame window so embedded content fits without trusting unrelated messages. The booked-date list remains informational; Jotform handles submissions independently.
- Static website images are committed as physical files in src/assets and imported directly, so external deployments do not depend on Lovable's asset proxy; administrator uploads continue using Cloud storage.
