#include "../include/DoublyLinkedList.h"
#include <iostream>

using namespace std;

DoublyLinkedList::DoublyLinkedList() {
    head = nullptr;
    tail = nullptr;
    count = 0;
}

DoublyLinkedList::~DoublyLinkedList() {
    DLLNode* current = head;
    while (current != nullptr) {
        DLLNode* nextNode = current->next;
        delete current;
        current = nextNode;
    }
    head = nullptr;
    tail = nullptr;
    count = 0;
}

bool DoublyLinkedList::isEmpty() const {
    return count == 0;
}

int DoublyLinkedList::size() const {
    return count;
}

void DoublyLinkedList::insertSchedule(const Schedule& schedule) {
    DLLNode* newnode = new DLLNode(schedule);
    if (head == nullptr) {
        head = newnode;
        tail = newnode;
    } else {
        tail->next = newnode;
        newnode->prev = tail;
        tail = newnode;
    }
    count++;
}

DLLNode* DoublyLinkedList::searchById(int scheduleId) const {
    DLLNode* current = head;
    while (current != nullptr) {
        if (current->data.scheduleId == scheduleId) {
            return current;
        }
        current = current->next;
    }
    return nullptr;
}

bool DoublyLinkedList::deleteScheduleById(int scheduleId) {
    DLLNode* target = searchById(scheduleId);
    if (target == nullptr) {
        return false;
    }
    if (head == target && tail == target) {
        head = nullptr;
        tail = nullptr;
    } else if (target == head) {
        head = head->next;
        head->prev = nullptr;
    } else if (target == tail) {
        tail = tail->prev;
        tail->next = nullptr;
    } else {
        target->prev->next = target->next;
        target->next->prev = target->prev;
    }
    delete target;
    count--;
    return true;
}

void DoublyLinkedList::displayForward() const {
    if (isEmpty()) {
        cout << "No schedules available.\n";
        return;
    }
    DLLNode* current = head;
    cout << "--- Movie Schedules (Forward) ---\n";
    while (current != nullptr) {
        cout << "Schedule ID: " << current->data.scheduleId
             << " | Movie ID: " << current->data.movieId
             << " | Hall ID: " << current->data.hallId
             << " | Date: " << current->data.date
             << " | Time: " << current->data.showTime
             << " | Price: " << current->data.ticketPrice << "\n";
        current = current->next;
    }
}

void DoublyLinkedList::displayBackward() const {
    if (isEmpty()) {
        cout << "No schedules available.\n";
        return;
    }
    DLLNode* current = tail;
    cout << "--- Movie Schedules (Backward) ---\n";
    while (current != nullptr) {
        cout << "Schedule ID: " << current->data.scheduleId
             << " | Movie ID: " << current->data.movieId
             << " | Hall ID: " << current->data.hallId
             << " | Date: " << current->data.date
             << " | Time: " << current->data.showTime
             << " | Price: " << current->data.ticketPrice << "\n";
        current = current->prev;
    }
}
