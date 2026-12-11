#ifndef GRAPH_H
#define GRAPH_H

#include <string>

// ============================================================================
// File: Graph.h
// Owner: [Assign to Leader (You)]
// Purpose in Group 12: Represents relationships between Movies, Halls, and
//                      Show Schedules using an Adjacency List (no STL vector/list).
// ============================================================================

struct AdjNode {
    int destIndex;        // Index of connected vertex
    std::string relation; // e.g., "SCREENED_IN", "HAS_SCHEDULE"
    AdjNode* next;

    AdjNode(int dest, const std::string& rel) : destIndex(dest), relation(rel), next(nullptr) {}
};

struct GraphVertex {
    int id;               // Entity ID (movieId, hallId, or scheduleId)
    std::string type;     // "MOVIE", "HALL", or "SCHEDULE"
    std::string label;    // Human-readable name
    AdjNode* head;        // Head of adjacency list

    GraphVertex() : id(0), type(""), label(""), head(nullptr) {}
};

class Graph {
private:
    static const int MAX_VERTICES = 100;
    GraphVertex vertices[MAX_VERTICES];
    int vertexCount;

    int findVertexIndex(int id, const std::string& type) const;

public:
    Graph();
    ~Graph(); // Must free all AdjNode linked lists!

    // TODO: Implement all methods below in src/Graph.cpp
    bool isEmpty() const;
    int addVertex(int id, const std::string& type, const std::string& label);
    bool addEdge(int id1, const std::string& type1, int id2, const std::string& type2, const std::string& relation);
    void displayGraph() const;
    void displayConnectionsFor(int id, const std::string& type) const;
};

#endif // GRAPH_H
