# Fall in — Complete Feature Reference

> **Purpose of this document:** a detailed, factual description of everything the
> **Fall in** app does, written as source material for generating end-user
> documentation, marketing copy, help centres, onboarding guides, or API/feature
> summaries. It describes the product as implemented in the codebase, not as
> aspiration.

---

## 1. What Fall in Is

**Fall in** (formerly "StrengthTaker") is a mobile-first application for **military
company and battalion personnel accounting**. It replaces the manual,
WhatsApp-and-spreadsheet workflow that units use to take daily strength, track who
is on medical status, and compile the "parade state" report that gets sent up the
chain of command every morning.

The core loop it automates is:

1. **Take attendance** at First Parade / Midday Parade / Last Parade, or at a named
   activity ("conduct") such as IPPT, Range, or SOC.
2. **Track medical and administrative statuses** (MC, Light Duty, RMJ, Excuse…)
   that persist across days, expire automatically, and roll into follow-on
   monitoring periods.
3. **Generate a formatted parade-state report** that can be copied to the clipboard
   and pasted straight into a messaging app.
4. **Roll everything up** to the battalion, so HQ can see live strength across every
   subordinate company on one screen.

It is designed around Singapore Armed Forces conventions (SGT/UTC+8 day boundaries,
MC/LD/RMJ/Excuse status vocabulary, `DDMMYY` date formatting, `PTE/CPL/3SG/2LT`
ranks), but nothing in the data model is hard-coded to a specific army beyond those
status labels.

**Platforms:** iOS, Android, and web — a single Expo/React Native codebase with a
responsive layout that caps content at 800px on wide screens.

---

## 2. Technology Stack

| Layer | Technology |
|---|---|
| App framework | React Native 0.81 + Expo SDK 54, React 19 |
| Navigation | Expo Router (file-based routing, typed routes) |
| Styling | NativeWind 4 (Tailwind CSS for React Native), CSS-variable theming |
| Component variants | `class-variance-authority` |
| Backend | Convex (serverless reactive database + functions) |
| Auth | Clerk (email/password + Google SSO) |
| AI | Google Gemini (`gemini-3.1-flash-lite`) for nominal-roll document extraction |
| Push notifications | Expo Push Service |
| Icons | Lucide React Native, SF Symbols on iOS |
| Charts | Custom SVG charts (`react-native-svg`) — line, donut, horizontal bar, vertical bar |
| Builds | EAS Build, EAS Update (OTA), `runtimeVersion` policy `appVersion` |

Every Convex query is a **live subscription** — when one user marks a soldier
present, every other user viewing that parade sees the change immediately, with no
refresh. The battalion dashboard updates live as companies take their parades.

---

## 3. Organisational Model

```
Battalion
 └── Company
      └── Platoon
           └── Section
                └── Soldier
```

- **Battalion** — the top-level tenant. Every company belongs to exactly one
  battalion. A battalion has its own members, roles, and invitations, entirely
  separate from company membership.
- **Company** — the primary operating unit. All day-to-day work (parades, statuses,
  reports) happens inside a company.
- **Platoon / Section** — ordered sub-groupings inside a company, used for the
  report breakdown, permission scoping, and the attendance UI.
- **Soldier** — a person on the roll: optional serial/parade number, rank, name,
  and an `isActive` flag (soldiers are deactivated rather than hard-deleted, so
  historical parades stay intact).

### Multi-tenancy and switching

- A user can belong to **multiple battalions and multiple companies simultaneously**.
- `ActiveCompanyProvider` and `ActiveBattalionProvider` hold the current selection in
  React context; the last-used company and battalion are also persisted on the user
  record so the app resumes where it left off.
- A **company switcher** lives in the header of every company tab. It shows each
  company with the user's role, and allows inline rename, delete, and leave — plus a
  shortcut back to the Battalion Hub.
- A **battalion switcher** in the hub header does the same for battalions, plus
  "Create New Battalion".
- Pending invitations are surfaced with a red count badge on both switchers.

### Structural integrity guarantees

- A platoon or section **cannot be deleted while it still contains active soldiers**.
- When a platoon/section *is* deleted, every soldier that referenced it gets their
  last-known platoon and section names stamped onto their record
  (`lastPlatoonName`, `lastSectionName`). Any historical parade whose nominal roll
  still includes those soldiers rebuilds a synthetic "Deleted Platoon / Deleted
  Section" grouping so the soldier never silently vanishes from a past parade or its
  report.
- Deleting a company cascades through soldiers, statuses, sections, platoons,
  members, join requests, parades, templates, roles, invitations, and attendance.
- Deleting a battalion is blocked until every company inside it has been deleted or
  moved.

---

## 4. Authentication and Onboarding

### Sign-in / sign-up
- Email + password, or **Continue with Google** (Clerk SSO via `expo-web-browser`).
- A `/continue` screen handles Clerk's post-OAuth "missing requirements" step
  (typically choosing a username) before the session becomes active.
