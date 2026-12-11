#ifndef CIRCULAR_LINKED_LIST_H
#define CIRCULAR_LINKED_LIST_H

#include "Entities.h"

// ============================================================================
// File: CircularLinkedList.h
// Owner: [Assign to Ziad Shouq DS or Ziad Hosny]
// Purpose in Group 12: Represents repeating daily/weekly movie schedules
//                      (circular traversal across showtimes).
// ============================================================================

struct CLLNode {
    Schedule data;
    CLLNode* next;

    CLLNode(const Schedule& s) : data(s), next(nullptr) {}
};

class CircularLinkedList {
private:
    CLLNode* head;
    CLLNode* tail;
    int count;

public:
    CircularLinkedList();
    ~CircularLinkedList(); // Careful: break the cycle before deleting nodes!

    // TODO: Implement all methods below in src/CircularLinkedList.cpp
    bool isEmpty() const;
    int size() const;

    void insertSchedule(const Schedule& schedule);
    bool deleteScheduleById(int scheduleId);

    // Traverse N cycles or one full loop starting from head
    void displayCycle(int rounds = 1) const;
};

#endif // CIRCULAR_LINKED_LIST_H
