# Use cases

Black-box test script for gufime.com. A tester needs only a browser and this folder. Every use case is written from the reader's side: what they do, and what they see. UC IDs are stable; never renumber them. Add a use case only for a goal no existing one covers; another device, input, setting, or failure is a step in that goal's use case.

Actor: **Reader**, an anonymous visitor. The site has no accounts.

| Area | File | UC IDs |
|---|---|---|
| Home | [site.md](site.md) | UC-01 to UC-03 |
| Works | [site.md](site.md) | UC-04 to UC-07 |
| Authors | [site.md](site.md) | UC-08 to UC-10 |
| Navigation and appearance | [site.md](site.md) | UC-11 to UC-13 |

## Not covered

Whether the numbers are correct. dbt tests cover the data.
