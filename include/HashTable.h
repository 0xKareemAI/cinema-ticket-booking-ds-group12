#ifndef HASH_TABLE_H
#define HASH_TABLE_H

#include "Entities.h"

// ============================================================================
// File: HashTable.h
// Owner: [Assign to Leader (You) or Ali Ebrahim DS]
// Purpose in Group 12: Fast O(1) average Ticket lookup by ticketId using
//                      hashing + collision resolution (Separate Chaining).
// ============================================================================

struct HashNode {
    int key; // ticketId
    Ticket value;
    HashNode* next;

    HashNode(int k, const Ticket& t) : key(k), value(t), next(nullptr) {}
};

class HashTable {
private:
    static const int TABLE_SIZE = 31; // Prime number for better distribution
    HashNode* buckets[TABLE_SIZE];
    int count;

    int hashFunction(int ticketId) const;

public:
    HashTable();
    ~HashTable(); // Must free all linked chains in every bucket!

    // TODO: Implement all methods below in src/HashTable.cpp
    bool isEmpty() const;
    int size() const;

    void insertTicket(const Ticket& ticket);
    Ticket* searchTicket(int ticketId) const;
    bool removeTicket(int ticketId);
    void displayAllTickets() const;
};

#endif // HASH_TABLE_H
