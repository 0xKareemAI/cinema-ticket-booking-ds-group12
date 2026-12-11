#ifndef QUEUE_H
#define QUEUE_H

#include "Entities.h"

// ============================================================================
// File: Queue.h
// Owner: [Assign to Mohamed Al-Halisi]
// Purpose in Group 12: Waiting list for sold-out shows (FIFO: enqueue, dequeue,
//                      and display waiting customers).
// ============================================================================

struct QueueNode {
    WaitlistEntry data;
    QueueNode* next;

    QueueNode(const WaitlistEntry& entry) : data(entry), next(nullptr) {}
};

class WaitlistQueue {
private:
    QueueNode* frontNode;
    QueueNode* rearNode;
    int count;

public:
    WaitlistQueue();
    ~WaitlistQueue(); // Must free all dynamically allocated nodes!

    // TODO: Implement all methods below in src/Queue.cpp
    bool isEmpty() const;
    int size() const;

    void enqueue(const WaitlistEntry& entry);
    bool dequeue(WaitlistEntry& outEntry);
    bool peekFront(WaitlistEntry& outEntry) const;
    void display() const;
};

#endif // QUEUE_H
