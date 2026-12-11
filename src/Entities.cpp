#include "../include/Entities.h"

void Hall::displaySeats() const {
    int effectiveRows = (rows > 0 && rows <= MAX_ROWS) ? rows : MAX_ROWS;
    int effectiveCols = (cols > 0 && cols <= MAX_COLS) ? cols : MAX_COLS;

    std::cout << "\n=== Hall #" << hallId << " (" << name << ") Seats ===\n";
    std::cout << "[O] = Available (0)   [X] = Booked (1)\n\n";

    std::cout << "    ";
    for (int j = 0; j < effectiveCols; ++j) {
        std::cout << j << "   ";
    }
    std::cout << "\n";

    for (int i = 0; i < effectiveRows; ++i) {
        std::cout << i << "   ";
        for (int j = 0; j < effectiveCols; ++j) {
            if (seats[i][j] == 0) {
                std::cout << "[O] ";
            } else {
                std::cout << "[X] ";
            }
        }
        std::cout << "\n";
    }
    std::cout << "\n";
}

bool Hall::bookSeat(int r, int c) {
    int effectiveRows = (rows > 0 && rows <= MAX_ROWS) ? rows : MAX_ROWS;
    int effectiveCols = (cols > 0 && cols <= MAX_COLS) ? cols : MAX_COLS;

    if (r < 0 || r >= effectiveRows || c < 0 || c >= effectiveCols) {
        std::cout << "Invalid seat (" << r << ", " << c << ").\n";
        return false;
    }

    if (seats[r][c] == 1) {
        std::cout << "Seat (" << r << ", " << c << ") is already booked.\n";
        return false;
    }

    seats[r][c] = 1;
    return true;
}

bool Hall::cancelSeat(int r, int c) {
    int effectiveRows = (rows > 0 && rows <= MAX_ROWS) ? rows : MAX_ROWS;
    int effectiveCols = (cols > 0 && cols <= MAX_COLS) ? cols : MAX_COLS;

    if (r < 0 || r >= effectiveRows || c < 0 || c >= effectiveCols) {
        std::cout << "Invalid seat (" << r << ", " << c << ").\n";
        return false;
    }

    if (seats[r][c] == 0) {
        std::cout << "Seat (" << r << ", " << c << ") is already available.\n";
        return false;
    }

    seats[r][c] = 0;
    return true;
}

bool Hall::hasAvailableSeat() const {
    int effectiveRows = (rows > 0 && rows <= MAX_ROWS) ? rows : MAX_ROWS;
    int effectiveCols = (cols > 0 && cols <= MAX_COLS) ? cols : MAX_COLS;

    for (int i = 0; i < effectiveRows; ++i) {
        for (int j = 0; j < effectiveCols; ++j) {
            if (seats[i][j] == 0) {
                return true;
            }
        }
    }
    return false;
}
