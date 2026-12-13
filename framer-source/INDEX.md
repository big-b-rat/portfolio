# Framer project source — offline copy

Retrieved read-only via the Framer MCP plugin on 2026-12-13. XML is verbatim tool output with the leading `Node xml:` line (and, for variant/breakpoint nodes, the preceding "replica node" WARNING line) stripped. Code files are verbatim `content` from readCodeFile.

## Important caveats (read first)
1. **Flattened XML / missing text.** Only `pages/index.desktop.xml` came back as a nested tree with text. The about, home and page outputs (and every component) came back *flattened*: every layer at top level with absolute positions and **empty text nodes**. Re-querying the page's Desktop node (`about` SIIfn4ILb, `page` OPw2jtEce) and a sub-frame (PLSox4f6h) and individual text nodes (ZmUtKqTX0, z7SQc3P6Y) returned the same flat/empty data, so text content is **not retrievable through this MCP**. The only literal text captured: "WORK" (index), plus text passed as props (Rayo02Hero captions/tags, FAQs Q&A, Passwordle title). Layer names (e.g. `BhavikaRathore`, `UxDesigner`, `ContactNow`, `ReasonsWhyYouShouldHireMe`) hint at the original text. Use the live site to recover copy.
2. **Breakpoints and variants contain only the root frame.** getNodeXml on non-primary breakpoint/variant nodes returns just that node's own attributes (no children), identical to the stub already in the parent output. All 7 breakpoint files were fetched directly. For component variants, 2 were fetched directly (Project-Preview Tacobell xjahW5svu, Animation-loader Variant2 D1nh1aE94) and matched the parent stub byte-for-byte; the other 114 variant files were extracted from the parent component's output instead of 114 more identical calls. Responsive/variant differences beyond root size/colour/link are therefore unknown.
3. **No prop type docs.** getComponentInsertUrlAndTypes returned only insert URL + import statement for all 24 components; `components/_props.md` adds props observed on instances.
4. **Rayo02Hero loads external CSS/JS at runtime** from files.catbox.moe (+ Google Fonts IBM Plex Mono) — those files are not in this copy; URLs are in asset-urls.txt. The hero's marquee text "making things click" is hardcoded in code/Rayo02Hero.tsx.
5. `pages/_about-raw.json` pre-existed in the folder (not written by this export).
6. Fonts referenced: Nohemi (custom upload, CUSTOMV2), IBM Plex Mono, IBM Plex Sans, Poppins, Vujahday Script, Inter / Inter Display. Project color styles: /Colors/White, Black, Text, Card, Selected, Deselected; text styles: /Text Styles/Heading 1, 4, 6, Body 2 (style values not exported).

## Page map

### `/` index (augiA20Il) — nested, 1200px Desktop + Tablet 774 / Phone 615 / Iphones 390 (stubs)
1. Fixed full-viewport grain overlay — **BetterGrain** (opacity 0.07).
2. **Animation loader** (YBRYxc3TW) intro, absolute 100vh (Counter 0→100 + "Bhavika Rathore").
3. **Nav Bar** (sticky, Variant1): name "Bhavika Rathore", **page nav** (About /about, Work, Home, Contact), **Contact Button** ("Contact now", mailto).
4. **Rayo02Hero** (code): caption "Hey! I'm Bhavika " / "Product designer and note collector figuring out how to make everything work better"; marquee "making things click" + centre image; tags PART DESIGNER, PART DETECTIVE / OBSERVE, LEARN, ITERATE, CREATE; "Scroll to see"; 8 scroll images; revealDelay 1750ms.
5. Three-column section (Desktop22):
   - **Left Bar** (sticky): about box, Work tags, **View my resume** (Drive link), **Passwordle** game ("TYPE TO PLAY WORDLE", word "Buyer"), **FAQs** accordion (3 Q&A, see _props.md).
   - Centre (52%): "WORK" label, 6 × **Project Preview** — Stylforge, Taco Bell, IIT/VLE Playbook, Suave, DOD (doddtu-studentportfolio.framer.website), Vihaan — each linking to a Figma prototype; each has a **See More Button**; then **View More** (Behance).
   - **Frame 865** (sticky right): "Work" label + 3 image tiles.
6. **Contact Grid**: board with grid lines and rotated "CardFeedback" cards (each in ParallaxFloating) containing headings, forms, **Button 2**, **LinkedIn / behance / email** buttons, two **FollowEyes**; bottom bar with copyright, social icon links (LinkedIn, Behance, Mail, Resume).
7. Off-canvas **Cursor** instance (BlueCursor) — custom cursor.

