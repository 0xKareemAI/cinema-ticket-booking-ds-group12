# Group 12 — Cinema and Event Ticket Booking System (C++)

Al-Azhar University — Data Science Program | Data Structures Lab Project (11 Members)

## Workspace Structure

- **`include/`** — 12 C++ header interfaces (`.h`) for all entities, utilities, and manual data structures (no STL containers).
- **`src/`** — 13 integrated C++ implementation files (`.cpp`) + `main.cpp`.
- **`submission/`** — Ready-to-submit deliverables:
  - `Group12_Project_Report.pdf` & `Group12_Project_Report.html`
  - `Group12_Presentation.pdf` & `Group12_Presentation.html`
  - `Group12_CheatSheet.html` (Individual Assessment prep for all 11 members)
- **`screenshots/`** — 6 captured terminal screenshots from `cinema_app.exe` testing all features & invalid input handling.
- **`docs/`** — Project requirements PDF, 6-day team plan, WhatsApp messages, report/slide templates, and Arabic team guides (`Group12_Tasks_AR.html`, `HOW_TO_START_AR.txt`).
- **`build/`** — Compiled `.obj` object files.
- **`archive/`** — Original raw submissions from team members (`member_deliverables/`).
- **`cinema_app.exe`** — Compiled Windows executable (ready to run).

## Build & Run (Visual Studio / MSVC)

```cmd
"C:\Program Files\Microsoft Visual Studio\18\Community\VC\Auxiliary\Build\vcvars64.bat"
cl /EHsc /std:c++17 /W3 /Iinclude /Fobuild\ src\*.cpp /Fe:cinema_app.exe
cinema_app.exe
```
