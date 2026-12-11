#include "../include/SampleData.h"
#include "../include/Entities.h"
#include "../include/SinglyLinkedList.h"
#include "../include/AVLTree.h"
#include "../include/DoublyLinkedList.h"
#include "../include/CircularLinkedList.h"
#include "../include/HashTable.h"
#include "../include/Graph.h"

namespace SampleData {

    void loadAllSampleData(
        SinglyLinkedList& movieList,
        AVLTree& movieIndex,
        DoublyLinkedList& scheduleList,
        CircularLinkedList& repeatingSchedules,
        HashTable& ticketTable,
        Graph& cinemaGraph,
        Hall* halls,
        int hallCount
    ) {
        const char* hallNames[4] = {
            "Hall A - IMAX",
            "Hall B - VIP",
            "Hall C - Standard",
            "Hall D - 3D"
        };

        int limitHalls = (hallCount < 4) ? hallCount : 4;
        for (int i = 0; i < limitHalls; ++i) {
            halls[i].hallId = i + 1;
            halls[i].name = hallNames[i];
            cinemaGraph.addVertex(halls[i].hallId, "HALL", hallNames[i]);
        }

        struct MovieSeed {
            int id;
            const char* title;
            const char* genre;
            int durationMins;
            double rating;
        };

        MovieSeed seeds[20] = {
            {101, "Inception", "Sci-Fi", 148, 8.8},
            {102, "Interstellar", "Sci-Fi", 169, 8.7},
            {103, "The Dark Knight", "Action", 152, 9.0},
            {104, "Dune: Part Two", "Sci-Fi", 166, 8.6},
            {105, "Oppenheimer", "Drama", 180, 8.4},
            {106, "The Prestige", "Mystery", 130, 8.5},
            {107, "Gladiator", "Action", 155, 8.5},
            {108, "The Matrix", "Sci-Fi", 136, 8.7},
            {109, "Parasite", "Thriller", 132, 8.5},
            {110, "Joker", "Drama", 122, 8.4},
            {111, "Avengers: Endgame", "Action", 181, 8.4},
            {112, "Spider-Man: Across the Spider-Verse", "Animation", 140, 8.6},
            {113, "The Godfather", "Crime", 175, 9.2},
            {114, "Pulp Fiction", "Crime", 154, 8.9},
            {115, "Forrest Gump", "Drama", 142, 8.8},
            {116, "Fight Club", "Drama", 139, 8.8},
            {117, "The Shawshank Redemption", "Drama", 142, 9.3},
            {118, "Whiplash", "Music", 106, 8.5},
            {119, "Mad Max: Fury Road", "Action", 120, 8.1},
            {120, "Blade Runner 2049", "Sci-Fi", 164, 8.0}
        };

        for (int i = 0; i < 20; ++i) {
            Movie m(seeds[i].id, seeds[i].title, seeds[i].genre, seeds[i].durationMins, seeds[i].rating);
            movieList.insertMovie(m);
            movieIndex.insert(m);
            cinemaGraph.addVertex(m.id, "MOVIE", seeds[i].title);
        }

        struct ScheduleSeed {
            int scheduleId;
            int movieId;
            int hallId;
            const char* showTime;
            const char* date;
            double price;
        };

        ScheduleSeed schedSeeds[12] = {
            {201, 101, 1, "14:00", "2026-12-11", 150.0},
            {202, 102, 1, "18:00", "2026-12-11", 160.0},
            {203, 103, 2, "15:30", "2026-12-11", 220.0},
            {204, 104, 1, "21:30", "2026-12-11", 170.0},
            {205, 105, 2, "20:00", "2026-12-11", 230.0},
            {206, 106, 3, "13:00", "2026-12-12", 110.0},
            {207, 107, 3, "16:30", "2026-12-12", 110.0},
            {208, 108, 4, "14:30", "2026-12-12", 100.0},
            {209, 109, 4, "18:30", "2026-12-12", 100.0},
            {210, 110, 3, "21:00", "2026-12-12", 120.0},
            {211, 111, 1, "17:00", "2026-12-13", 165.0},
            {212, 112, 2, "19:00", "2026-12-13", 210.0}
        };

        for (int i = 0; i < 12; ++i) {
            Schedule s(
                schedSeeds[i].scheduleId,
                schedSeeds[i].movieId,
                schedSeeds[i].hallId,
                schedSeeds[i].showTime,
                schedSeeds[i].date,
                schedSeeds[i].price
            );
            scheduleList.insertSchedule(s);
            repeatingSchedules.insertSchedule(s);

            cinemaGraph.addVertex(s.scheduleId, "SCHEDULE", schedSeeds[i].showTime);
            cinemaGraph.addEdge(s.movieId, "MOVIE", s.hallId, "HALL", "SCREENED_IN");
            cinemaGraph.addEdge(s.movieId, "MOVIE", s.scheduleId, "SCHEDULE", "HAS_SCHEDULE");
            cinemaGraph.addEdge(s.hallId, "HALL", s.scheduleId, "SCHEDULE", "HOSTS_SHOW");
        }

        struct TicketSeed {
            int ticketId;
            int scheduleId;
            int movieId;
            int hallIndex;
            int row;
            int col;
            const char* customerName;
        };

        TicketSeed ticketSeeds[6] = {
            {5001, 201, 101, 0, 1, 2, "Ahmed Ali"},
            {5002, 201, 101, 0, 1, 3, "Sara Mahmoud"},
            {5003, 203, 103, 1, 0, 1, "Omar Hassan"},
            {5004, 205, 105, 1, 2, 2, "Mona Adel"},
            {5005, 206, 106, 2, 3, 4, "Youssef Tarek"},
            {5006, 208, 108, 3, 1, 1, "Nour El-Din"}
        };

        for (int i = 0; i < 6; ++i) {
            int hIdx = ticketSeeds[i].hallIndex;
            if (hIdx >= 0 && hIdx < limitHalls) {
                if (halls[hIdx].bookSeat(ticketSeeds[i].row, ticketSeeds[i].col)) {
                    Ticket t(
                        ticketSeeds[i].ticketId,
                        ticketSeeds[i].scheduleId,
                        ticketSeeds[i].movieId,
                        halls[hIdx].hallId,
                        ticketSeeds[i].customerName,
                        ticketSeeds[i].row,
                        ticketSeeds[i].col
                    );
                    ticketTable.insertTicket(t);
                }
            }
        }
    }

} // namespace SampleData
