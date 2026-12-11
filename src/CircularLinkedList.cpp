#include "../include/CircularLinkedList.h"

#include <iostream>

// ============================================================================
// File: CircularLinkedList.cpp
// Task: Circular Linked List for repeating movie schedules (Group 12)
// Invariant: when the list is not empty, tail->next == head.
// ============================================================================

// ---------------------------------------------------------------------------
// Constructor: start with an empty list.
// ---------------------------------------------------------------------------
CircularLinkedList::CircularLinkedList() : head(nullptr), tail(nullptr), count(0) {}

// ---------------------------------------------------------------------------
// Destructor: break the cycle first (tail->next = nullptr), then delete
// every node, otherwise the loop would never reach nullptr.
// ---------------------------------------------------------------------------
CircularLinkedList::~CircularLinkedList() {
    if (tail != nullptr) {
        tail->next = nullptr; // break the circle
    }

    CLLNode* current = head;
    while (current != nullptr) {
        CLLNode* nextNode = current->next;
        delete current;
        current = nextNode;
    }

    head = nullptr;
    tail = nullptr;
    count = 0;
}

// ---------------------------------------------------------------------------
// isEmpty: true when there are no schedules.
// ---------------------------------------------------------------------------
bool CircularLinkedList::isEmpty() const {
    return head == nullptr;
}

// ---------------------------------------------------------------------------
// size: number of schedules currently stored.
// ---------------------------------------------------------------------------
int CircularLinkedList::size() const {
    return count;
}

// ---------------------------------------------------------------------------
// insertSchedule: add the schedule at the end (after tail) and keep the
// list circular (tail->next == head).
// ---------------------------------------------------------------------------
void CircularLinkedList::insertSchedule(const Schedule& schedule) {
    CLLNode* newNode = new CLLNode(schedule);

    if (head == nullptr) {
        // First node points to itself.
        head = newNode;
        tail = newNode;
        newNode->next = newNode;
    } else {
        tail->next = newNode;
        newNode->next = head;
        tail = newNode;
    }

    ++count;
}

// ---------------------------------------------------------------------------
// deleteScheduleById: remove the first node whose scheduleId matches.
// Returns true if deleted, false if the list is empty or ID not found.
// ---------------------------------------------------------------------------
bool CircularLinkedList::deleteScheduleById(int scheduleId) {
    if (head == nullptr) {
        return false;
    }

    CLLNode* prev = tail; // node just before 'current' in the circle
    CLLNode* current = head;

    // Visit each node at most once (count nodes) to avoid an infinite loop.
    for (int i = 0; i < count; ++i) {
        if (current->data.scheduleId == scheduleId) {
            if (count == 1) {
                // Only element: list becomes empty.
                head = nullptr;
                tail = nullptr;
            } else {
                prev->next = current->next;
                if (current == head) {
                    head = current->next; // deleting the head
                }
                if (current == tail) {
                    tail = prev;          // deleting the tail
                }
            }
            delete current;
            --count;
            return true;
        }
        prev = current;
        current = current->next;
    }

    return false; // not found
}

// ---------------------------------------------------------------------------
// displayCycle: print all schedules starting from head, 'rounds' times.
// ---------------------------------------------------------------------------
void CircularLinkedList::displayCycle(int rounds) const {
    if (head == nullptr) {
        std::cout << "The schedule list is empty.\n";
        return;
    }
    if (rounds <= 0) {
        std::cout << "Invalid number of rounds: " << rounds << "\n";
        return;
    }

    CLLNode* current = head;
    for (int r = 1; r <= rounds; ++r) {
        std::cout << "--- Cycle " << r << " ---\n";
        for (int i = 0; i < count; ++i) {
            const Schedule& s = current->data;
            std::cout << "Schedule ID: " << s.scheduleId
                      << " | Movie ID: " << s.movieId
                      << " | Hall ID: " << s.hallId
                      << " | Date: " << s.date
                      << " | Time: " << s.showTime
                      << " | Price: " << s.ticketPrice << "\n";
            current = current->next;
        }
    }
}
