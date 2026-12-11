# Group 12 — 6-Day Execution Plan & WhatsApp Guide

**Project:** Cinema and Event Ticket Booking System (C++ Menu-Driven Application)  
**Team Size:** 11 Members | **Deadline:** 6 Days  
**Rule Check:** No STL containers (`vector`, `list`, `stack`, `queue`, `map`, `set`, `unordered_map`), `>= 20` sample records, handle invalid input & empty structures, 10–15 page report, 8–12 slides, 4-minute demo video, and **every member must understand the whole project and explain at least one DS/algorithm**.

---

## 1. 11-Member Responsibility Matrix (Mapped to WhatsApp Poll)

| # | Member Name | Poll Level | C++ Code Ownership (`.cpp`) | Deliverable / Docs Ownership | Individual Assessment Topic to Explain |
|---|-------------|------------|-----------------------------|----------------------------|---------------------------------------|
| 1 | **You (Leader)** | All (Topics 1–8) | `Graph.cpp` + `HashTable.cpp` (or split HashTable with Ali) + `main.cpp` integration | Final code review, merge, & complexity check | **Graph (Adjacency List)** & system architecture |
| 2 | **Ali Ebrahim DS** | All (Topics 1–8) | `AVLTree.cpp` + `HashTable.cpp` helper | Technical review & help debug mid-level members | **AVL Tree (LL/RR/LR/RL Rotations)** & **Hash Table** |
| 3 | **Ziad Shouq DS** | Topics 1–5 | `SinglyLinkedList.cpp` + `CircularLinkedList.cpp` | Report: "Data Structures Used & Why" (Linked Lists) | **Singly & Circular Linked Lists** |
| 4 | **Ziad Hosny** | Topics 1–5 | `DoublyLinkedList.cpp` + `SearchSort.cpp` (Binary Search) | Report: "Algorithms Used" & Complexity table | **Doubly Linked List** & **Binary Search** |
| 5 | **Abdullah Mousa** | Topics 1, 3, 5 | `Stack.cpp` (Booking History / Undo) | Report: "System Functionalities" + Testing screenshots | **Stack (LIFO)** for booking history/undo |
| 6 | **Mohamed Al-Halisi** | Topics 1, 5 | `Queue.cpp` (Ticket Waiting List) | Report: "Introduction, Objectives & Problem Description" | **Queue (FIFO)** for sold-out waiting list |
| 7 | **Ahmed Sameh** | Topic 1 (Basics) | `InputUtils.cpp` (Input validation) | Presentation Slides (8–12 slides, Part 1: Intro + System) | **Input Validation** & **Linear Search / Menu loop** |
| 8 | **Abdullah** | Topic 1 (Basics) | `SearchSort.cpp` (Linear Search & Bubble/Selection Sort) | Presentation Slides (Part 2: DS & Complexity) | **Linear Search** & **Sorting Algorithm** |
| 9 | **Saif Ebrahim** | Unvoted ("New group") | `Hall` 2D Seat Matrix methods in `Entities.cpp` (`displaySeats`, `bookSeat`, `cancelSeat`) | Report formatting (10–15 pages) + Responsibility table | **2D Array Seat Matrix** & `struct Hall` |
| 10 | **Amr** | Unvoted ("New group") | `SampleData.cpp` (First 12 Movie records + Halls + Schedules) | 4-Minute Demo Video Recording & Editing | **Structs & Sample Data Initialization** |
| 11 | **Member 11** *(confirm name)* | Unvoted | `SampleData.cpp` (Remaining 8+ Movie records + Tickets) + `main.cpp` menu print/testing | Testing checklist (20+ records) + Video voiceover/script | **Dynamic Memory (`new`/`delete`) & `struct`s** |

> **Why this works:** Every single member—even beginners—writes real, self-contained C++ code they can easily understand and explain in 60 seconds during the individual assessment, while the 3 hardest structures (AVL, Hash Table, Graph) stay with the only 2 members who know them.

---

## 2. 6-Day Schedule (Start Today!)

