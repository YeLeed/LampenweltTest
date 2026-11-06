Lampenwelt.de demo shop for the Fin evaluation. Static files only, nothing to build or install. Lampenwelt hosts this folder on its own infrastructure; Intercom does not host it.

## Hosting on GitHub Pages (Lampenwelt's GitHub)

1. Create a new **private** repository in the Lampenwelt GitHub organisation (any name; an unguessable one is better, see the visibility note below).
2. Copy the contents of this folder to the repository root, so `index.html`, `persona_jwt.js` and `.nojekyll` sit at the top level. Commit to `main`.
3. In the repository: Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
4. Wait one to two minutes. The site is at `https://<org>.github.io/<repo>/`. Open it; the demo guide on the left lists the questions to try, grouped by what they show. Press `?` to hide or show it.
5. The guide switches the visitor between **Logged out** (anonymous, Fin asks for order number and e-mail) and **Logged in** (the persona Katharina Weber, Fin already knows her orders), and the whole page between **Deutsch** and **English**. Each switch reloads the page, which is how a real shop behaves on login.

Visibility: a GitHub Pages site is reachable by anyone with the URL, even from a private repository, unless the organisation is on GitHub Enterprise Cloud and the site is set to **Private** under Settings → Pages → Visibility. Use that setting if available. The files contain no passwords or API secrets, but `persona_jwt.js` holds a signed identity token for the demo persona (valid until 5 November 2027): anyone who finds the URL can open the Messenger as Katharina Weber and create conversations in the evaluation workspace. Delete the repository or disable Pages when the evaluation ends.

Other static hosts work the same way (an internal nginx `root`, an S3 or blob static site, or `python3 -m http.server 8787` on a laptop). All paths are relative, so the site works at the domain root or under a sub-path.

## What the page calls out to

- The Intercom Messenger script from `https://widget.intercom.io/widget/jqz4qqo7` and the EU Messenger API at `https://api-iam.eu.intercom.io` (workspace jqz4qqo7, hosted in the EU).
- Google Fonts (Poppins, Inter) and the Lampenwelt logo from `www.lampenwelt.de`. If the logo cannot load, a text wordmark is shown instead.

Nothing else. The order data Fin quotes comes from a mock order API that Fin calls server-side; the page never talks to it, so there is nothing to allow-list on the Lampenwelt side.

## Caveats for the hosted copy

- The page adds `?intercomTest=true` to its own URL. That is harmless and can be ignored.
- Logged in, the persona is identified by the signed token in `persona_jwt.js`. Without that file the page still works, but Fin treats Katharina as unverified and asks for order number and e-mail like an anonymous visitor. A fresh token after 5 November 2027 has to come from Intercom; it is signed with a secret that stays with the workspace.
- Fin's help-centre content, the order-status procedure, the data connectors, the guidance rules and the hand-off live in the jqz4qqo7 workspace, not in these files; the page only opens the Messenger with the right identity and language and pre-fills the questions.
- Hand-offs go to Intercom's demo Salesforce org, which Lampenwelt cannot see. A hand-off that creates a case always works. A hand-off to a live agent needs an Intercom colleague online in that org and times out after about three minutes otherwise, with "We weren't able to hand you over to the team"; start a new conversation and try again, or agree a time with Intercom before testing that path.
- The test data is fixed: four orders for Katharina Weber (100485902 processing, 100482137 shipped with DHL, 100479655 delivered to a neighbour, 100476310 split with one parcel overdue). Dates in the mock are anchored to early November 2026 and will read as stale over time.
