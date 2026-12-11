#ifndef ENTITIES_H
#define ENTITIES_H

#include <iostream>
#include <string>

// ============================================================================
// Group 12: Cinema and Event Ticket Booking System
// File: Entities.h
// Owner: [Assign to Member - e.g., Ziad Shouq DS / Ahmed Sameh]
// Description: Core structs for Movies, Halls (2D Seat Matrix), Schedules,
//              Tickets, Booking Actions (for Stack), and Waitlist (for Queue).
// ============================================================================

const int MAX_ROWS = 5;
const int MAX_COLS = 6;

struct Movie {
    int id;
    std::string title;
    std::string genre;
    int durationMinutes;
    double rating;

    Movie() : id(0), title(""), genre(""), durationMinutes(0), rating(0.0) {}

    Movie(int id, const std::string& title, const std::string& genre, int duration, double rating)
        : id(id), title(title), genre(genre), durationMinutes(duration), rating(rating) {}
};

struct Hall {
    int hallId;
    std::string name;
    int rows;
    int cols;
    // 2D array representing seats: 0 = Available, 1 = Booked
    int seats[MAX_ROWS][MAX_COLS];

    Hall() : hallId(0), name(""), rows(MAX_ROWS), cols(MAX_COLS) {
        initSeats();
    }

    Hall(int id, const std::string& name, int r = MAX_ROWS, int c = MAX_COLS)
        : hallId(id), name(name), rows(r), cols(c) {
        initSeats();
    }

    void initSeats() {
        for (int i = 0; i < MAX_ROWS; ++i) {
            for (int j = 0; j < MAX_COLS; ++j) {
                seats[i][j] = 0;
            }
        }
    }

    // TODO (Hall Seat Matrix): Implement displaySeats(), bookSeat(r, c),
    //                          cancelSeat(r, c), and hasAvailableSeat()
    //                          in a corresponding .cpp file or inline helper.
    void displaySeats() const;
    bool bookSeat(int r, int c);
    bool cancelSeat(int r, int c);
    bool hasAvailableSeat() const;
};

struct Schedule {
    int scheduleId;
    int movieId;
    int hallId;
    std::string showTime; // e.g., "18:30"
    std::string date;     // e.g., "2026-12-10"
    double ticketPrice;

    Schedule() : scheduleId(0), movieId(0), hallId(0), showTime(""), date(""), ticketPrice(0.0) {}

    Schedule(int sId, int mId, int hId, const std::string& time, const std::string& date, double price)
        : scheduleId(sId), movieId(mId), hallId(hId), showTime(time), date(date), ticketPrice(price) {}
};

struct Ticket {
    int ticketId;
    int scheduleId;
    int movieId;
    int hallId;
    std::string customerName;
    int seatRow;
    int seatCol;
    bool isCancelled;

    Ticket()
        : ticketId(0), scheduleId(0), movieId(0), hallId(0),
          customerName(""), seatRow(-1), seatCol(-1), isCancelled(false) {}

    Ticket(int tId, int sId, int mId, int hId, const std::string& name, int r, int c)
        : ticketId(tId), scheduleId(sId), movieId(mId), hallId(hId),
          customerName(name), seatRow(r), seatCol(c), isCancelled(false) {}
};

struct BookingAction {
    std::string actionType; // "BOOK" or "CANCEL"
    Ticket ticket;

    BookingAction() : actionType("") {}
    BookingAction(const std::string& type, const Ticket& t) : actionType(type), ticket(t) {}
};

struct WaitlistEntry {
    int scheduleId;
    std::string customerName;
    std::string phone;

    WaitlistEntry() : scheduleId(0), customerName(""), phone("") {}
    WaitlistEntry(int sId, const std::string& name, const std::string& phone)
        : scheduleId(sId), customerName(name), phone(phone) {}
};

#endif // ENTITIES_H
