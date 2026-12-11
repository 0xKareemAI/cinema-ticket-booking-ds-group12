#include <iostream>
#include "../include/Stack.h"

using namespace std;

BookingStack::BookingStack() {
    topNode = nullptr;
    count = 0;
}

bool BookingStack::isEmpty() const {
    return topNode == nullptr;
}

int BookingStack::size() const {
    return count;
}

void BookingStack::push(const BookingAction& action) {
    StackNode* newNode = new StackNode(action);
    newNode->next = topNode;
    topNode = newNode;
    count++;
}

bool BookingStack::peek(BookingAction& outAction) const {
    if (isEmpty()) return false;
    outAction = topNode->data;
    return true;
}

bool BookingStack::pop(BookingAction& outAction) {
    if (isEmpty()) return false;
    outAction = topNode->data;
    StackNode* temp = topNode;
    topNode = topNode->next;
    delete temp;
    count--;
    return true;
}

void BookingStack::displayHistory() const {
    if (isEmpty()) {
        cout << "No booking history available." << endl;
        return;
    }
    StackNode* current = topNode;
    while (current != nullptr) {
        cout << "Action: " << current->data.actionType
             << " | Ticket ID: " << current->data.ticket.ticketId
             << " | Schedule ID: " << current->data.ticket.scheduleId
             << " | Customer: " << current->data.ticket.customerName
             << " | Seat: (" << current->data.ticket.seatRow
             << ", " << current->data.ticket.seatCol << ")" << endl;
        current = current->next;
    }
}

BookingStack::~BookingStack() {
    while (!isEmpty()) {
        StackNode* temp = topNode;
        topNode = topNode->next;
        delete temp;
    }
    count = 0;
}
