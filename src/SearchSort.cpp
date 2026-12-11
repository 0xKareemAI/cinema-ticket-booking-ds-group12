#include "../include/SearchSort.h"

namespace SearchSort {

int linearSearchByTitle(const Movie* movies, int count, const std::string& title) {
    if (movies == nullptr || count <= 0 || title.empty()) {
        return -1;
    }

    for (int i = 0; i < count; ++i) {
        if (movies[i].title == title) {
            return i;
        }
    }

    return -1;
}

void sortMoviesById(Movie* movies, int count) {
    if (movies == nullptr || count <= 1) {
        return;
    }

    for (int i = 1; i < count; ++i) {
        Movie key = movies[i];
        int j = i - 1;

        while (j >= 0 && movies[j].id > key.id) {
            movies[j + 1] = movies[j];
            --j;
        }

        movies[j + 1] = key;
    }
}

int binarySearchById(const Movie* movies, int count, int targetId) {
    if (movies == nullptr || count <= 0) {
        return -1;
    }

    int left = 0;
    int right = count - 1;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (movies[mid].id == targetId) {
            return mid;
        } else if (movies[mid].id < targetId) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;
}

}
