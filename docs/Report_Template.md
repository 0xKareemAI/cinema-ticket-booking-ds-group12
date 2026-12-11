# Group 12 — Project Report Template (Target: 10–15 Pages)

Use this exact structure in Word / Google Docs to satisfy every section required in Section 5 of `Data_Structures_Lab_Project_Requirements.pdf`.

---

## Cover Page (Page 1)
- **University:** Al-Azhar University — Faculty of Science / Data Science
- **Course:** Data Structures Lab Project
- **Project Title:** Cinema and Event Ticket Booking System (Group 12)
- **Team Members & IDs:** List all 11 members (Leader marked)
- **Submission Date:** [Date]

---

## 1. Project Introduction and Objectives (1–1.5 pages)
- **Owner:** Mohamed Al-Halisi
- Explain the real-world problem: managing movies, halls, seats, show schedules, ticket bookings, cancellations, and sold-out waiting lists efficiently in C++ without STL containers.
- List objectives:
  1. Demonstrate manual implementation of Linked Lists (Singly, Doubly, Circular), Stack, Queue, AVL Tree, Hash Table, and Graph.
  2. Use `struct`s, pointers, and dynamic memory allocation (`new`/`delete`) safely without memory leaks.
  3. Analyze time complexity of core operations.

## 2. Problem Description (1 page)
- **Owner:** Mohamed Al-Halisi
- Describe the entities (`Movie`, `Hall` with 2D seat matrix, `Schedule`, `Ticket`, `BookingAction`, `WaitlistEntry`) and constraints (sold-out halls, fast ticket lookup, undo recent booking, repeating show schedules).

## 3. System Functionalities (1.5–2 pages)
- **Owner:** Abdullah Mousa
- Document the 15 menu options in `src/main.cpp`:
  - Movie management (Add, Delete, Display, Search by Title/ID, Sort)
  - Schedule management (Forward/Backward browsing, Repeating cycle)
  - Seat & Ticket management (2D Seat Map, Reserve, Cancel/Undo, Hash Lookup, Waitlist)
  - Relationship view (Movie–Hall–Schedule Graph)

## 4. Data Structures Used and Why (3–4 pages)
- **Owner:** Ziad Shouq DS (Linked Lists) + Ali Ebrahim DS (AVL/Hash) + Leader (Graph) + Abdullah Mousa / Mohamed Al-Halisi (Stack/Queue)
- Include a summary table + 1 short paragraph per DS explaining **why** it fits Group 12:
  1. **Singly Linked List (`SinglyLinkedList`)**: Dynamic movie catalog; easy insertion/deletion without fixed array size.
  2. **Doubly Linked List (`DoublyLinkedList`)**: Movie schedules; supports forward and backward showtime navigation.
  3. **Circular Linked List (`CircularLinkedList`)**: Repeating daily/weekly movie schedules; wraps seamlessly from last show to first.
  4. **Stack (`BookingStack`)**: Recent booking operations (LIFO); enables viewing latest actions and undoing the last booking.
  5. **Queue (`WaitlistQueue`)**: Waiting list for sold-out shows (FIFO); guarantees fair first-come, first-served ticketing.
  6. **AVL Tree (`AVLTree`)**: Movie ID indexing; self-balancing rotations (LL, RR, LR, RL) keep search at $O(\log n)$.
  7. **Hash Table (`HashTable`)**: Ticket lookup by `ticketId`; separate chaining resolves collisions in $O(1)$ average time.
  8. **Graph (`Graph`)**: Adjacency list representing relationships between Movies, Halls, and Show Schedules.

## 5. Algorithms Used (1–1.5 pages)
- **Owner:** Ziad Hosny + Abdullah
- **Linear Search:** Searching movies by `title` (unsorted text match).
- **Sorting (Bubble / Selection / Insertion Sort):** Sorting movie array by `id` before Binary Search.
- **Binary Search:** Searching sorted movie array by `id` in $O(\log n)$.
- **Input Validation & Memory Management:** Preventing invalid `std::cin` states and freeing all nodes in destructors.

## 6. Time Complexity Analysis (1–1.5 pages)
- **Owner:** Ziad Hosny + Leader
- *Requirement: Analyze at least 5 implemented operations based on your actual code.*

| Operation | Data Structure / Algorithm | Time Complexity | Explanation (Based on Actual Implementation) |
|-----------|----------------------------|-----------------|----------------------------------------------|
| Search Movie by ID | AVL Tree (`AVLTree::search`) | $O(\log n)$ | Tree height is balanced via LL/RR/LR/RL rotations, halving search space per step. |
| Lookup Ticket by ID | Hash Table (`HashTable::searchTicket`) | $O(1)$ avg, $O(n)$ worst | `ticketId % TABLE_SIZE` jumps to bucket; traverses short linked chain on collision. |
| Search Movie by Title | Linear Search (`linearSearchByTitle`) | $O(n)$ | Iterates sequentially over `n` movies comparing `title`. |
| Sort Movies by ID | Bubble / Selection / Insertion Sort | $O(n^2)$ | Nested loops compare/swap `n` elements in `Movie*` array. |
| Search Sorted Movies | Binary Search (`binarySearchById`) | $O(\log n)$ | Repeatedly checks middle index of sorted `Movie*` array. |
| Add to Waitlist / Undo | Queue `enqueue` / Stack `push` | $O(1)$ | Direct pointer update at `rearNode` / `topNode`. |

## 7. Team Organization & Responsibility Table (1 page)
- **Owner:** Saif Ebrahim
- Paste the 11-member Responsibility Table from `docs/Team_Plan_and_WhatsApp.md`.

## 8. Testing and Screenshots (2–3 pages)
- **Owner:** Abdullah Mousa + Member 11
- Show screenshots of:
  - Loading the `>= 20` sample records
  - Adding/searching/sorting movies
  - Viewing the 2D Hall Seat Map & booking a ticket
  - Sold-out waitlist (`Queue`) & Undo (`Stack`)
  - Ticket lookup (`HashTable`) & Graph connections (`Graph`)
  - Invalid input handling (e.g., entering letters instead of numbers, searching empty/missing IDs).
