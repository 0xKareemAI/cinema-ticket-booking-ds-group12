#ifndef SINGLY_LINKED_LIST_H
#define SINGLY_LINKED_LIST_H

#include "Entities.h"

// ============================================================================
// File: SinglyLinkedList.h
// Owner: [Assign to Ziad Shouq DS]
// Purpose in Group 12: Stores Movie records (insertion, deletion, searching,
//                      traversal, and exporting to array for Sorting/Binary Search).
// ============================================================================

struct SLLNode {
    Movie data;
    SLLNode* next;

    SLLNode(const Movie& m) : data(m), next(nullptr) {}
};

class SinglyLinkedList {
private:
    SLLNode* head;
    int count;

public:
    SinglyLinkedList();
    ~SinglyLinkedList(); // Must free all dynamically allocated nodes!

    // TODO: Implement all methods below in src/SinglyLinkedList.cpp
    bool isEmpty() const;
    int size() const;

    void insertMovie(const Movie& movie);
    bool deleteMovieById(int movieId);
    SLLNode* searchById(int movieId) const;
    SLLNode* searchByTitle(const std::string& title) const;
    void displayAll() const;

    // Helper for SearchSort: copies movies into a caller-allocated array
    void toArray(Movie* outArray, int maxSize) const;
};

#endif // SINGLY_LINKED_LIST_H
