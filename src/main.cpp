#include <iostream>
#include "../include/Entities.h"
#include "../include/InputUtils.h"
#include "../include/SearchSort.h"
#include "../include/SinglyLinkedList.h"
#include "../include/DoublyLinkedList.h"
#include "../include/CircularLinkedList.h"
#include "../include/Stack.h"
#include "../include/Queue.h"
#include "../include/AVLTree.h"
#include "../include/HashTable.h"
#include "../include/Graph.h"
#include "../include/SampleData.h"

// ============================================================================
// Group 12: Cinema and Event Ticket Booking System
// File: src/main.cpp
// ============================================================================

void printMainMenu() {
    std::cout << "\n=============================================\n";
    std::cout << "   GROUP 12: CINEMA TICKET BOOKING SYSTEM\n";
    std::cout << "=============================================\n";
    std::cout << " 1. Add Movie (SLL + AVL + Graph)\n";
    std::cout << " 2. Delete Movie by ID (SLL)\n";
    std::cout << " 3. Display All Movies (SLL & Sorted AVL)\n";
    std::cout << " 4. Search Movie by Title (Linear Search)\n";
    std::cout << " 5. Search Movie by ID (AVL Tree & Binary Search)\n";
    std::cout << " 6. Sort Movies by ID (Insertion Sort)\n";
    std::cout << " 7. View Movie Schedules Forward/Backward (DLL)\n";
    std::cout << " 8. View Repeating Schedules Cycle (Circular LL)\n";
    std::cout << " 9. View Hall Seat Map (2D Array)\n";
    std::cout << "10. Reserve Ticket (Seat + Hash Table + Stack / Queue Waitlist)\n";
    std::cout << "11. Cancel Ticket / Undo Last Booking (Hash Table + Stack)\n";
    std::cout << "12. Lookup Ticket by ID (Hash Table)\n";
    std::cout << "13. View Waiting List (Queue)\n";
    std::cout << "14. View Recent Booking History (Stack)\n";
    std::cout << "15. View Movie-Hall-Schedule Graph (Graph)\n";
    std::cout << " 0. Exit\n";
    std::cout << "=============================================\n";
}

