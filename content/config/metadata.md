---
# Course details shown in the Quick links card (Assignments page).
# Only this front matter is read; the text below it is notes for editors.

canvas_url: "https://unca.instructure.com/courses/35167/assignments"

office_hours:
  days: "Tu & Th"
  time: "2:00–3:00 p.m."
  location: "Rhoades-Robinson 220"
  note: "or by appointment"

# Links that are not content pages. Shown before pages flagged with quick_link: 1.
links:
  - title: "Course resources"
    url: "/resources"
---

## Adding a page to Quick links

Add `quick_link: 1` to the front matter of any page in `content/assignments`, `content/activities`, `content/resources`, or a top-level page such as `content/syllabus.md`. Draft pages (`draft: 1`) are skipped.

Optional fields on that page:

- `quick_link_title`: a shorter label for the card. Defaults to the page `title`.
- `quick_link_order`: a number. Lower numbers come first; pages without one are sorted by label after the numbered ones.

To remove a field from the card, delete it here (for example, delete `office_hours` to hide the office hours box).
