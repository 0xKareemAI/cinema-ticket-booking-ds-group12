# Group 12 — Presentation, 4-Min Video & Individual Assessment Guide

---

## 1. Presentation Outline (8–12 Slides)
- **Owners:** Ahmed Sameh (Slides 1–5) & Abdullah (Slides 6–10)
1. **Slide 1 — Title Slide:** Cinema & Event Ticket Booking System (Group 12), Al-Azhar University, 11 Member Names.
2. **Slide 2 — Problem & Objectives:** Real-world cinema booking challenges + goal of manual C++ DS implementation (no STL).
3. **Slide 3 — System Architecture & Entities:** `Movie`, `Hall` (2D Seat Matrix), `Schedule`, `Ticket`, `BookingAction`, `WaitlistEntry`.
4. **Slide 4 — Linked Lists (SLL, DLL, CLL):** How Movies, Schedules (forward/backward), and Repeating Schedules work.
5. **Slide 5 — Stack & Queue:** Booking Undo/History (LIFO) vs. Sold-out Waiting List (FIFO).
6. **Slide 6 — AVL Tree:** Movie ID indexing & LL/RR/LR/RL rotations.
7. **Slide 7 — Hash Table:** Fast Ticket Lookup with Separate Chaining.
8. **Slide 8 — Graph:** Adjacency List connecting Movies, Halls, and Schedules.
9. **Slide 9 — Searching, Sorting & Time Complexity:** Linear Search, Sorting, Binary Search + Complexity Table.
10. **Slide 10 — Team Responsibility Table & Conclusion:** Fair 11-member split + Q&A.

---

## 2. Recorded Demo Video Script (Strictly 4 Minutes)
- **Owners:** Amr (Recording/Editing) + Member 11 (Script/Voiceover)
- **0:00–0:30 (Intro & Sample Data):** Show Group 12 title, compile & run `main.cpp`, confirm `>= 20` sample movies are preloaded.
- **0:30–1:15 (Movies, Search & Sort):** Display movies (SLL & AVL in-order), run Linear Search by title, Sort by ID, and Binary Search by ID.
- **1:15–2:00 (Schedules & Seat Map):** Show Doubly Linked List (forward/backward), Circular Linked List (repeating cycle), and 2D Hall Seat Map.
- **2:00–2:50 (Booking, Hash Table, Stack & Queue):** Reserve a ticket -> lookup in Hash Table (`O(1)`) -> show Booking History (Stack) -> cancel/undo -> demonstrate Waitlist (Queue) on a full hall.
- **2:50–3:30 (Graph & Error Handling):** Display Movie–Hall–Schedule Graph connections. Enter invalid input (letters/out-of-range) to prove crash-free handling.
- **3:30–4:00 (Wrap-up):** Show clean exit (destructors freeing memory) and thank the professor.

---

## 3. Individual Assessment 60-Second Cheat Sheet
Every member must understand the **whole project** (cinema booking using 8 manual C++ data structures, no STL, `>= 20` records) AND explain **their own piece**:
- **Leader:** "I built the Graph (Adjacency List) connecting Movies, Halls, and Schedules, and integrated all 11 modules in `main.cpp`."
- **Ali Ebrahim:** "I built the AVL Tree (with LL/RR/LR/RL rotations for $O(\log n)$ movie ID search) and Hash Table (separate chaining for $O(1)$ ticket lookup)."
- **Ziad Shouq:** "I implemented the Singly Linked List for movie records and Circular Linked List for repeating daily schedules."
- **Ziad Hosny:** "I implemented the Doubly Linked List for forward/backward schedule browsing and Binary Search on sorted movies."
- **Abdullah Mousa:** "I implemented the Stack (LIFO) to track recent booking actions and support Undo."
- **Mohamed Al-Halisi:** "I implemented the Queue (FIFO) for the sold-out ticket waiting list."
- **Ahmed Sameh:** "I built `InputUtils` to validate user input so invalid entries never crash the menu."
- **Abdullah:** "I implemented Linear Search (by title) and the Sorting algorithm (by ID) on dynamic movie arrays."
- **Saif Ebrahim:** "I implemented the `Hall` 2D seat matrix (`bookSeat`, `cancelSeat`, `displaySeats`) and formatted the report."
- **Amr:** "I populated the sample `Movie` and `Schedule` structs in `SampleData.cpp` and recorded the 4-minute demo."
- **Member 11:** "I populated the remaining sample records/tickets (`>= 20` total) and verified memory cleanup (`new`/`delete`) and testing."