### `/about` (ZobwpGQ_P) — flattened, no text; Desktop 1365px + Desktop2 1200 / Tablet / Phone / Iphones (stubs)
BetterGrain overlay → **Nav Bar** (Variant4) → 700px three-column band: left column (FAQ text block, **View my resume** ×2 variants, one linking /home); centre 694px collage: an ID-card (red frame, photo, "Bhavika Rathore", role "UX Designer", "Believes in: unicorns that sting/bite", "Education: Bachelor of Design, Interaction Design", "Top tools" + 5 tool icons, script signature "Bhavika Rathore"), surrounded by **ParallaxFloating** line vectors, "Stamp" tag labels and photos — the whole collage appears twice (two positional copies); right column: 3 image tiles → **Contact Grid** → a stray screenshot layer.

### `/home` (PMMzTzuRr) — draft, flattened
Near-copy of index (BetterGrain, Nav Bar, Rayo02Hero with revealDelay 0 and different img2, Left Bar, 5 Project Previews, View More, Frame 865, Contact Grid) plus overlay frames with placeholder text layer "Hbnbjnbjnk" in ParallaxFloating.

### `/page` (qly19STC_) — draft, flattened
Nav Bar; left column with circles + "Reasons why you should hire me" FAQ rows + View my resume; **stack** component (FS8lllaZx: Work label, 3 Project Previews, View More, 3 grey placeholders).

### `/page-3` (sMt1lXDyr) — draft, flattened
Overlay frame + "Hbnbjnbjnk" in ParallaxFloating; Nav Bar; Rayo02Hero with the template's default copy ("Powering next gen projects." / "No creative limits.", Innovations/Creativity…); **ScrollingArrow**.

## Components not on any live page
faq (VR2i7O0oN), Accordion/Expand Icon (used only via each other), loader (D6I_2S3h1), Button (d0V_F1t4s), Animation loader 2 (HymzZ8Lhx). Code files not placed on pages: ImageToASCII, CardStack; overrides Examples.tsx, Line.tsx, Scroll.tsx (no override usage is visible in the XML).

## Could not retrieve
- Text content of nearly all text layers (see caveat 1).
- Children of breakpoint/variant frames (only root attributes exist in the MCP output).
- Prop type docs for design components (tool returned none).
- Source of marketplace components (see components/_external.md) and Rayo02Hero's external catbox CSS/JS.
- Color/text style definitions and CMS (not in scope of the requested calls).