- On first successful sign-in the app auto-creates the matching Convex `users`
  record from the Clerk identity.

### Landing logic
After sign-in the root route decides where to send the user:
- Belongs to ≥1 **battalion** → the **Battalion Hub**.
- Belongs only to **companies** → straight into the company **Overview** tab.
- Belongs to neither → the **Onboarding** screen.

### Onboarding screen
Offers two paths:
1. **Create a new battalion** — the creator becomes battalion admin with the
   "Battalion HQ" role, then proceeds to create companies, platoons, and sections.
2. **Accept a pending invitation** — battalion and company invitations addressed to
   the signed-in user's email are listed together, each with Accept / Decline.

### Joining an existing company
Two independent mechanisms:
- **Invitation (push model).** An admin invites by email with a pre-chosen role and
  scope. The invitee sees it on the onboarding screen and in the switcher sheets,
  and can Accept or Decline. Duplicate invitations and inviting an existing member
  are both rejected.
- **Join request (pull model).** A user searches companies by name and requests to
  join. Company admins receive a push notification, then approve — assigning a role
  and scope at approval time — or reject. The requester is push-notified of the
  outcome, and the app navigates them into the company automatically once membership
  appears.

### Setup flows
Guided screens exist for `create-battalion`, `create-company`, `setup-platoons`
(with an "Auto" button that names the next platoon `Platoon N`), and
`setup-sections`.

---

## 5. Permissions and Roles

Fall in has **two independent RBAC systems**: one for companies (scoped) and one for
battalions (flat).

### 5.1 Company RBAC

A company member has:
- an `isAdmin` boolean (admins implicitly hold every permission, company-wide), and
- an assigned **role**, which carries a **permission set** and a **scope level**.

**Scope levels:** `section`, `platoon`, or `company`. When a member is assigned a
section- or platoon-scoped role, they also select **one or more** specific sections
or platoons (multi-select — a member can own, e.g., three sections).

**The 15 company permissions:**

| Key | Label | Scoped? |
|---|---|---|
| `view_strength` | View strength | ✅ |
| `edit_strength` | Edit strength & attendance | ✅ |
| `change_status` | Change soldier status | ✅ |
| `manage_soldiers` | Add / edit soldiers | ✅ |
| `manage_soldier_remarks` | Manage soldier remarks | ✅ |
| `delete_status_history` | Delete status history records | ✅ |
| `manage_parades` | Manage parades & conducts | — |
| `manage_parade_remarks` | Manage parade/conduct remarks | — |
| `manage_templates` | Manage report templates | — |
| `manage_members` | Manage members & roles | — |
| `manage_structure` | Manage org structure | — |
| `delete_company` | Delete company | — |
| `view_analytics` | View analytics | — |
| `schedule_conducts` | Schedule future conducts | — |
| `view_activity_log` | View activity log | — |

"Scoped" permissions are additionally checked against the target soldier's platoon
and section; unscoped permissions are company-wide once granted.

**Built-in role presets**, seeded automatically into every new company:

| Preset | Scope | Permissions |
|---|---|---|
| **Duty Officer** | company | view/edit strength, change status, manage soldiers, manage parades, manage templates |
| **Platoon IC** | platoon | view/edit strength, change status, manage soldiers |
| **Section IC** | section | view/edit strength, change status, manage soldiers |

Presets can have their **permissions edited** but their name, scope level, and
existence are fixed — they cannot be renamed or deleted. Admins can create unlimited
**custom roles** with any name, scope level, and permission combination. A role
cannot be deleted while members are still assigned to it.

**Admin protections:** only an admin can grant or revoke admin rights; only an admin
can remove another admin; the last admin cannot be demoted or leave the company.

### 5.2 Battalion RBAC

Battalion access is **flat** — no platoon/section scoping — and is deliberately
**dashboard-oriented**: it grants the cross-company hub and battalion administration,
but operating *inside* a company still requires a separate company membership. On the
battalion hub, companies the user isn't a member of are marked "view only" and are
not tappable.

**The 6 battalion permissions:**

| Key | Label |
|---|---|
| `view_dashboard` | View battalion dashboard |
| `manage_companies` | Create & remove companies |
| `manage_conducts` | Manage battalion conducts |
| `manage_battalion_members` | Manage battalion members |
| `manage_battalion_roles` | Manage battalion roles |
| `manage_battalion` | Rename / delete battalion |

**Built-in battalion presets:** **Battalion HQ** (all permissions) and
**Battalion Viewer** (`view_dashboard` only). Custom battalion roles are supported.

### 5.3 Enforcement

Every Convex query and mutation that touches company or battalion data starts by
resolving the caller's identity and membership, then enforcing the required
permission (and scope, where applicable) server-side. The frontend mirrors the same
permission registry purely for UI gating — the backend is authoritative. Strength
queries are **scope-filtered server-side**, so a section IC's device never receives
data for platoons they cannot see.

