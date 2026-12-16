/** The showcase's own parts, on the docs tokens and fonts of `styles.ts`. */
export const showcaseStyles = `
:root { --shadow: 0 1px 2px light-dark(rgb(0 0 0 / 0.05), rgb(0 0 0 / 0.3)), 0 12px 32px light-dark(rgb(0 0 0 / 0.07), rgb(0 0 0 / 0.4)); }
.ds :focus-visible { outline: 2px solid var(--fg); outline-offset: 2px; }

.sc-header { border-bottom: 1px solid var(--line-soft); background: var(--bg); }
.sc-header-in { max-width: 1280px; margin: 0 auto; padding: 10px 24px; display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px; }
.ds .sc-logo-bar { padding: 4px 0; }
.sc-switch { display: inline-grid; grid-template-columns: repeat(3, auto); gap: 2px; padding: 3px; border: 1px solid var(--line); border-radius: 8px; background: var(--seg); }
.ds .sc-switch a { display: flex; align-items: center; height: 30px; padding: 0 12px; border: 1px solid transparent; border-radius: 6px; font: 500 13px var(--font-sans); color: var(--fg2); text-decoration: none; }
.ds .sc-switch a:hover { background: var(--line-soft); }
.ds .sc-switch a[aria-current] { border-color: var(--line); background: var(--bg); box-shadow: 0 1px 2px rgb(0 0 0 / 0.06); color: var(--fg); }
.sc-search { box-sizing: border-box; display: flex; align-items: center; gap: 8px; flex: 0 1 240px; height: 36px; margin: 0; padding: 0 10px 0 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--subtle); color: var(--muted); }
.sc-search:focus-within { outline: 2px solid var(--fg); outline-offset: 2px; }
.sc-search svg { flex: none; }
.sc-search input { flex: 1; min-width: 0; height: 100%; padding: 0; border: 0; outline: none; background: transparent; color: var(--fg); font: 14px var(--font-sans); }
.sc-search input::placeholder { color: var(--muted); }
.sc-search input::-webkit-search-cancel-button { display: none; }
.sc-controls, .sc-side-controls { display: flex; align-items: center; gap: 2px; }
.ds .sc-submit { box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; height: 36px; padding: 0 14px; border: 1px solid var(--fg); border-radius: 8px; background: var(--fg); color: var(--bg); font: 500 14px var(--font-sans); text-decoration: none; }

.sc-main { max-width: 1280px; margin: 0 auto; padding: 0 24px; }

.sc-hero { display: flex; flex-wrap: wrap; align-items: center; gap: 48px; padding: 72px 0 56px; }
.sc-hero-text { flex: 1 1 420px; min-width: 0; }
.ds-eyebrow.sc-hero-eyebrow { margin-bottom: 16px; }
.sc-h1 { margin: 0; font: 600 64px/66px var(--font-sans); letter-spacing: -0.04em; text-wrap: balance; }
.sc-lead { margin: 18px 0 0; max-width: 520px; font: 19px/30px var(--font-sans); color: var(--muted); }
.ds-actions.sc-hero-actions { margin-top: 28px; }
.sc-figure { flex: 1.25 1 520px; min-width: 0; margin: 0; position: relative; }
.sc-figure-back { position: absolute; inset: 28px -14px -14px 28px; border: 1px solid var(--line); border-radius: 12px; background: var(--subtle); }
.ds .sc-browser { position: relative; display: block; border: 1px solid var(--line-strong); border-radius: 12px; overflow: hidden; background: var(--bg); box-shadow: var(--shadow); text-decoration: none; color: var(--fg); }
.sc-browser-bar { display: flex; align-items: center; gap: 12px; height: 36px; padding: 0 12px; border-bottom: 1px solid var(--line); background: var(--subtle); }
.sc-dots { display: flex; gap: 6px; }
.sc-dots span { width: 10px; height: 10px; border-radius: 50%; background: var(--line-strong); }
.sc-dots-sm { gap: 4px; }
.sc-dots-sm span { width: 7px; height: 7px; }
.sc-address { flex: 1; min-width: 0; display: flex; justify-content: center; }
.sc-address span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 2px 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); font: 12px var(--font-mono); color: var(--muted); }
.sc-browser-end { width: 42px; flex: none; }
.sc-browser img { display: block; width: 100%; height: auto; aspect-ratio: 1200 / 630; object-fit: cover; object-position: top; }
.sc-browser-empty { aspect-ratio: 1200 / 630; display: grid; place-items: center; background: var(--subtle); }
.sc-figcap { position: relative; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-top: 30px; font: 12px var(--font-mono); color: var(--muted); }
.sc-figcap b { font-weight: 500; color: var(--fg); }

.sc-stats { margin: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.sc-stats > div { padding: 20px 4px; }
.sc-stats dt { font: 600 28px/36px var(--font-sans); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.sc-stats dd { margin: 2px 0 0; font-size: 13px; color: var(--muted); }

.sc-projects { padding-top: 56px; scroll-margin-top: 16px; }
.sc-projects-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 24px; margin-bottom: 20px; }
.sc-h2 { margin: 0; font: 600 28px/36px var(--font-sans); letter-spacing: -0.02em; }
.sc-summary { margin: 4px 0 0; font: 12px var(--font-mono); color: var(--muted); }
.sc-seg { display: inline-grid; grid-auto-flow: column; gap: 2px; padding: 3px; border: 1px solid var(--line); border-radius: 8px; background: var(--seg); }
.ds .sc-seg a { display: inline-flex; align-items: center; height: 30px; padding: 0 12px; border: 1px solid transparent; border-radius: 6px; color: var(--fg2); font: 500 13px var(--font-sans); text-decoration: none; }
.ds .sc-seg a:hover { background: var(--line-soft); }
.ds .sc-seg a[aria-current] { border-color: var(--line); background: var(--bg); box-shadow: 0 1px 2px rgb(0 0 0 / 0.06); color: var(--fg); }
.sc-chips { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 24px; }
.ds .sc-chip { box-sizing: border-box; display: inline-flex; align-items: center; gap: 6px; height: 32px; padding: 0 12px; border: 1px solid var(--line); border-radius: 6px; background: var(--bg); color: var(--fg2); font: 500 13px var(--font-sans); text-decoration: none; }
.ds .sc-chip:hover { border-color: var(--line-strong); }
.ds .sc-chip[aria-current] { border-color: var(--fg); background: var(--fg); color: var(--bg); }
.sc-chip span { font: 11px var(--font-mono); opacity: 0.7; }

.sc-grid { margin: 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(min(340px, 100%), 1fr)); gap: 20px; }
.sc-grid > li { display: flex; min-width: 0; }
.sc-grid > li[hidden] { display: none; }
.ds .sc-card { flex: 1; min-width: 0; display: flex; flex-direction: column; border: 1px solid var(--line); border-radius: 12px; overflow: hidden; background: var(--bg); text-decoration: none; color: var(--fg); }
.ds .sc-card:hover { border-color: var(--line-strong); }
.ds .sc-card:hover .sc-card-title b { text-decoration: underline; }
.sc-card-shot { padding: 10px 10px 0; background: var(--subtle); border-bottom: 1px solid var(--line-soft); }
.sc-card-frame { border: 1px solid var(--line); border-bottom: 0; border-radius: 8px 8px 0 0; overflow: hidden; background: var(--bg); }
.sc-card-bar { display: flex; align-items: center; gap: 8px; height: 24px; padding: 0 8px; border-bottom: 1px solid var(--line-soft); }
.sc-card-host { min-width: 0; font: 10px var(--font-mono); color: var(--muted2); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sc-card-frame img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 9; object-fit: cover; object-position: top left; }
.sc-card-empty { aspect-ratio: 16 / 9; display: grid; place-items: center; margin: 8px; border: 1px dashed var(--line-strong); border-radius: 6px; background: var(--subtle); }
.sc-card-body { display: flex; flex-direction: column; gap: 6px; padding: 16px 18px 18px; flex: 1; }
.sc-card-title { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
.sc-card-title b { font: 600 16px var(--font-sans); letter-spacing: -0.01em; }
.sc-card-title svg { flex: none; color: var(--muted2); }
.sc-card-text { margin: 0; font: 14px/22px var(--font-sans); color: var(--muted); }
.sc-card-meta { margin: auto 0 0; padding-top: 12px; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font: 11px var(--font-mono); color: var(--fg2); }
.sc-tag { padding: 2px 6px; border: 1px solid var(--line-strong); border-radius: 4px; }
.sc-by { margin-left: auto; color: var(--muted2); }
.ds .sc-add-card { flex: 1; box-sizing: border-box; min-height: 320px; display: flex; flex-direction: column; gap: 8px; padding: 22px; border: 1px dashed var(--line-strong); border-radius: 12px; text-decoration: none; color: var(--fg); }
.ds .sc-add-card:hover { border-color: var(--muted2); }
.sc-add-icon { display: inline-flex; align-items: center; justify-content: center; width: 36px; height: 36px; border: 1px solid var(--line-strong); border-radius: 8px; }
.sc-add-card b { font: 600 16px var(--font-sans); }
.sc-add-text { font: 14px/22px var(--font-sans); color: var(--muted); }
.sc-add-link { margin-top: 6px; font: 12px var(--font-mono); color: var(--fg2); }
.sc-note { margin: 16px 0 0; padding: 12px 14px; border: 1px solid var(--line); border-radius: 10px; background: var(--subtle); font: 14px/21px var(--font-sans); color: var(--fg2); }
.sc-note-top { margin: 0 0 20px; }
.sc-note[hidden] { display: none; }
.ds .sc-note a { color: var(--fg); text-decoration: underline 1px var(--muted2); text-underline-offset: 3px; }

.sc-skel { display: grid; gap: 12px; width: 72%; }
.sc-skel-a { height: 16px; width: 36%; border-radius: 4px; background: var(--line-strong); }
.sc-skel-b { height: 10px; width: 60%; border-radius: 4px; background: var(--line); }
.sc-skel-row { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.sc-skel-row span { aspect-ratio: 2 / 3; border-radius: 6px; background: var(--raise); border: 1px solid var(--line); }
.sc-skel-sm { gap: 6px; }
.sc-skel-sm .sc-skel-a { height: 8px; border-radius: 2px; }
.sc-skel-sm .sc-skel-b { height: 5px; border-radius: 2px; }
.sc-skel-sm .sc-skel-row { gap: 6px; margin-top: 4px; }
.sc-skel-sm .sc-skel-row span { border-radius: 3px; }

.sc-add { margin-top: 88px; display: flex; flex-wrap: wrap; gap: 40px; padding: 40px; border: 1px solid var(--line); border-radius: 16px; background: var(--subtle); }
.sc-add-col { flex: 1 1 320px; min-width: 0; }
.sc-kicker { margin: 0 0 12px; font: 12px/16px var(--font-mono); letter-spacing: 0.04em; text-transform: uppercase; color: var(--muted); }
.sc-add-h2 { margin: 0; font: 600 32px/38px var(--font-sans); letter-spacing: -0.025em; text-wrap: balance; }
.sc-steps { margin: 24px 0 0; padding: 0; list-style: none; display: grid; gap: 16px; }
.sc-steps li { display: flex; gap: 14px; }
.sc-step-n { flex: 0 0 26px; height: 26px; display: inline-flex; align-items: center; justify-content: center; border: 1px solid var(--line-strong); border-radius: 6px; background: var(--bg); font: 12px var(--font-mono); }
.sc-step-t { font: 15px/24px var(--font-sans); color: var(--muted); }
.sc-step-t b { font-weight: 600; color: var(--fg); }
.ds-actions.sc-add-actions { margin-top: 28px; }
.ds-code.sc-code pre { color: var(--fg); }
.sc-b { font-weight: 600; }
.sc-add .ds-code { flex: 1.2 1 380px; min-width: 0; margin: 0; align-self: start; }
.sc-add .ds-code pre { line-height: 22px; }
.sc-code-bg .ds-code-bar { background: var(--bg); }

.sc-sponsors { margin-top: 88px; scroll-margin-top: 16px; }
.sc-sponsors-head { display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 32px; }
.sc-sponsors-text { max-width: 620px; }
.sc-h2.sc-sponsors-h2 { margin-bottom: 10px; }
.sc-sponsors-p { margin: 0; font: 15px/24px var(--font-sans); color: var(--muted); }
.sc-sponsors-p b { font-weight: 600; color: var(--fg); }
.sc-sponsors-actions { flex-wrap: wrap; gap: 10px; }
.sc-sponsor-list { margin: 24px 0 0; padding: 0; list-style: none; display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 8px; }
.ds .sc-sponsor { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border: 1px solid var(--line); border-radius: 10px; font: 14px/20px var(--font-sans); color: var(--fg2); text-decoration: none; }
.ds .sc-sponsor:hover { color: var(--fg); border-color: var(--fg2); }
.sc-sponsor img { flex: none; border-radius: 50%; }
.sc-sponsor span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.sc-ci { display: flex; flex-wrap: wrap; align-items: center; gap: 12px 24px; margin-top: 24px; padding-top: 20px; border-top: 1px solid var(--line-soft); }
.sc-ci-label { margin: 0; font: 500 12px var(--font-sans); color: var(--muted2); }
.ds .sc-ci a { display: block; line-height: 0; color: var(--fg); }
.ds .sc-ci a:hover { color: var(--muted); }
.sc-ci svg { display: block; width: 120px; height: auto; }
.sc-ci-caption { margin: 0; font: 12px/1.5 var(--font-sans); color: var(--muted); }

.sc-footer { margin-top: 72px; padding: 24px 0 40px; border-top: 1px solid var(--line); display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 13px; color: var(--muted); }
.sc-footer[data-side] { margin-top: 48px; padding-bottom: 0; }
.sc-footer-links { display: flex; flex-wrap: wrap; gap: 16px; }
.ds .sc-footer a { color: var(--fg2); }

.sc-frame { display: flex; flex-wrap: wrap; max-width: 1440px; margin: 0 auto; }
.sc-side { flex: 1 0 240px; max-width: 100%; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px; padding: 16px 12px 32px 16px; border-right: 1px solid var(--line-soft); }
.sc-side-nav { margin-top: 4px; }
.sc-side-controls { padding: 0 4px; }
.sc-side-main { flex: 999 1 560px; min-width: 0; box-sizing: border-box; padding: 40px 28px 48px; }
.sc-page { max-width: 880px; }
.sc-page[data-width='narrow'] { max-width: 760px; }
.sc-p-lead { margin: 10px 0 0; max-width: 680px; font: 18px/28px var(--font-sans); color: var(--muted); }
.sc-p-lead-full { max-width: none; }
.sc-shot { position: relative; margin-top: 32px; aspect-ratio: 16 / 10; border: 1px solid var(--line); border-radius: 10px; background: var(--subtle); display: grid; place-items: center; overflow: hidden; }
.sc-shot img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: top; }
.sc-shot-empty { border-style: dashed; border-color: var(--line-strong); }
.sc-shot-note { position: absolute; left: 14px; bottom: 12px; font: 12px var(--font-mono); color: var(--muted2); }
.ds-defs dd.sc-mono { font: 14px/24px var(--font-mono); color: var(--fg2); }

@media (max-width: 819.98px) {
  .sc-side { flex-basis: 100%; padding: 12px 16px; border-right: 0; border-bottom: 1px solid var(--line-soft); }
  .sc-side-main { padding: 28px 16px 40px; }
  .sc-h1 { font-size: 44px; line-height: 48px; }
  .sc-hero { gap: 40px; padding: 48px 0 40px; }
  .sc-search { flex: 1 1 100%; order: 10; }
}
@media (max-width: 640px) {
  .sc-header-in, .sc-main { padding-left: 16px; padding-right: 16px; }
  .sc-h1 { font-size: 38px; line-height: 42px; }
  .sc-lead { font-size: 17px; line-height: 27px; }
  .sc-figure-back { inset: 18px -8px -8px 18px; }
  .sc-add { padding: 24px 16px; }
  .sc-add-h2 { font-size: 28px; line-height: 34px; }
  .sc-switch a { padding: 0 9px; }
}
`
