#include "../include/Graph.h"
#include <iostream>

Graph::Graph() : vertexCount(0) {}

Graph::~Graph() {
    for (int i = 0; i < vertexCount; ++i) {
        AdjNode* curr = vertices[i].head;
        while (curr != nullptr) {
            AdjNode* nextNode = curr->next;
            delete curr;
            curr = nextNode;
        }
        vertices[i].head = nullptr;
    }
    vertexCount = 0;
}

bool Graph::isEmpty() const {
    return vertexCount == 0;
}

int Graph::findVertexIndex(int id, const std::string& type) const {
    for (int i = 0; i < vertexCount; ++i) {
        if (vertices[i].id == id && vertices[i].type == type) {
            return i;
        }
    }
    return -1;
}

int Graph::addVertex(int id, const std::string& type, const std::string& label) {
    int existing = findVertexIndex(id, type);
    if (existing != -1) {
        return existing;
    }
    if (vertexCount >= MAX_VERTICES) {
        std::cout << "Graph vertex limit reached.\n";
        return -1;
    }
    vertices[vertexCount].id = id;
    vertices[vertexCount].type = type;
    vertices[vertexCount].label = label;
    vertices[vertexCount].head = nullptr;
    return vertexCount++;
}

bool Graph::addEdge(int id1, const std::string& type1, int id2, const std::string& type2, const std::string& relation) {
    int idx1 = findVertexIndex(id1, type1);
    int idx2 = findVertexIndex(id2, type2);
    if (idx1 == -1 || idx2 == -1) {
        return false;
    }

    // Add directed edge idx1 -> idx2 (prepend to adjacency list)
    AdjNode* node1 = new AdjNode(idx2, relation);
    node1->next = vertices[idx1].head;
    vertices[idx1].head = node1;

    // Add reverse edge idx2 -> idx1 for bidirectional relationship lookup
    AdjNode* node2 = new AdjNode(idx1, relation);
    node2->next = vertices[idx2].head;
    vertices[idx2].head = node2;

    return true;
}

void Graph::displayGraph() const {
    if (isEmpty()) {
        std::cout << "Graph is empty.\n";
        return;
    }
    std::cout << "\n=== Cinema Relationship Graph (Adjacency List) ===\n";
    for (int i = 0; i < vertexCount; ++i) {
        std::cout << "[" << vertices[i].type << " #" << vertices[i].id
                  << " (" << vertices[i].label << ")] -> ";
        AdjNode* curr = vertices[i].head;
        if (curr == nullptr) {
            std::cout << "No connections";
        }
        while (curr != nullptr) {
            const GraphVertex& dest = vertices[curr->destIndex];
            std::cout << "(" << curr->relation << ": " << dest.type
                      << " #" << dest.id << " " << dest.label << ")";
            if (curr->next != nullptr) std::cout << ", ";
            curr = curr->next;
        }
        std::cout << "\n";
    }
}

void Graph::displayConnectionsFor(int id, const std::string& type) const {
    int idx = findVertexIndex(id, type);
    if (idx == -1) {
        std::cout << "Vertex not found in graph.\n";
        return;
    }
    std::cout << "Connections for [" << vertices[idx].type << " #" << vertices[idx].id
              << " (" << vertices[idx].label << ")]:\n";
    AdjNode* curr = vertices[idx].head;
    if (curr == nullptr) {
        std::cout << "  (none)\n";
        return;
    }
    while (curr != nullptr) {
        const GraphVertex& dest = vertices[curr->destIndex];
        std::cout << "  --[" << curr->relation << "]--> "
                  << dest.type << " #" << dest.id << " (" << dest.label << ")\n";
        curr = curr->next;
    }
}
