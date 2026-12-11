#ifndef AVL_TREE_H
#define AVL_TREE_H

#include "Entities.h"

// ============================================================================
// File: AVLTree.h
// Owner: [Assign to Ali Ebrahim DS]
// Purpose in Group 12: Indexes Movies by Movie ID for O(log n) search and
//                      sorted in-order display, using LL/RR/LR/RL rotations.
// ============================================================================

struct AVLNode {
    Movie data;
    AVLNode* left;
    AVLNode* right;
    int height;

    AVLNode(const Movie& m) : data(m), left(nullptr), right(nullptr), height(1) {}
};

class AVLTree {
private:
    AVLNode* root;

    // TODO: Implement private recursive & balancing helpers in src/AVLTree.cpp
    int getHeight(AVLNode* node) const;
    int getBalance(AVLNode* node) const;
    AVLNode* rightRotate(AVLNode* y);
    AVLNode* leftRotate(AVLNode* x);
    AVLNode* insertNode(AVLNode* node, const Movie& movie);
    AVLNode* searchNode(AVLNode* node, int movieId) const;
    void inOrder(AVLNode* node) const;
    void destroyTree(AVLNode* node);

public:
    AVLTree();
    ~AVLTree(); // Must call destroyTree(root)!

    // TODO: Implement public wrappers in src/AVLTree.cpp
    bool isEmpty() const;
    void insert(const Movie& movie);
    AVLNode* search(int movieId) const;
    void displayInOrder() const;
};

#endif // AVL_TREE_H
