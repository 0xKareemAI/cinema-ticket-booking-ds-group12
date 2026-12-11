#include "../include/SinglyLinkedList.h"
#include <iostream>
#include <cctype>

static bool equalsIgnoreCase(const std::string& a, const std::string& b) {
    if (a.size() != b.size()) return false;
    for (size_t i = 0; i < a.size(); ++i) {
        if (std::tolower(static_cast<unsigned char>(a[i])) !=
            std::tolower(static_cast<unsigned char>(b[i]))) {
            return false;
        }
    }
    return true;
}

SinglyLinkedList::SinglyLinkedList() : head(nullptr), count(0) {}

SinglyLinkedList::~SinglyLinkedList() {
    SLLNode* current = head;
    while (current != nullptr) {
        SLLNode* nextNode = current->next;
        delete current;
        current = nextNode;
    }
    head = nullptr;
    count = 0;
}

bool SinglyLinkedList::isEmpty() const {
    return head == nullptr;
}

int SinglyLinkedList::size() const {
    return count;
}

void SinglyLinkedList::insertMovie(const Movie& movie) {
    if (searchById(movie.id) != nullptr) {
        std::cout << "Movie with ID " << movie.id << " already exists.\n";
        return;
    }
    SLLNode* newNode = new SLLNode(movie);
    if (head == nullptr) {
        head = newNode;
    } else {
        SLLNode* curr = head;
        while (curr->next != nullptr) {
            curr = curr->next;
        }
        curr->next = newNode;
    }
    count++;
}

bool SinglyLinkedList::deleteMovieById(int movieId) {
    if (isEmpty()) return false;

    SLLNode* prev = nullptr;
    SLLNode* curr = head;
    while (curr != nullptr && curr->data.id != movieId) {
        prev = curr;
        curr = curr->next;
    }
    if (curr == nullptr) return false;

    if (prev == nullptr) {
        head = curr->next;
    } else {
        prev->next = curr->next;
    }
    delete curr;
    count--;
    return true;
}

SLLNode* SinglyLinkedList::searchById(int movieId) const {
    for (SLLNode* p = head; p != nullptr; p = p->next) {
        if (p->data.id == movieId) return p;
    }
    return nullptr;
}

SLLNode* SinglyLinkedList::searchByTitle(const std::string& title) const {
    for (SLLNode* p = head; p != nullptr; p = p->next) {
        if (equalsIgnoreCase(p->data.title, title)) return p;
    }
    return nullptr;
}

void SinglyLinkedList::displayAll() const {
    if (isEmpty()) {
        std::cout << "No movies available.\n";
        return;
    }
    std::cout << "--- Movie Catalog (" << count << " movies) ---\n";
    for (SLLNode* p = head; p != nullptr; p = p->next) {
        std::cout << "ID: " << p->data.id
                  << " | Title: " << p->data.title
                  << " | Genre: " << p->data.genre
                  << " | Duration: " << p->data.durationMinutes << " mins"
                  << " | Rating: " << p->data.rating << "\n";
    }
}

void SinglyLinkedList::toArray(Movie* outArray, int maxSize) const {
    if (outArray == nullptr || maxSize <= 0) return;
    int i = 0;
    for (SLLNode* p = head; p != nullptr && i < maxSize; p = p->next) {
        outArray[i++] = p->data;
    }
}
