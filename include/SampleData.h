#ifndef SAMPLE_DATA_H
#define SAMPLE_DATA_H

// Forward declarations of system data structures
class SinglyLinkedList;
class DoublyLinkedList;
class CircularLinkedList;
class AVLTree;
class HashTable;
class Graph;
struct Hall;

// ============================================================================
// File: SampleData.h
// Owner: [Assign to Beginner/Mid Member - e.g., Saif Ebrahim / Amr]
// Description: Preloads at least 20 sample records (Movies, Halls, Schedules,
//              Tickets) so the application demonstrates all features immediately
//              (Mandatory Rule 7: >= 20 sample records).
// ============================================================================

namespace SampleData {

    // TODO: Implement in src/SampleData.cpp
    // Populate at least 20 Movie records, 4 Halls, 10+ Schedules, and sample Tickets
    // into all corresponding data structures.
    void loadAllSampleData(
        SinglyLinkedList& movieList,
        AVLTree& movieIndex,
        DoublyLinkedList& scheduleList,
        CircularLinkedList& repeatingSchedules,
        HashTable& ticketTable,
        Graph& cinemaGraph,
        Hall* halls,
        int hallCount
    );

} // namespace SampleData

#endif // SAMPLE_DATA_H