---

## 6. Soldier Status System

Statuses are the backbone of the app. They are **persistent, dated, and independent
of any single parade** — a soldier on a 3-day MC is automatically reflected on every
parade in that window without anyone re-entering it.

### 6.1 Status types

| Type | Label | Physically present? | Takes a reason | Takes a duration |
|---|---|---|---|---|
| `present` | Present | ✅ | — | — |
| `mc` | MC (Medical Certificate) | ❌ (out of camp) | ✅ | ✅ |
| `mc_plus` | MC+ (Post-MC) | ✅ | — | fixed 2 days |
| `ld` | LD (Light Duty) | ✅ | — | ✅ |
| `ld_plus` | LD+ (Post-LD) | ✅ | — | fixed 2 days |
| `rmj` | RMJ (Run March Jump) | ✅ | — | ✅ |
| `excuse` | Excuse | ✅ *unless* "not in camp" is ticked | ✅ | ✅ |
| `others` | Others | ✅ *unless* "not in camp" is ticked | ✅ | ✅ |

- **MC** is the only status that inherently removes a soldier from camp.
- **Excuse** and **Others** have a **"Not in camp"** checkbox that flips them from
  present to absent, and which overrides any stale attendance record marked present.
- **Others** renders in reports using the free-text reason rather than the literal
  word "OTHERS".

### 6.2 Concurrent statuses

A soldier can hold **multiple statuses at once** (e.g. LD *and* RMJ). Each status
type maintains its own independent, non-overlapping timeline — changing or clearing
one type never disturbs another. Presence is combined with an **any-absent-wins**
rule: if any single active status removes the soldier, they are absent overall.

In reports and pills, statuses are rendered comma-separated, ordered by start date.
An MC+ or LD+ is suppressed from display when its base MC or LD is concurrently
active, since the post-period would be redundant.

### 6.3 Automatic post-status transitions

MC and LD always roll into a **fixed 2-day post-monitoring period** (`MC+`, `LD+`)
when their duration elapses; the post period then clears to Present. Post statuses
count *up* for display — `MC+1` on day 1, `MC+2` on day 2 — even though they are
stored internally as a countdown.

This chain resolves in two places:
- A **midnight-SGT cron** (`0 16 * * *` UTC) decrements every active status,
  transitions expired MC→MC+ and LD→LD+, and deletes statuses that have fully run out.
- **At write time**, so a backdated entry resolves immediately. Setting a "3-day MC
  starting 3 days ago" instantly resolves to the correct MC+ day rather than showing
  the wrong status until the next cron run.

A second cron at 06:00 SGT handles legacy countdown decrementing and fires push
notifications to the section/platoon owner responsible for a soldier whose status has
just cleared ("*PTE Tan is now present*"). Company-wide roles and admins are
deliberately excluded from these notifications to avoid noise.

### 6.4 Editing statuses

The **Edit Status sheet** (reachable from the Overview, Sections, Manage, and
Analytics screens) shows every active status as a removable pill and offers:
- **Add Status** — pick a type, then supply reason / total days / start date as the
  type requires. The start date is a full calendar picker, so statuses can be
  backdated or future-dated.
- **Edit** an existing status inline.
- **Remove** a single status.
- **Mark Fully Present** — clears every active status at once.

### 6.5 Status history

Every status period is written to a separate `soldierStatusHistory` timeline with
start date, total days, effective end date, reason, and who set it. This is the
**single source of truth for historical parades**: opening a parade from three weeks
ago replays exactly the statuses that were active on that date, rather than showing
today's state. Live/today parades read a smaller pre-computed table for speed.

History entries can be individually deleted by members holding
`delete_status_history`, which is itself recorded in the activity log.

---

## 7. Parades and Attendance (the Overview tab)

The **Overview** tab is where strength is actually taken. It is the most feature-dense
screen in the app.

### 7.1 Parade types

Four kinds of parade exist per company per day:
- **First Parade**
- **Midday Parade**
- **Last Parade**
- **Conducts** — zero or more named activities (IPPT, Range, SOC, …)

First/Midday/Last are created lazily on demand: selecting the tab for today creates
the parade if it doesn't exist. Conducts are created explicitly.

### 7.2 Date navigation

- Previous/next day arrows, a "Today" shortcut, and a full **calendar sheet**.
- Past dates are freely browsable and show the parades that existed on that day.
- Navigating into the **future** is gated behind the `schedule_conducts` permission,
  allowing conducts to be planned ahead of time.
- All day boundaries are **SGT (UTC+8) midnight**, computed consistently on both
  client and server.

### 7.3 Taking attendance

Each soldier row shows serial, rank, name, their active status pills, and two large
tap targets: a green check (present) and a red cross (absent). Taps are optimistic
with a per-soldier spinner while the mutation is in flight, so rapid tapping through
a section never double-fires.