| Day | Focus | What Must Be Done by Midnight |
|-----|-------|-------------------------------|
| **Day 1 (Today)** | **Setup & Kickoff** | Leader sends `include/*.h` + `src/main.cpp` + task table to WhatsApp. Confirm Member 11's name. Everyone opens their `.h` file and understands their `TODO`s. |
| **Day 2** | **Core Coding Part 1** | Beginners (`InputUtils`, `Hall` 2D seats, `LinearSearch`/`Sort`) + Mid-level (`SLL`, `DLL`, `CLL`, `Stack`, `Queue`) write their `.cpp` files. Leader & Ali start `AVLTree`, `HashTable`, `Graph`. |
| **Day 3** | **Core Coding Part 2 & Freeze** | **ALL `.cpp` files submitted to Leader on WhatsApp by 10 PM.** Leader & Ali test-compile each file individually. |
| **Day 4** | **Integration & 20+ Sample Data** | Leader + Ali wire all `.cpp` files into `src/main.cpp`, load `SampleData.cpp` (20+ movies, 4 halls, 10+ schedules, sample tickets), and fix all compiler/memory bugs. |
| **Day 5** | **Testing, Report & Slides** | Run full menu tests & take screenshots for the report. Report team finalizes the 10–15 page PDF. Slides team finalizes 8–12 slides. |
| **Day 6** | **4-Min Video & Mock Q&A** | Record the 4-minute demo video using the 20+ sample records. Run a 20-minute voice call on WhatsApp where each of the 11 members practices explaining their DS/algorithm + overall project flow. |

---

## 3. Ready-to-Send WhatsApp Messages

### Message 1: Kickoff & Task Assignment (Send Today)
> **Salam everyone — Group 12 (Cinema & Event Ticket Booking System) 🎬**
> We have **6 days** until submission. Based on the skill poll, I've split the work fairly so everyone has a clear, manageable C++ part AND a deliverable part (required because the prof will ask *every* member individually).
>
> **How we will work:**
> - I created the `.h` header files with exact `TODO`s and `main.cpp`.
> - **Do NOT change function names or parameters in the `.h` files!** Just create your `.cpp` file and implement the `TODO`s.
> - **No STL containers** (`vector`, `list`, `stack`, `queue`, `map`, `set`, `unordered_map` are banned).
>
> **Task Assignments:**
> - **Me (Leader):** `Graph.cpp` + `main.cpp` integration
> - **Ali Ebrahim:** `AVLTree.cpp` + `HashTable.cpp`
> - **Ziad Shouq:** `SinglyLinkedList.cpp` + `CircularLinkedList.cpp` + Report (Linked Lists section)
> - **Ziad Hosny:** `DoublyLinkedList.cpp` + Binary Search (`SearchSort.cpp`) + Complexity Table
> - **Abdullah Mousa:** `Stack.cpp` + Report (Functionalities & Screenshots)
> - **Mohamed Al-Halisi:** `Queue.cpp` + Report (Intro & Problem Description)
> - **Ahmed Sameh:** `InputUtils.cpp` + Slides (Part 1)
> - **Abdullah:** Linear Search & Sort (`SearchSort.cpp`) + Slides (Part 2)
> - **Saif Ebrahim:** `Hall` 2D Seat Matrix (`Entities.cpp`) + Final Report Formatting
> - **Amr:** `SampleData.cpp` (Movies 1–12 + Schedules) + 4-min Demo Video
> - **[Member 11 - reply with your name!]:** `SampleData.cpp` (Movies 13–20 + Tickets) + Testing Checklist
>
> **Deadline for your `.cpp` file: Day 3 at 10:00 PM.** Reply "Done ✅" once you've downloaded the zip and seen your `.h` file!

### Message 2: Day 3 Check-in Reminder
> **Day 3 Check-in ⏰**
> Please send your `.cpp` file here (or in DM) before **10:00 PM tonight** so Ali and I can integrate everything into `main.cpp` tomorrow. If you're stuck on a pointer/bug, send a screenshot now—don't wait until tonight!

### Message 3: Day 6 Individual Assessment Prep
> **Final Prep Call Tonight (20 mins) 🎤**
> Remember: the prof grades **individual understanding** of the whole project + your own DS. Tonight we'll do a quick run-through where each person explains their DS in 60 seconds using the cheat sheet in `docs/Presentation_and_Video_Guide.md`.
