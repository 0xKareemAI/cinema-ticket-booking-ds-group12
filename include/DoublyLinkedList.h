#ifndef DOUBLY_LINKED_LIST_H
#define DOUBLY_LINKED_LIST_H

#include "Entities.h"

// ============================================================================
// File: DoublyLinkedList.h
// Owner: [Assign to Ziad Hosny]
// Purpose in Group 12: Stores Movie schedules with forward and backward
//                      traversal (e.g., browse next/previous showtimes).
// ============================================================================

struct DLLNode {
    Schedule data;
    DLLNode* prev;
    DLLNode* next;

    DLLNode(const Schedule& s) : data(s), prev(nullptr), next(nullptr) {}
};

class DoublyLinkedList {
private:
    DLLNode* head;
    DLLNode* tail;
    int count;

public:
    DoublyLinkedList();
    ~DoublyLinkedList(); // Must free all dynamically allocated nodes!

    // TODO: Implement all methods below in src/DoublyLinkedList.cpp
    bool isEmpty() const;
    int size() const;

    void insertSchedule(const Schedule& schedule);
    bool deleteScheduleById(int scheduleId);
    DLLNode* searchById(int scheduleId) const;

    void displayForward() const;
    void displayBackward() const;
};

#endif // DOUBLY_LINKED_LIST_H