**Bulk actions** are available at three levels — **section**, **platoon**, and (for a
section IC) their **whole section**:
- **All Present** — marks everyone present, automatically skipping anyone on MC.
- **All Absent**
- **All Participating** (conducts only) — marks present everyone not blocked by the
  conduct's participation requirements.

**Effective attendance resolution.** When no explicit attendance record exists, the
app falls back to the soldier's active statuses; if there are none either, the
soldier defaults to Present. This means a parade with no taps still produces a
correct report driven purely by standing statuses.

### 7.4 Summary cards

Tappable count cards sit above the roster and open a filtered, searchable list:

- **Regular parades:** Present · Absent · Total, plus a **Reporting Sick** card.
- **Conducts:** Total · Present · Absent on the first row, **Participating** ·
  **Sitting Out** on the second.

### 7.5 Search

A live search box filters across the entire visible roster by rank, name, serial, or
effective status label, showing up to 15 results with full attendance controls inline.

### 7.6 Save & Lock

Members with `manage_parades` can **Save & Lock** a parade. Locking:
- Freezes attendance — every attendance mutation rejects on a locked parade.
- Writes a compact **parade summary** document (present IDs, absent IDs with status,
  reporting-sick entries) used by analytics and the battalion dashboard, so those
  screens read one small document per parade instead of scanning the attendance table.
- Marks the parade as complete on the battalion hub ("Locked" vs "Live" pill).

**Unlock** reverses this and deletes the summary — analytics only ever count locked
parades.

### 7.7 Nominal roll snapshots

Every parade freezes the company's active roster at creation time into a
`nominalRollSoldierIds` snapshot. This makes historical strength **point-in-time
correct**: importing a new platoon today does not retroactively inflate last month's
parade totals, and a soldier who has since been deactivated still appears on the
parades they were actually on.

Admins can **Edit Nominal Roll** on an unlocked regular parade — reusing the conduct
picker in a stripped-down mode — to correct who was on a past parade. For a legacy
parade with no snapshot, the picker pre-selects everyone so the admin deselects the
few who shouldn't be there.

### 7.8 Reporting Sick

An independent, per-parade marker with a free-text symptom reason. It is *not* a
status — a soldier can be present, carrying an LD, **and** reporting sick, appearing
in all three places. It is set from the soldier detail sheet, counted on its own
summary card, listed as its own block in the report, and analysed separately in
Analytics.

### 7.9 Remarks

Two independent remark systems, neither of which appears in the generated report:
- **Parade/conduct remarks** — one free-text note per parade (`manage_parade_remarks`).
- **Per-soldier parade remarks** — a note about one soldier on one parade
  (`manage_soldier_remarks`), e.g. "explained absence after the fact". These live in
  their own table so that saving a remark never implies or creates an attendance
  record.

### 7.10 Copy from First Parade

Midday Parade offers a one-tap **Copy from First Parade**, which replaces the midday
attendance wholesale with the first parade's records (behind a confirmation dialog).

### 7.11 Layout adaptation by scope

- **Section IC scoped to exactly one section** gets a compact, flat single-section
  view with no platoon chrome.
- **Everyone else** gets platoon cards, each with a present/total counter, a row of
  status chips for soldiers carrying an active status, horizontally scrollable
  section tabs with per-section `present/total` badges, and a scrollable soldier list.

---

## 8. Conducts

A **conduct** is a named activity parade (IPPT, Range, SOC, route march…) with three
features regular parades don't have.

### 8.1 Participation requirements

When creating a conduct, the organiser selects which statuses **exclude** a soldier
from participating. Configurable statuses are **MC, RMJ, MC+, LD, LD+**. For the post
statuses (MC+/LD+), a **post-days stepper** (0–14) defines how many days after
expiry a soldier remains excluded — the UI explains this as "*MC+2 or less =
excluded*".

The app then auto-computes each present soldier's participation, and displays
**Participating** and **Sitting Out** counts. A soldier is blocked if **any** of
their concurrently active statuses matches a blocking requirement. Any individual
soldier's participation can be manually toggled to override the automatic decision.

### 8.2 Nominal roll (who is invited)

A two-step creation wizard:
1. **Requirements** — name + participation restrictions.
2. **Nominal roll** — a searchable platoon → section → soldier tree with
   collapsible platoons, per-platoon and per-section select-all checkboxes, and
   global Select All / Clear. Leaving everything unchecked includes the whole company.

### 8.3 Attached / external soldiers

Soldiers from outside the company can be attached to a conduct ad hoc by entering
rank + name and assigning them to a platoon and section for reporting purposes. They
get their own "External Soldiers" card with independent present/absent and
participation toggles, and are counted in an "Others" block in the report.

### 8.4 Battalion-managed conducts