int main() {
    SinglyLinkedList movieList;
    AVLTree movieIndex;
    DoublyLinkedList scheduleList;
    CircularLinkedList repeatingSchedules;
    WaitlistQueue waitlist;
    BookingStack bookingHistory;
    HashTable ticketTable;
    Graph cinemaGraph;

    const int HALL_COUNT = 4;
    Hall halls[HALL_COUNT] = {
        Hall(1, "Hall A - IMAX"),
        Hall(2, "Hall B - VIP"),
        Hall(3, "Hall C - Standard"),
        Hall(4, "Hall D - 3D")
    };

    SampleData::loadAllSampleData(
        movieList, movieIndex, scheduleList, repeatingSchedules,
        ticketTable, cinemaGraph, halls, HALL_COUNT
    );

    int nextTicketId = 5007;
    int choice = -1;

    do {
        printMainMenu();
        choice = InputUtils::readInt("Enter choice", 0, 15);

        switch (choice) {
            case 1: {
                int id = InputUtils::readInt("Enter Movie ID", 1, 99999);
                std::string title = InputUtils::readNonEmptyString("Enter Movie Title: ");
                std::string genre = InputUtils::readNonEmptyString("Enter Genre: ");
                int duration = InputUtils::readInt("Enter Duration (mins)", 30, 400);
                double rating = InputUtils::readDouble("Enter Rating", 0.0, 10.0);

                Movie m(id, title, genre, duration, rating);
                movieList.insertMovie(m);
                movieIndex.insert(m);
                cinemaGraph.addVertex(m.id, "MOVIE", m.title);
                std::cout << "Movie added successfully.\n";
                break;
            }
            case 2: {
                if (movieList.isEmpty()) {
                    std::cout << "Movie list is empty.\n";
                    break;
                }
                int id = InputUtils::readInt("Enter Movie ID to delete", 1, 99999);
                if (movieList.deleteMovieById(id)) {
                    std::cout << "Movie deleted from catalog.\n";
                } else {
                    std::cout << "Movie ID not found.\n";
                }
                break;
            }
            case 3: {
                movieList.displayAll();
                std::cout << "\n--- AVL Tree (Sorted by ID) ---\n";
                movieIndex.displayInOrder();
                break;
            }
            case 4: {
                if (movieList.isEmpty()) {
                    std::cout << "Movie list is empty.\n";
                    break;
                }
                int n = movieList.size();
                Movie* arr = new Movie[n];
                movieList.toArray(arr, n);
                std::string title = InputUtils::readNonEmptyString("Enter Movie Title to search: ");
                int idx = SearchSort::linearSearchByTitle(arr, n, title);
                if (idx != -1) {
                    std::cout << "Found -> ID: " << arr[idx].id
                              << " | Title: " << arr[idx].title
                              << " | Genre: " << arr[idx].genre
                              << " | Rating: " << arr[idx].rating << "\n";
                } else {
                    std::cout << "Movie not found.\n";
                }
                delete[] arr;
                break;
            }
            case 5: {
                if (movieList.isEmpty()) {
                    std::cout << "Movie list is empty.\n";
                    break;
                }
                int id = InputUtils::readInt("Enter Movie ID to search", 1, 99999);
                AVLNode* found = movieIndex.search(id);
                if (found != nullptr) {
                    std::cout << "[AVL Tree] Found -> " << found->data.title
                              << " (" << found->data.genre << ", "
                              << found->data.rating << ")\n";
                } else {
                    std::cout << "[AVL Tree] Movie ID not found.\n";
                }

                int n = movieList.size();
                Movie* arr = new Movie[n];
                movieList.toArray(arr, n);
                SearchSort::sortMoviesById(arr, n);
                int bIdx = SearchSort::binarySearchById(arr, n, id);
                if (bIdx != -1) {
                    std::cout << "[Binary Search] Found at sorted index " << bIdx
                              << " -> " << arr[bIdx].title << "\n";
                } else {
                    std::cout << "[Binary Search] Movie ID not found.\n";
                }
                delete[] arr;
                break;
            }
            case 6: {
                if (movieList.isEmpty()) {
                    std::cout << "Movie list is empty.\n";
                    break;
                }
                int n = movieList.size();
                Movie* arr = new Movie[n];
                movieList.toArray(arr, n);
                SearchSort::sortMoviesById(arr, n);
                std::cout << "--- Sorted Movies by ID ---\n";
                for (int i = 0; i < n; ++i) {
                    std::cout << "ID: " << arr[i].id << " | " << arr[i].title << "\n";
                }
                delete[] arr;
                break;
            }
            case 7: {
                scheduleList.displayForward();
                std::cout << "\n";
                scheduleList.displayBackward();
                break;
            }
            case 8: {
                int rounds = InputUtils::readInt("How many cycles to display?", 1, 5);
                repeatingSchedules.displayCycle(rounds);
                break;
            }
            case 9: {
                int hNum = InputUtils::readInt("Select Hall", 1, HALL_COUNT);
                halls[hNum - 1].displaySeats();
                break;
            }
            case 10: {
                int schedId = InputUtils::readInt("Enter Schedule ID (e.g. 201-212)", 1, 99999);
                DLLNode* schedNode = scheduleList.searchById(schedId);
                if (schedNode == nullptr) {
                    std::cout << "Schedule ID not found.\n";
                    break;
                }
                int hIdx = schedNode->data.hallId - 1;
                if (hIdx < 0 || hIdx >= HALL_COUNT) {
                    std::cout << "Invalid hall for this schedule.\n";
                    break;
                }
                if (!halls[hIdx].hasAvailableSeat()) {
                    std::cout << "Hall is SOLD OUT! Adding you to the waiting list.\n";
                    std::string name = InputUtils::readNonEmptyString("Customer Name: ");
                    std::string phone = InputUtils::readNonEmptyString("Phone: ");
                    waitlist.enqueue(WaitlistEntry(schedId, name, phone));
                    std::cout << "Added to waiting list.\n";
                    break;
                }
                halls[hIdx].displaySeats();
                int r = InputUtils::readInt("Select Seat Row", 0, MAX_ROWS - 1);
                int c = InputUtils::readInt("Select Seat Col", 0, MAX_COLS - 1);
                if (halls[hIdx].bookSeat(r, c)) {
                    std::string name = InputUtils::readNonEmptyString("Customer Name: ");
                    Ticket t(nextTicketId++, schedId, schedNode->data.movieId, halls[hIdx].hallId, name, r, c);
                    ticketTable.insertTicket(t);
                    bookingHistory.push(BookingAction("BOOK", t));
                    std::cout << "Ticket booked! Your Ticket ID is: " << t.ticketId << "\n";
                }
                break;
            }
            case 11: {
                BookingAction lastAction;
                if (!bookingHistory.pop(lastAction)) {
                    std::cout << "No recent booking actions to undo.\n";
                    break;
                }
                if (lastAction.actionType == "BOOK") {
                    int hIdx = lastAction.ticket.hallId - 1;
                    if (hIdx >= 0 && hIdx < HALL_COUNT) {
                        halls[hIdx].cancelSeat(lastAction.ticket.seatRow, lastAction.ticket.seatCol);
                    }
                    ticketTable.removeTicket(lastAction.ticket.ticketId);
                    std::cout << "Undid booking for Ticket ID: " << lastAction.ticket.ticketId << "\n";
                    if (!waitlist.isEmpty()) {
                        WaitlistEntry nextCustomer;
                        waitlist.dequeue(nextCustomer);
                        std::cout << "Notifying next customer on waitlist: " << nextCustomer.customerName
                                  << " (" << nextCustomer.phone << ")\n";
                    }
                }
                break;
            }
            case 12: {
                int tId = InputUtils::readInt("Enter Ticket ID to lookup (e.g. 5001)", 1, 999999);
                Ticket* t = ticketTable.searchTicket(tId);
                if (t != nullptr) {
                    std::cout << "Ticket Found -> ID: " << t->ticketId
                              << " | Customer: " << t->customerName
                              << " | Schedule: " << t->scheduleId
                              << " | Hall: " << t->hallId
                              << " | Seat: (" << t->seatRow << ", " << t->seatCol << ")\n";
                } else {
                    std::cout << "Ticket not found.\n";
                }
                break;
            }
            case 13: {
                waitlist.display();
                break;
            }
            case 14: {
                bookingHistory.displayHistory();
                break;
            }
            case 15: {
                cinemaGraph.displayGraph();
                break;
            }
            case 0:
                std::cout << "Exiting Cinema Ticket Booking System. Goodbye!\n";
                break;
        }
    } while (choice != 0);

    return 0;
}
