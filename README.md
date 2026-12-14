# LUQOM Group · Fin AI Agent demo site

The demo storefront from the partner session on 11 December 2026: one page with the shop fronts of Lampandlight
(UK and NL), Lampenwelt and Lampemesteren, the Fin Messenger, a demo menu with the ten test prompts from section 6
of the partner briefing, and a "How it works" page. Static files only: nothing to build or install. LUQOM hosts
this folder on its own infrastructure; Intercom does not host it.

## Password

Both pages open with a login form. Your Intercom team sends the password separately; it is not in these files.
The pages are stored encrypted with that password, so without it a visitor sees only the form: no shop front, no
Messenger and no test data. The browser keeps you logged in for the tab, or on the device if you tick "Remember
on this device". To change the password, ask Intercom for a new copy of the files.

## Hosting on GitHub Pages (your own GitHub organisation)

1. Create a new repository in your GitHub organisation. GitHub Pages works from a private repository on the GitHub
   Team and Enterprise plans; on the Free plan the repository has to be public. Any name will do.
2. Copy `index.html`, `how-it-works.html` and `.nojekyll` to the repository root and commit to `main`.
   `.nojekyll` is an empty hidden file that tells GitHub to publish the files as they are. If your upload skips
   hidden files, add it in the repository with Add file → Create new file.
3. In the repository: Settings → Pages → Build and deployment → Source: **Deploy from a branch** → Branch: `main`,
   folder `/ (root)` → Save.
4. After one to two minutes the site is at `https://<org>.github.io/<repo>/`.

If a repository already holds the earlier copy of this site, the one without a login, do not add these files on
top of it. Its `demo.config.js`, `persona_jwt.js` and `assets` folder are the unprotected site, and in a public
repository they stay readable in the history even after they are deleted. Delete that repository and start a new
one.

Any other static host works the same way: an internal web server, an S3 or blob static site, or
`python3 -m http.server 8787` in this folder on a laptop (then open `http://localhost:8787/`). All paths are
relative, so the site runs at a domain root or under a sub-path. The login needs `https`, or `localhost` on your
own machine: over plain `http` on any other address a browser will not decrypt the pages.

## Using it

The demo menu sits on the left; press `?` to hide or show it.

- **Use cases**: the ten briefing prompts (1A to 3D) under their three scenarios, plus three extras. Press the play
  button on a row, or its shortcut, and the site opens the right shop with a fresh Messenger session and types the
  question into a new conversation. Press Return to send it. The open row then lists the replies to click in
  order (for example the surname and postcode) and what to look for in Fin's answer.
- **Brands**: one brand at a time: where its data lives, its test customers (click a detail to copy it) and the
  use cases that run on that shop. Picking a brand also switches the shop front on screen.
- **Back office**: the "How it works" page, sign in or out as Katharina Weber, a new session, and the shortcuts.
- **Ask as** appears on Katharina Weber's questions (1B, 2A, 3B, 3D and two extras): run them as a visitor,
  or signed in to her Lampenwelt account, where Fin skips the identity question.
- Shortcuts: Alt (Option on a Mac) with `1` to `9` asks 1A to 3C, Alt with `0` types the next reply, and a
  shift-click copies a text instead of typing it.
- Every new question starts a fresh visitor session on purpose: each prompt is a different customer.
- Your own questions work too. Fin's help content is kept apart per brand by the `shop=` value in the page
  address, so ask general questions (for example "Which payment methods do you accept?") from a shop front and
  leave that value in the address.

## Visibility

The password keeps out anyone who comes across the address. It is one shared password, so treat it as a lock on
the door and not as access control: whoever has it can pass it on, and a short one can be guessed. If your
organisation is on GitHub Enterprise Cloud, also set the site to **Private** under Settings → Pages → Visibility.
Both pages carry a `noindex` tag, which asks search engines not to list them, and a bar and footer that mark
them as a demo.

Anyone who opens the site with the password can chat with the Fin agent of the evaluation workspace, using the
fictional test customers. The files contain no API secrets. The encrypted pages hold a signed identity token
for the fictional customer Katharina Weber (valid until 5 November 2027): whoever has the address and the password
can open the Messenger as her and read the test conversations held in her name. Delete the repository or switch
Pages off when the evaluation ends.

## What the page loads

- The Intercom Messenger from `https://widget.intercom.io/widget/jqz4qqo7` and the EU Messenger API at
  `https://api-iam.eu.intercom.io` (workspace `jqz4qqo7`, hosted in the EU), plus the Messenger's own scripts and
  images from Intercom's content delivery network.
- Barlow, Nunito Sans and Poppins from Google Fonts.
- Logos, photos, banners and payment icons from the brands' own sites and image servers
  (`www.lampandlight.co.uk`, `www.lampandlight.eu`, `www.lampenlicht.nl`, `cdn.lampenlicht.nl`,
  `www.lampenwelt.de`, `lw-cdn.com`, `www.lampemesteren.com`, `a.storyblok.com`). None of these are stored in this
  folder. If one cannot load, a logo falls back to a text wordmark and a photo to a grey tile.

Nothing else, and none of it before the password is entered. The order data Fin quotes comes from a mock API that
Fin calls from Intercom's side; the page never talks to it, so there is nothing to allow-list on your network.

## Good to know

- The page adds `intercomTest=true` to its own address. That is harmless.
- Everything Fin knows and does (help content, procedures, connectors, guidance, hand-off) lives in the Fin
  workspace, not in these files. The page only opens the Messenger on the right shop and types the questions.
- The workspace is Intercom's evaluation workspace for this session. If the Messenger does not appear or Fin
  stops answering, contact your Intercom team.
- Actions go to the mock API: when Fin says it has sent an invoice or an order confirmation, no e-mail goes out.
- Hand-offs go to Intercom's Salesforce test org, which you cannot see. Opening a Salesforce case creates a
  case there. A hand-off to live chat is only picked up when an Intercom colleague is online in that org, so agree
  a time with Intercom before trying it.
- The test data is fixed and dated around the session, for example delivery dates in mid-December 2026 and a
  return window until 31 December 2026. It will read as out of date over time.
- Signed in, Katharina is identified by a token inside the encrypted page. It expires on
  5 November 2027; a new one has to come from Intercom, because it is signed with a secret that stays
  with the workspace.
- The shop fronts mirror the brands' home pages as they looked on 10 December 2026, with English text. Two
  things are not on the real sites: the dark LUQOM bar at the top and the "Customer service" tiles near the bottom.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The storefront, encrypted, behind the login. `?shop=ll`, `?shop=nl`, `?shop=lw` or `?shop=lm` picks the shop front. |
| `how-it-works.html` | Architecture page, encrypted, behind the same login: conversation flow, system map, data per brand, safeguards, testing. |
| `.nojekyll` | Empty file for GitHub Pages. |
| `README.md` | This file. It does not need to be uploaded. |