Conducts created at battalion level appear inside each participating company marked
with a blue **BN** badge. For those:
- The company **cannot delete or rename** them, and cannot change their requirements.
- The company can edit the nominal roll **only if** battalion HQ enabled
  "Companies can edit roll" on that conduct.
- Attempting a blocked edit returns a clear message: *"Managed by battalion HQ — edit
  it from the battalion hub."*

---

## 9. The Report Tab

Generates the formatted parade-state message that gets pasted into the unit chat.

### 9.1 Default report format

```
Good Morning, Sirs, Ma'am, Sergeant Major and Instructors. These are the latest parade state updates.

ALPHA COMPANY FIRST PARADE STATE
(07/06/26)

Total Strength: 112
Current Strength: 104

Platoon 1: 35/38 (Participating: 33)
Not In Camp: 03
> 1309, PTE TAN AH KOW, 3D MC, 070626-090626
> 1422, CPL LIM, EXCUSE FAMILY MATTER, 070626-070626
Reporting Sick: 01
> 1877, PTE WONG, FEVER
On Status: 02
> 1512, PTE NG, MC+1
> 1655, PTE CHUA, 5D LD, 050626-090626

Platoon 2: ...
```

Structure per platoon: a `present/total` header line (plus `(Participating: N)` for
conducts), then three labelled, zero-padded blocks — **Not In Camp**, **Reporting
Sick**, **On Status** — each listing `> serial, RANK NAME, detail`.

Status detail formatting:
- Durations render as `3D MC, DDMMYY-DDMMYY` (inclusive date range).
- Post statuses render as `MC+1` / `LD+2` with no date range.
- Excuse appends its reason in caps; Others substitutes the reason for the type name.
- A soldier absent with no status at all is listed under Not In Camp with no detail.

### 9.2 Custom templates

Companies can create, edit, and delete named report templates
(`manage_templates`). The editor offers a monospace multi-line text area and a row of
tappable placeholder chips that insert at the cursor:

`{{COMPANY}}` · `{{PARADE_TYPE}}` · `{{PARADE_NAME}}` · `{{DATE}}` ·
`{{DATE_SHORT}}` · `{{TOTAL_STRENGTH}}` · `{{CURRENT_STRENGTH}}` ·
`{{TOTAL_PRESENT}}` · `{{TOTAL_ALL}}` · `{{TOTAL_ABSENT}}` ·
`{{TOTAL_PARTICIPATING}}` · `{{PLATOON_BREAKDOWN}}`

### 9.3 Report screen behaviour

- Date navigation with calendar picker (past dates only).
- A parade selector chip row ordered First → Midday → Last → Conducts.
- A template selector chip row, with "Default" always available.
- Live monospace preview of the rendered report.
- **Copy to Clipboard**, with a "Copied!" confirmation.

Reports for **past dates** replay status history as of that date; reports for today
use the live status table.

---

## 10. The Sections Tab (roster management)

The Sections tab adapts entirely to the viewer's scope.

### 10.1 Company scope — full structure editor

An expand/collapse tree of Platoon → Section → Soldier with:
- Inline rename of platoons and sections (tap the pencil, edit, tick to save).
- Add Platoon / Add Section, auto-named `Platoon N` / `Section N`.
- Delete platoon/section behind a confirmation dialog (blocked if soldiers remain).
- Inline soldier editing of serial, rank, and name.
- Remove soldier (deactivation) behind a confirmation dialog.
- Tap a soldier's name or status pill to open the Edit Status sheet.
- **Add Soldier** sheet with serial, rank, name, and an optional initial status
  (with reason/days where applicable) applied in the same action.
- Company-wide search by name, rank, or status that jumps to and auto-expands the
  matching soldier's platoon and section.

### 10.2 Platoon scope
A read-and-edit view of only the member's platoon, grouped by section, with status
editing.

### 10.3 Section scope
A flat list of the member's section with avatar initials, status pills, and an
Add Soldier button.

### 10.4 AI nominal roll import

The headline data-entry feature. Instead of typing a whole company in by hand:

1. Tap **Import Nominal Roll** and select a **PDF or image** (file picker on native,
   HTML file input on web).
2. The file is base64-encoded and sent to **Google Gemini** along with a prompt that
   includes the company's existing platoon and section names, so extracted soldiers
   are mapped onto the structure that already exists rather than creating duplicates.
3. Gemini returns structured JSON: serial, rank, name, platoon, section per person.
   Missing groupings default to `Platoon 1` / `Section 1`.
4. The app opens a **review screen** showing every extracted row as an editable card
   — serial, rank, name, plus platoon and section fields with tappable chips for the
   existing structure. Rows can be edited, deleted, or added manually.
5. **Accept N** imports in one batch: platoons and sections that don't exist are
   created on the fly (case-insensitively matched), and every soldier is inserted.
   **Abort** discards everything.

