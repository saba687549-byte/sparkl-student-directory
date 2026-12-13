# Centre filtering (TS5022)

## Selector behaviour
- The list is filled from the centres in the sample records; default is "All centres".
- Choosing a centre shows only its students.
- Choosing "All centres" restores all records and keeps the search text.
- Centre and name/UID search apply together; clearing the search keeps the centre.
- With no match, the page offers "Search all centres" when another centre has a match.

## Tests (all passed)
Numbers are UID endings (SIM-000x). Data is simulated; exited students are hidden.

| Test | Students shown |
| --- | --- |
| Page load | 1-6, 8 |
| C1 / C2 / C3 | 1,2 / 3,4,8 / 5,6 |
| Back to All centres | 1-6, 8 |
| C2 + "learner 03" | 3 |
| C2 + "sim0004" | 4 |
| Clear search in C2 | 3,4,8 (centre kept) |
| "04", then All centres | 4 (search kept) |
| C3 + "SIM-0001" | empty state |
| "Search all centres" button | 1 |
