#ifndef SEARCH_SORT_H
#define SEARCH_SORT_H

#include "Entities.h"
#include <string>

// ============================================================================
// File: SearchSort.h
// Owner: [Assign to Ziad Hosny / Abdullah]
// Description: Mandatory Searching & Sorting algorithms (no STL sort/find):
//              - Linear Search (by Movie Title)
//              - Sorting Algorithm: Bubble / Selection / Insertion Sort (by ID or Rating)
//              - Binary Search (on sorted Movie array by ID)
// ============================================================================

namespace SearchSort {

    // TODO: Implement in src/SearchSort.cpp

    // Linear Search: returns index of movie matching title (case-insensitive or exact), or -1 if not found.
    int linearSearchByTitle(const Movie* movies, int count, const std::string& title);

    // Sorting: sort dynamic array of Movie records in ascending order by Movie::id.
    // Choose and document ONE: Bubble Sort, Selection Sort, or Insertion Sort.
    void sortMoviesById(Movie* movies, int count);

    // Binary Search: searches a SORTED array of Movie records by Movie::id.
    // Returns index if found, or -1 if not found.
    int binarySearchById(const Movie* movies, int count, int targetId);

} // namespace SearchSort

#endif // SEARCH_SORT_H