Rows with an empty name are silently skipped, and the count on the accept button
reflects only valid rows.

---

## 11. The Manage Tab

The company administration hub. Sections render conditionally based on permissions,
and most have their own search box and scroll cap.

- **Account** — light/dark mode toggle and Sign Out (with confirmation).
- **Expiring Statuses** — every soldier currently on MC or MC+, plus anything
  expiring within 2 days, shown in amber cards with days remaining; tap to edit.
- **Parade/Conduct History** — the last 7 locked parades, grouped under date
  dividers, each tappable to **deep-link back into the Overview tab** at that
  parade's date with that parade preselected.
- **Activity Log** — entry point to the full audit log (`view_activity_log`).
- **Join Requests** — pending requests with Approve (opens a role + scope picker) or
  Reject.
- **Roles** — list of all roles with scope level and permission count; create custom
  roles, edit any role's permissions, delete unused custom roles. Presets are badged
  and have locked name/scope.
- **Members** — every member with email, admin badge, role name, and assigned
  platoons/sections. A per-member action menu offers Change Role (role picker +
  multi-select scope picker), Make/Remove Admin, and Remove Member.
- **Pending Invitations** — outstanding invites with the ability to cancel.
- **Invite User** — email + role + scope.
- **Danger Zone** — Delete Company, with a full-consequences confirmation dialog.

---

## 12. The Analytics Tab

Requires the `view_analytics` permission; otherwise renders an "Access Restricted"
message. All figures respect the viewer's scope — a platoon IC sees analytics for
their platoons only.

**Date range:** 7D / 14D / 30D presets or a custom From–To range. Range timestamps are
rounded to 15-minute boundaries so navigating away and back reuses the same live
subscription instead of re-querying.

### Attendance analytics
- **Summary tiles:** total soldiers, present today, average strength %.
- **Strength Trend** — line chart of present-vs-total across every locked first parade
  in range.
- **Current Status** — donut chart plus a colour-keyed legend of the live status
  breakdown.
- **Strength Average by Day** — vertical bar chart of average strength % by day of
  week, revealing e.g. consistently weak Mondays.
- **Platoon Attendance** — horizontal bars of each platoon's average attendance %.

### Reporting Sick analytics
- Total RS events in range, and the single most frequent reporter.
- **RS trend** line chart of events per parade day.
- **Most RS Events** — top 8 soldiers, each tappable to open their full detail sheet.
- **Common RS Reasons** — top 6 free-text symptoms.

### Status history analytics
- **Status Frequency** — how often each status type was set in range.
- **Avg Duration** — average days per status type.
- **Most Status Changes** — top 8 soldiers by number of status history entries,
  tappable through to their history.
- **Common Status Reasons** — most frequently recorded reason text.

---

## 13. The Soldier Detail Sheet

Opened from almost anywhere a soldier appears (overview roster, search results,
strength modals, analytics leaderboards). Contains:

- **Current Status** block with all active status pills; tap to jump to the Edit
  Status sheet.
- **Reported sick today** toggle with a symptom field (when opened in a parade
  context).
- **Attendance tab** — paginated history (20 at a time) of every parade the soldier
  appears on, grouped under date dividers, showing the parade name, present/absent
  badge with the statuses that were active *on that date*, and any reporting-sick
  note. Each historical row can be **corrected in place**: mark present, or mark
  absent with a chosen status, reason, and day count. A search box filters by parade
  name, date, presence, or status.
- **Status tab** — the soldier's full status timeline: type, reason, start → end
  dates, and total-days badge. Individually deletable with the right permission.

---

## 14. The Battalion Hub

A four-tab section (Overview · Statistics · Conducts · Settings) that sits *above* the
company tabs. Battalion members land here by default; a "← Battalion" chip in the
company header returns to it.

### 14.1 Overview
- Date navigation (arrows, Today, calendar), constrained to today or earlier.
- **Parade type toggle** — First / Midday / Last.
- **Conducts row** — battalion conducts for the selected day; tapping one switches the
  entire strength view from the parade to that conduct's aggregate.
- **Aggregate card** — battalion present/total with a colour-coded percentage
  (green ≥85%, amber ≥70%, red below) and progress bar, company count, and a badge
  row aggregating status counts across the whole battalion.
- **Per-company cards** — each showing a Live/Locked/No-parade indicator, percentage,
  present/total, progress bar, and per-company status badges. Companies the user is a
  member of are tappable and switch the app into that company; others are marked
  "view only".
- **+ Create Company** for members with `manage_companies`.
- Pull-to-refresh and an explicit refresh button (data is already live; these exist as
  reassurance affordances).

**Denominator rule:** battalion strength is always *present out of the nominal roll*,
never out of only the accounted-for count. Each company's denominator comes from that
parade's frozen roll snapshot, falling back to the current active roster for legacy
parades. Status breakdowns for historical days are likewise scoped to the snapshot
roll, so past days reflect the strength as it actually was.

