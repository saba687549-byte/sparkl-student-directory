## Add centre filtering (TS5022)

Adds a centre selector to the student directory that works together with name/UID search.

### Done when
- **Filter records by centre:** the Centre dropdown is built from the centres in the sample records; choosing one shows only its students.
- **Clear the filter:** "All centres" (or the "Search all centres" button in the empty state) restores every record and keeps the search text.
- **Works with name or UID search:** centre, search text and "Include exited students" are applied in one `filterStudents` call, so none overrides another. Clearing the search keeps the centre.

### Implementation
- `index.html`: `#centre` selector, `setCentre()`, centre name in the count line and empty state, "Search all centres" recovery button.
- Accessibility: labelled native `<select>`; result count is an `aria-live="polite"` region that names the centre.

### Test evidence
- 17 automated Playwright checks, all passing (`python test_centre_filter.py`). Covers each centre, clearing, combined centre + name and centre + UID search, empty state, exited students under a filter, and accessibility attributes.
- Results table mapped to each requirement: see `TESTS.md`.
- Screenshots of six key states: `evidence/`.

All data is simulated; no real child is represented.
