# Centre filtering (TS5022) - implementation and test evidence

All data is simulated. No real child is represented.

## Done when -> where it is met

| Requirement | Implementation (`index.html`) | Test evidence |
| --- | --- | --- |
| Filter records by centre | `#centre` selector is filled from `DATA.centres`; `change` calls `setCentre()`, which sets `centreFilter`; `render()` passes it to `filterStudents` as `centreId` | Tests 2-4, screenshot `02-centre-C3.png` |
| Clear the filter, restoring all records | "All centres" (empty value) sets `centreFilter = null`; also the "Search all centres" button in the empty state | Tests 5, 11, 12, screenshot `03-cleared-back-to-all.png` |
| Use centre filter together with name or UID search | `render()` applies `centreId`, `query` and `includeExited` in one `filterStudents` call, so neither control overrides the other | Tests 6-10, screenshot `04-centre-C2-plus-name-search.png` |

## Behaviour

- Default is "All centres"; the list is built from the centres in the sample records.
- Choosing a centre shows only its students. Choosing "All centres" restores all records and keeps any search text.
- Clearing the search keeps the chosen centre.
- With no match, the empty state names the centre and offers "Search all centres" when another centre has a match (screenshot `05-empty-state-search-all-centres.png`).
- Exited students stay hidden under a centre filter unless "Include exited students" is ticked (screenshot `06-centre-C1-including-exited.png`).
- Changing centre hides any "Selected <student>" notice, because that student may no longer be in the list.

## Accessibility

- The selector has a visible `<label for="centre">`.
- The result count (`#count`) is an `aria-live="polite"` status region and names the centre, e.g. "1 of 3 active students match in Sim Centre East", so a screen reader announces each change.
- The selector is a native `<select>`, so it works with keyboard and touch.

## Automated browser tests (all 17 passed)

Run: `python test_centre_filter.py` (add `--screenshots evidence` to regenerate the PNGs).
Needs: `pip install playwright && playwright install chromium`.
Numbers are UID endings (SIM-000x).

| # | Test | Students shown |
| --- | --- | --- |
| 1 | Page load | 1-6, 8 |
| 2 | Centre C1 | 1, 2 |
| 3 | Centre C2 | 3, 4, 8 |
| 4 | Centre C3 | 5, 6 |
| 5 | Back to All centres | 1-6, 8 |
| 6 | C2 + "learner 03" | 3 |
| 7 | C2 + "sim0004" | 4 |
| 8 | Clear search in C2 (selector stays C2) | 3, 4, 8 |
| 9 | "04", then All centres (search text stays) | 4 |
| 10 | C3 + "SIM-0001" | empty state |
| 11 | "Search all centres" button | 1 |
| 12 | "Search all centres" resets selector to All | selector value empty |
| 13 | Count text names the centre | "... in Sim Centre East" |
| 14 | C1 hides exited student 7 | 1, 2 |
| 15 | C1 + include exited | 1, 2, 7 |
| 16 | Notice hides when centre changes | notice hidden |
| 17 | Selector labelled; count is `aria-live` | pass |

## Screenshots (`evidence/`)

1. `01-all-centres.png` - page load, all active students
2. `02-centre-C3.png` - filtered to C3
3. `03-cleared-back-to-all.png` - filter cleared, all records restored
4. `04-centre-C2-plus-name-search.png` - centre and name search together
5. `05-empty-state-search-all-centres.png` - no match in centre, with recovery button
6. `06-centre-C1-including-exited.png` - centre plus "Include exited students"