### 14.2 Statistics
- Range toggle: 7D / 30D / 90D.
- **Current Battalion Strength** card with percentage and bar.
- **Strength Trend (First Parade)** — a stacked per-day bar chart built from locked
  first-parade summaries across all companies.
- **Company Comparison** — every company ranked by current strength percentage with
  bars and present/total counts.
- **Status Breakdown** — aggregated status badges battalion-wide.

### 14.3 Conducts
A paginated, searchable browse view of every battalion conduct ever created.
Full-text search on conduct name (backed by a Convex search index), an optional date
filter, per-company participant-count badges, a "Companies can edit roll" badge, and
"Load more" pagination. Tapping a conduct deep-links into the Overview tab at that
conduct's date with it preselected.

### 14.4 Battalion conduct creation

A three-step sheet:
1. **Details** — name, date (calendar picker), participation requirements (same
   MC/RMJ/MC+/LD/LD+ picker as company conducts), and the
   **"allow companies to edit the nominal roll"** switch.
2. **Companies** — select which companies participate.
3. **Soldiers** — per-company platoon → section → soldier tree for choosing each
   company's nominal roll.

On save, the battalion conduct spawns one **child conduct inside each participating
company**, linked back to the parent. Editing the battalion conduct patches every
child, inserts children for newly-added companies, and cascade-deletes children for
companies dropped from the list. Deleting the battalion conduct cascade-deletes every
child conduct along with its attendance, remarks, and summary.

Building nominal rolls this way deliberately reads company org data **without**
requiring the battalion user to be a member of those companies — that is the whole
point of battalion-level conduct management.

### 14.5 Settings
- Rename the battalion (`manage_battalion`).
- **Roles** — create/edit/delete battalion roles with the 6-permission picker;
  presets are badged and name-locked.
- **Members** — list with admin badges and role names; per-member menu for Change
  Role, Make/Remove Admin, and Remove Member.
- **Pending Invitations** — with cancel, and an Invite User sheet (email + role).
- **Account** — Sign Out.
- **Danger Zone** — Leave Battalion, and Delete Battalion (blocked while any company
  still belongs to it).

---

## 15. Activity Log

A company-wide audit trail (`view_activity_log`) recording four action types:

| Type | Recorded when |
|---|---|
| `status_change` | A status is set, edited, removed, or all statuses cleared |
| `attendance_marked` | A soldier is marked present or absent on a parade |
| `reporting_sick` | Reporting-sick is set or cleared |
| `status_history_deleted` | A status history record is deleted |

Each entry captures who performed it, which soldier, full action detail (status type,
reason, day count, not-in-camp flag, parade type/name, presence), and a timestamp.

