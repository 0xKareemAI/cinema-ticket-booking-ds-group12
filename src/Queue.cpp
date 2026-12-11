#include <iostream>
#include "../include/Queue.h"
using namespace std;
WaitlistQueue::WaitlistQueue() {
    frontNode = nullptr;
    rearNode = nullptr;
    count = 0;
}
bool WaitlistQueue::isEmpty() const {
    return count == 0;
}

int WaitlistQueue::size() const {
    return count;
}
void WaitlistQueue::enqueue(const WaitlistEntry& entry) {
    QueueNode* newNode = new QueueNode(entry);

    if (rearNode == nullptr) {
        frontNode = newNode;
        rearNode = newNode;
    } else {
        rearNode->next = newNode;
        rearNode = newNode;
    }

    count++;
}
bool WaitlistQueue::dequeue(WaitlistEntry& outEntry) {
    if (isEmpty()) {
        return false;
    }

    outEntry = frontNode->data;

    QueueNode* temp = frontNode;
    frontNode = frontNode->next;
    delete temp;

    count--;

    if (count == 0) {
        rearNode = nullptr;
    }

    return true;
}
bool WaitlistQueue::peekFront(WaitlistEntry& outEntry) const {
    if (isEmpty()) {
        return false;
    }

    outEntry = frontNode->data;
    return true;
}
void WaitlistQueue::display() const {
    if (isEmpty()) {
        cout << "No one is waiting." << endl;
        return;
    }

    QueueNode* current = frontNode;
    while (current != nullptr) {
        cout << current->data.scheduleId << " - "
             << current->data.customerName << " - "
             << current->data.phone << endl;
        current = current->next;
    }
}
WaitlistQueue::~WaitlistQueue() {
    QueueNode* current = frontNode;
    while (current != nullptr) {
        QueueNode* nextNode = current->next;
        delete current;
        current = nextNode;
    }
    frontNode = nullptr;
    rearNode = nullptr;
    count = 0;
}