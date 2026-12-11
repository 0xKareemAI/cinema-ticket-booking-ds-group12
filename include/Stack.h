#ifndef STACK_H
#define STACK_H

#include "Entities.h"

// ============================================================================
// File: Stack.h
// Owner: [Assign to Abdullah Mousa]
// Purpose in Group 12: Tracks recent booking/cancellation operations (LIFO)
//                      for displaying recent history and supporting Undo.
// ============================================================================

struct StackNode {
    BookingAction data;
    StackNode* next;

    StackNode(const BookingAction& action) : data(action), next(nullptr) {}
};

class BookingStack {
private:
    StackNode* topNode;
    int count;

public:
    BookingStack();
    ~BookingStack(); // Must free all dynamically allocated nodes!

    // TODO: Implement all methods below in src/Stack.cpp
    bool isEmpty() const;
    int size() const;

    void push(const BookingAction& action);
    bool pop(BookingAction& outAction);
    bool peek(BookingAction& outAction) const;
    void displayHistory() const;
};

#endif // STACK_H
