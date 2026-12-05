// Shared site data, types and helpers.
import raw from './data.json';
import type { NavIconName } from '@/components/NavIcon';

export type Theme = 'light' | 'dark';
export type Verdict = 'pass' | 'warn' | 'fail';
export type Color = { n: string; v: string | Record<Theme, string>; u: string };
export type TypeStyle = { g: string; fam: string; name: string; fontSize: string; lineHeight: string; fontWeight: number; letterSpacing?: string; usage?: string };
export type Token = { name: string; value: string; usage: string };
/** A documented component. Text fields hold light markdown: `code` and **bold** only. */
export type Comp = { n: string; g: string; s: string; b: string[]; p: [string, string][]; f: string; id: string; h: number; code: string };
export type Data = { comps: Comp[]; colors: Color[]; type: TypeStyle[]; space: Token[]; radius: Token[]; shadow: Token[]; grad: Token[]; gradNote: string; figma: string };
/** HIG page slug, HIG page title, what HIG asks, and how MyCredo measures up. */
export type HigEntry = [string, string, string[], [Verdict, string][]];

export const D = raw as unknown as Data;

export const slug = (n: string): string => n.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
export const pretty = (n: string): string => n.replace(/([a-z])([A-Z])/g, '$1 $2');
export const strip = (s: string): string => s.replace(/`|\*\*/g, '');

export const FOUND: [path: string, title: string, icon: NavIconName][] = [
  ['', 'Overview', 'home'], ['typography', 'Typography', 'type'], ['colors', 'Colors', 'color'],
  ['spacing', 'Spacing', 'space'], ['radius', 'Radius & elevation', 'radius'], ['gradients', 'Gradients', 'grad'],
  ['icons', 'Icons', 'icons'], ['accessibility', 'Accessibility', 'a11y'], ['writing', 'Writing', 'write'],
];
export const GROUPS = [...new Set(D.comps.map((c) => c.g))].filter((g) => g !== 'Foundations');
export const COMPS = GROUPS.flatMap((g) => D.comps.filter((c) => c.g === g));
export const BLURB: Record<string, string> = {
  Actions: 'Buttons, chips and the new-operation tile.', Inputs: 'Fields, OTP, amount entry and search.',
  Selection: 'Toggles, tabs, dropdowns and choice cards.', Feedback: 'Badges, alerts, results and progress.',
  Navigation: 'Top bars and the bottom tab bar.', 'Lists & data': 'Rows, transactions, contacts and summaries.',
  'Banking blocks': 'Accounts, loans and home-screen widgets.',
};
export const figmaUrl = (id?: string): string => (id ? D.figma.split('?')[0] + '?node-id=' + id.replace(':', '-') : D.figma);

/* colour values and WCAG contrast (what HIG's Accessibility Inspector uses) */
export const val = (c: Color, t: Theme): string => (typeof c.v === 'string' ? c.v : c.v[t]);
export const tok = (n: string, t: Theme): string => { const c = D.colors.find((x) => x.n === n); return c ? val(c, t) : '#000000'; };
export const surf = (t: Theme): string => tok('bg-additional', t);
function hexA(h: string): number[] { h = h.replace('#', ''); if (h.length < 6) h = h.split('').map((x) => x + x).join(''); return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)).concat(h.length >= 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1); }
function over(fg: string, bg: string): number[] { const a = hexA(fg), b = hexA(bg); return [0, 1, 2].map((i) => Math.round(a[i] * a[3] + b[i] * (1 - a[3]))); }
function relL(c: number[]): number { const r = c.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }); return 0.2126 * r[0] + 0.7152 * r[1] + 0.0722 * r[2]; }
const toHex = (c: number[]): string => '#' + c.map((x) => x.toString(16).padStart(2, '0')).join('');
export function ratio(fg: string, bg: string): number { const B = over(bg, '#ffffff'), F = over(fg, toHex(B)); const a = relL(F), b = relL(B); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05); }
export function lum(hex: string, theme: Theme): number { const a = hexA(hex); if (a[3] < 0.5) return theme === 'dark' ? 0 : 1; const [r, g, b] = a.map((x) => x / 255); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }
export const verdict = (r: number): [Verdict, string] => (r >= 4.5 ? ['pass', 'AA · any text'] : r >= 3 ? ['warn', 'Large or bold only'] : ['fail', 'Not for text']);

export const HIGU = 'https://developer.apple.com/design/human-interface-guidelines/';
export const HIG: Record<string, HigEntry> = {
 Button:['buttons','Buttons',['Hit region at least 44×44 pt. The small 40px button needs an invisible 44pt tap area.','One or two prominent (gradient) buttons per view; the rest secondary or text.','Use style, not size, to mark the preferred option in a pair.','Start labels with a verb: “გადარიცხვა”, not “კარგი”.','Never give the primary style to a destructive action; use destructive and pair it with Cancel.','When an action takes time, show a spinner inside the button and change the label (“იგზავნება…”).'],[['warn','Small size is 40px tall: extend the hit area to 44pt.'],['warn','White label on the gradient’s orange end is about 3:1. Fine for the 16px bold label, never for regular text.']]],
 IconButton:['buttons','Buttons',['Hit region at least 44×44 pt even when the icon is 24px.','Use familiar icons for familiar actions, and give every icon-only button an accessibility label.'],[['warn','40px variant: extend the hit area to 44pt.']]],
 FilterChip:['toggles','Toggles',['A chip that stays selected is a toggle-like button: make the selected state obvious by fill or a checkmark, not by colour alone.'],[]],
 Switch:['toggles','Toggles',['On iOS, use a switch only inside a list row; the row text explains what it controls.','Outside a list, use a button that toggles instead.','The on and off states must differ by more than colour.'],[['pass','44×24: the row around it provides the 44pt height.']]],
 Checkbox:['toggles','Toggles',['Use checkboxes for multiple independent choices; show a mixed state when a parent controls children.'],[['warn','The box is 20px: make the whole row with its label tappable (≥44pt).']]],
 Radio:['toggles','Toggles',['Radios are for one choice among two to five options. More than about five: use a dropdown.','For a single on/off choice prefer a checkbox or switch.'],[['warn','The dot is 20px: make the whole row tappable (≥44pt).']]],
 RadioBox:['toggles','Toggles',['One choice among a few clearly labelled options; the whole card is the tap target.'],[]],
 Tabs:['segmented-controls','Segmented controls',['Switch between closely related views, not between app sections (that is the tab bar).','No more than about five segments on iPhone, equal widths.','Noun labels; text or icons, not both.','Never mix actions with selection in one control.'],[]],
 TabBar:['tab-bars','Tab bars',['For navigation between top-level sections only, never for actions.','Keep it visible on every top-level screen; only a modal may cover it.','Never hide or disable a tab; explain an empty section instead.','Single-word labels; badges only for critical news.'],[['fail','Labels are 10px, below the 11pt minimum. Move to 11px.']]],
 NavigationBar:['toolbars','Toolbars',['Show where people are (title) and how to go back.','Keep bar actions few and related to the current view.'],[['warn','40px transfer variant: keep 44pt tap areas on back and close.']]],
 InputField:['text-fields','Text fields',['Keep a visible label; a placeholder alone disappears while typing.','Show the right keyboard: numeric for amounts and codes, email for e-mail.','Secure fields for passwords; offer a clear (×) button at the trailing end.','Validate when people leave the field (e-mail) or before they leave (new password), and put the message right under the field.'],[['pass','Floating label keeps the field’s purpose visible.']]],
 AmountInput:['text-fields','Text fields',['Use a number formatter: numeric keyboard, ₾ and decimals follow the person’s locale.','Never assume the display format; Georgian uses a comma decimal in some contexts.'],[]],
 OtpInput:['text-fields','Text fields',['Mark the field as a one-time code so iOS can offer the code from Messages.','Numeric keyboard; move focus automatically between cells.'],[['pass','64×64 cells are well above 44pt.']]],
 Search:['search-fields','Search fields',['Placeholder says what can be searched; show a clear button while typing.','Show results as people type when it is fast enough.'],[['pass','48px tall.']]],
 Dropdown:['pull-down-buttons','Pull-down buttons',['Use for a list of choices that does not fit as radios.'],[['fail','Rows are 32px. Raise them to 44pt on touch.']]],
 DropdownRow:['pull-down-buttons','Pull-down buttons',['Each option needs a 44pt tall tap row.'],[['fail','32px rows: raise to 44pt on touch.']]],
 Alert:['feedback','Feedback',['Match the interruption to the importance: a banner for status, an alert dialog only for critical, actionable news.','Avoid timers that dismiss before people can read; let them close it.','Pair colour with an icon, as the banner does.'],[['pass','Each tone has its own icon, so colour is not the only signal.']]],
 InlineFeedback:['feedback','Feedback',['Put status next to the thing it describes rather than in a dialog.'],[]],
 SmallFeedback:['feedback','Feedback',['Brief, precise feedback; do not block the next action.'],[]],
 Result:['feedback','Feedback',['Confirm significant actions like a completed transfer; people otherwise only need to hear about failures.','On failure, say what happened and what to do next.'],[]],
 Badge:['feedback','Feedback',['Badges flag status; reserve red count badges for critical items.'],[]],
 StatusBadge:['feedback','Feedback',['Status must read without colour: keep the text label or icon.'],[]],
 ProgressBar:['progress-indicators','Progress indicators',['Use a determinate bar when progress is known; keep it moving.'],[]],
 Tooltip:['offering-help','Offering help',['Short phrase, never essential information; touch has no hover.'],[]],
 EmptyState:['writing','Writing',['Say why it is empty and give the next step with a button.'],[]],
 ListItem:['lists-and-tables','Lists and tables',['Keep row text short; use a chevron only when the row opens another view.','Give feedback on tap: highlight a navigating row, show a checkmark for a choice.'],[['pass','53px rows clear 44pt.']]],
 Transaction:['lists-and-tables','Lists and tables',['Amounts must read without colour: keep the + or − sign, not green alone.'],[['warn','Income is shown in green: also prefix it with “+”.']]],
 Accordion:['disclosure-controls','Disclosure controls',['Use progressive disclosure for secondary detail; the chevron shows the state.'],[]],
 Divider:['layout','Layout',['Group with space first; use a separator only when space is not enough.'],[]],
};