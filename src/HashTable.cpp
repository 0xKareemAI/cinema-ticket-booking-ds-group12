#include "../include/HashTable.h"
#include<iostream>
HashTable::HashTable(){
count = 0;
for(int i=0;i<TABLE_SIZE;i++){
    buckets[i] = nullptr;
}
}
HashTable::~HashTable(){
for(int i=0;i<TABLE_SIZE;i++){
    HashNode* current = buckets[i];
    while(current != nullptr){
        HashNode* nextNode = current->next;
        delete current;
        current = nextNode;
    }
    buckets[i] = nullptr;
}
count = 0;
}
int HashTable::hashFunction(int ticketId) const {
    int index = ticketId % TABLE_SIZE;
    if (index < 0) {
        index += TABLE_SIZE; // Ensure non-negative index
    }
    return index;
}
bool HashTable::isEmpty() const {
    return count == 0;
}
int HashTable::size() const {
    return count;
}
Ticket* HashTable::searchTicket(int ticketId) const {
    if(isEmpty()) {
        return nullptr; // Hash table is empty
    }
    int index = hashFunction(ticketId);
    HashNode* current = buckets[index];
    while (current != nullptr) {
        if (current->key == ticketId) {
            return &(current->value);
        }
        current = current->next;
    }
    return nullptr; // Ticket not found
}
bool HashTable::removeTicket(int ticketId) {
    if (isEmpty()) {
        return false; // Hash table is empty
    }
    int index = hashFunction(ticketId);
    HashNode* current = buckets[index];
    HashNode* prev = nullptr;
    while (current != nullptr) {
        if (current->key == ticketId) {
            if (prev == nullptr) {
                // Removing the first node in the chain
                buckets[index] = current->next;
            } else {
                prev->next = current->next;
            }
            delete current;
            count--;
            return true; // Ticket removed successfully
        }
        prev = current;
        current = current->next;
    }
    return false; // Ticket not found
}
void HashTable::insertTicket(const Ticket& ticket) {
    int index = hashFunction(ticket.ticketId);
    HashNode* current = buckets[index];
    while (current != nullptr) {
        if (current->key == ticket.ticketId) {
            // Ticket with the same ID already exists, update the value
            current->value = ticket;
            return;
        }
        current = current->next;
    }
    HashNode* newNode = new HashNode(ticket.ticketId, ticket);
    newNode->next = buckets[index];
    buckets[index] = newNode;
    count++;
}
void HashTable::displayAllTickets() const {
    if (isEmpty()) {
        std::cout << "No tickets available." << std::endl;
        return;
    }
    std::cout << "All Tickets in Hash Table:" << std::endl;
    for (int i = 0; i < TABLE_SIZE; ++i) {
        HashNode* current = buckets[i];
        while (current != nullptr) {
            const Ticket& ticket = current->value;
            std::cout << "Ticket ID: " << ticket.ticketId
                      << ", Schedule ID: " << ticket.scheduleId
                      << ", Movie ID: " << ticket.movieId
                      << ", Hall ID: " << ticket.hallId
                      << ", Customer Name: " << ticket.customerName
                      << ", Seat Row: " << ticket.seatRow
                      << ", Seat Col: " << ticket.seatCol
                      << ", Is Cancelled: " << (ticket.isCancelled ? "Yes" : "No")
                      << std::endl;
            current = current->next;
        }
    }
}