## Files
- asset-urls.txt
- code/Examples.tsx
- code/Line.tsx
- code/Passwordle.tsx
- code/Rayo02Hero.tsx
- code/Scroll.tsx
- code/Workshop/CardStack.tsx
- code/Workshop/FollowEyes.tsx
- code/Workshop/ImageToASCII.tsx
- components/Accordion.opened.xml
- components/Accordion.xml
- components/Animation-loader-2.variant2.xml
- components/Animation-loader-2.variant3.xml
- components/Animation-loader-2.xml
- components/Animation-loader.variant2.xml
- components/Animation-loader.variant3.xml
- components/Animation-loader.xml
- components/Button-2.default.QvTEYURxD.xml
- components/Button-2.default.eT8e_JSSS.xml
- components/Button-2.disabled.xml
- components/Button-2.error.xml
- components/Button-2.loading.xml
- components/Button-2.success.xml
- components/Button-2.xml
- components/Button.default.IRlfN0i0S.xml
- components/Button.default.jh9v0YNhq.xml
- components/Button.disabled.xml
- components/Button.error.xml
- components/Button.loading.xml
- components/Button.success.xml
- components/Button.xml
- components/Contact-Button.variant1.QzvIvvCC8.xml
- components/Contact-Button.variant1.f3eyUuwAF.xml
- components/Contact-Button.variant2.xml
- components/Contact-Button.variant3.xml
- components/Contact-Button.xml
- components/Contact-Grid.mobile.xml
- components/Contact-Grid.tab.xml
- components/Contact-Grid.variant4.xml
- components/Contact-Grid.xml
- components/Cursor.bluehover.xml
- components/Cursor.greencursor.xml
- components/Cursor.greenhover.xml
- components/Cursor.redcursor.xml
- components/Cursor.redhover.xml
- components/Cursor.xml
- components/Cursor.yellowcursor.xml
- components/Cursor.yellowhover.xml
- components/Expand-Icon.variant1.xml
- components/Expand-Icon.variant2.GgpjTx15G.xml
- components/Expand-Icon.variant2.f4cEI2HHe.xml
- components/Expand-Icon.xml
- components/FAQs.question1opened.xml
- components/FAQs.question2opened.xml
- components/FAQs.question3opened.xml
- components/FAQs.question4opened.xml
- components/FAQs.question5opened.xml
- components/FAQs.question6opened.xml
- components/FAQs.xml
- components/Frame-865.variant2.xml
- components/Frame-865.variant3.xml
- components/Frame-865.variant4.xml
- components/Frame-865.variant5.xml
- components/Frame-865.variant6.xml
- components/Frame-865.variant7.xml
- components/Frame-865.xml
- components/Left-Bar.variant2.xml
- components/Left-Bar.xml
- components/LinkedIn.variant1.xml
- components/LinkedIn.xml
- components/Nav-Bar.variant2.xml
- components/Nav-Bar.variant3.xml
- components/Nav-Bar.variant4.xml
- components/Nav-Bar.xml
- components/Project-Preview.dod.E1uIkBcI9.xml
- components/Project-Preview.dod.VnUrIGGDK.xml
- components/Project-Preview.dod.faob1MDp7.xml
- components/Project-Preview.iit.GZhxfWCYR.xml
- components/Project-Preview.iit.NiMhxelYf.xml
- components/Project-Preview.iit.YIJsJvPvP.xml
- components/Project-Preview.stylforge.F6vvTep9k.xml
- components/Project-Preview.stylforge.i1PE7kyv8.xml
- components/Project-Preview.suave.D9v0UbJYZ.xml
- components/Project-Preview.suave.PW64K9Zli.xml
- components/Project-Preview.suave.mEFsRJ4Rg.xml
- components/Project-Preview.tacobell.a0m6iHb2p.xml
- components/Project-Preview.tacobell.fjSjgJNsU.xml
- components/Project-Preview.tacobell.xjahW5svu.xml
- components/Project-Preview.vihaan.xml
- components/Project-Preview.vihaantab.xml
- components/Project-Preview.womano.BwKEu_iok.xml
- components/Project-Preview.womano.juWqQ0UPs.xml
- components/Project-Preview.womano.qBQvHwrKV.xml
- components/Project-Preview.womantab.xml
- components/Project-Preview.xml
- components/See-More-Button.suave.I7cvO3hYs.xml
- components/See-More-Button.suave.pABZqN1BQ.xml
- components/See-More-Button.variant1.xml
- components/See-More-Button.variant2.GB4_7aXKP.xml
- components/See-More-Button.variant2.aomZRWqW2.xml
- components/See-More-Button.variant3.xml
- components/See-More-Button.variant4.xml
- components/See-More-Button.variant6.lilYPBW87.xml
- components/See-More-Button.variant6.yHTJI6Eur.xml
- components/See-More-Button.variant7.E3rdboKDd.xml
- components/See-More-Button.variant7.UTeENI0wg.xml
- components/See-More-Button.vle.ozuN_MiF3.xml
- components/See-More-Button.vle.pF6j1619u.xml
- components/See-More-Button.xml
- components/View-More.variant1.xml
- components/View-More.xml
- components/View-my-resume.variant1.F1fz7lZx9.xml
- components/View-my-resume.variant1.YVT607xpo.xml
- components/View-my-resume.variant2.hJxaXWkMn.xml
- components/View-my-resume.variant2.uMHjq5J43.xml
- components/View-my-resume.variant3.CrhRIknLd.xml
- components/View-my-resume.variant3.uXON9mXoe.xml
- components/View-my-resume.xml
- components/_external.md
- components/_props.md
- components/behance.variant1.xml
- components/behance.xml
- components/email.variant1.xml
- components/email.xml
- components/faq.variant1.xml
- components/faq.xml
- components/loader.desktop2.xml
- components/loader.desktop3.xml
- components/loader.desktop4.xml
- components/loader.phone1.xml
- components/loader.phone2.xml
- components/loader.phone3.xml
- components/loader.phone4.xml
- components/loader.variant9.xml
- components/loader.xml
- components/page-nav.about.KiXAP56gt.xml
- components/page-nav.about.TCuFflSLY.xml
- components/page-nav.contact.cwn8UOFn1.xml
- components/page-nav.contact.fWH9V3Kn5.xml
- components/page-nav.contact.jFYI4DOWD.xml
- components/page-nav.home.DcjnaJ9Uu.xml
- components/page-nav.home.EmhUpKu7g.xml
- components/page-nav.home.Ud_Ci0diE.xml
- components/page-nav.variant5.mSeSjuESZ.xml
- components/page-nav.variant5.pwGHZ_czO.xml
- components/page-nav.variant5.rQMh7BBUi.xml
- components/page-nav.work.IaKX6dYxx.xml
- components/page-nav.work.XnIFmMo3s.xml
- components/page-nav.work.pZ0zNsgEH.xml
- components/page-nav.xml
- components/stack.xml
- pages/_about-raw.json
- pages/about.desktop.nested.xml
- pages/about.desktop.xml
- pages/about.desktop2.xml
- pages/about.iphones.xml
- pages/about.phone.xml
- pages/about.tablet.xml
- pages/home.desktop.xml
- pages/index.desktop.xml
- pages/index.iphones.xml
- pages/index.phone.xml
- pages/index.tablet.xml
- pages/page-3.desktop.xml
- pages/page.desktop.xml