The Activity screen renders entries grouped under **day dividers**, each as a card
with a coloured left accent strip and a type badge, a human-readable description
("*Status set: MC, flu, 3D*", "*Absent (MC) — First Parade*", "*Reporting sick:
fever — Midday Parade*"), the acting user, and an SGT time stamp in `HHMMH` format.
Filter chips (All / Status / Attendance / Sick / Deleted), a free-text search across
soldier, action, and user, and 40-at-a-time pagination.

---

## 16. Notifications

Push notifications via Expo Push Service, sent best-effort from Convex mutations:

- **New join request** → all company admins.
- **Join request approved / rejected** → the requester.
- **Status cleared** → the section or platoon owner responsible for that soldier
  (deliberately *not* company-wide roles or admins, to avoid notification fatigue).

Push tokens are stored on the user record and updated from the client.

---

## 17. UI, Design, and Cross-Platform Behaviour

- **Component library** — an in-house set built on NativeWind: `Button`, `Card`,
  `Input`, `Select`, `Checkbox`, `Switch`, `Badge`, `Label`, `Dialog`, `Sheet`
  (bottom sheet via `@gorhom/bottom-sheet`), `Drawer`, `DataTable`, `Spinner`,
  `Toaster`, `DatePicker`/`CalendarSheet`, `SafeAreaView`, and a variant-driven
  `Text` (h1–h6 / p / small / muted / code).
- **Domain components** — `StatusPill`, `StatusPillGroup`, `EditStatusSheet`,
  `SoldierDetailSheet`, `BattalionConductSheet`, `PendingInvitations`.
- **Theming** — light and dark mode, auto-detected from the device but overridable
  with an in-app toggle present in both the company and battalion headers as well as
  the Manage tab. Charts, pills, and inputs all carry explicit dark variants.
- **Haptics** — tab presses use `expo-haptics` feedback.
- **Responsive** — content is centred and capped at 800px wide, so the web build and
  tablets read well rather than stretching.
- **Cross-platform dialogs** — native `Alert.alert` is replaced with the in-app
  `Dialog` component in most flows so web and mobile behave identically.
- **Error handling** — a root error boundary with distinct network-error and
  general-error screens, plus a `useNetworkConnection` hook backed by NetInfo.
- **Toasts** — a shared `toast` / `toastError` helper unwraps `ConvexError` messages
  so backend validation errors surface as readable text.

---

## 18. Performance Design

Several deliberate choices keep the app fast on large companies:

- **Split queries.** The parade screen uses two queries: a stable
  `getParadeStructure` (platoons/sections/soldiers — stays cached during
  parade-taking) and a volatile `getParadeLiveState` (attendance, remarks, statuses —
  re-runs on every tap). This prevents re-fetching the whole org tree on each mark.
- **Parade summaries.** Locking a parade writes a rollup document, so analytics and
  the battalion dashboard read one small document per parade instead of scanning the
  attendance table. Because summaries change only on lock/unlock, analytics queries
  don't re-run on every attendance tap.
- **Bulk-fetch + in-memory resolution.** Status history is fetched once per company
  and resolved per soldier in memory (`computeActiveStatusesAsOf`) rather than issuing
  one query per soldier.
- **Indexed reads throughout** — `by_clerkUserId`, `by_email`, `by_company`,
  `by_user`, `by_company_user`, `by_section`, `by_platoon`, `by_company_date`,
  `by_parade`, `by_parade_soldier`, `by_soldier_startDate`,
  `by_soldier_statusType_startDate`, `by_company_setAt`, `by_battalion`,
  `by_battalion_date`, `by_battalionConduct`, plus a full-text `search_name` index on
  battalion conducts.
- **Rounded time windows** in analytics so subscriptions are reused across navigation.
- **Paginated everything** — activity log, conduct browsing, soldier attendance
  history, and status history all page rather than loading unbounded lists.

---

## 19. Data Model Summary

| Table | Purpose |
|---|---|
| `users` | Clerk-linked user, email, push token, last active company/battalion |
| `battalions` | Top-level tenant |
| `battalionRoles` | Flat permission sets per battalion |
| `battalionMembers` | Battalion membership + admin flag + role |
| `battalionInvitations` | Pending battalion invites by email |
| `battalionConducts` | Battalion-wide activity, spawning child conducts per company |
| `companies` | Company, owned by a battalion |
| `roles` | Company roles: name, scope level, permission array, built-in flag |
| `companyMembers` | Company membership, admin flag, role, multi-select scope arrays |
| `companyInvitations` | Pending company invites by email |
| `joinRequests` | User-initiated join requests with resolution metadata |
| `platoons` / `sections` | Ordered org structure |
| `soldiers` | Roster entry with serial, rank, name, active flag, last-known grouping |
| `soldierStatuses` | Live status rows (fast path for today) |
| `soldierStatusHistory` | Full dated status timeline (source of truth for history) |
| `parades` | Parade or conduct: type, date, lock state, remarks, requirements, nominal roll snapshot, attached soldiers, battalion link |
| `paradeAttendance` | Per-soldier per-parade presence, participation, reporting sick |
| `paradeSoldierRemarks` | Per-soldier per-parade notes, independent of attendance |
| `paradeSummaries` | Locked-parade rollup for analytics and the battalion dashboard |
| `reportTemplates` | Named, placeholder-driven report templates |
| `activityLogs` | Audit trail of status, attendance, sick, and deletion actions |

---

## 20. Environment and Deployment

Required environment variables (`.env.local`):

| Variable | Purpose |
|---|---|
| `CONVEX_DEPLOYMENT` | Convex backend deployment ID |
| `EXPO_PUBLIC_CONVEX_URL` | Convex API endpoint |
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk public key |
| `EXPO_PUBLIC_GEMINI_API_KEY` | Google Gemini key for nominal-roll import |

Commands: `npm start` (Expo dev server), `npm run ios` / `android` / `web`,
`npm run lint`, `npx convex dev` (backend watch mode), `npx convex deploy`,
`npm run build:ios` / `build:android` (EAS).

Distribution is via EAS Build with over-the-air updates through EAS Update. The app
ships with a purple (`#5B21B6`) brand colour and the Fall in logo as icon, splash,
and notification icon.

---

## 21. Notable Constraints and Non-Features

Worth stating explicitly so generated documentation doesn't over-promise:

- **No test suite** is configured in the repository.
- **No email delivery** — invitations are surfaced in-app to the invitee's account
  and are not emailed out. The recipient must sign up or sign in with the invited
  email address to see them.
- **Company search is unscoped** — the join-request search returns companies across
  all battalions.
- **Analytics count only locked parades**, and the strength trend uses first parades
  only. Unlocked parades are invisible to analytics.
- **Battalion access is read-only with respect to company operations** — it never
  grants the ability to take a company's attendance or edit its soldiers.
- **AI extraction requires review** — the nominal-roll import always routes through a
  human review screen before anything is written.
- Day boundaries are hard-coded to **SGT (UTC+8)** throughout.
