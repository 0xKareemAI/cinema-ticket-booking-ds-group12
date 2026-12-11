#include "../include/AVLTree.h"
#include <iostream>

AVLTree::AVLTree() { root = nullptr; }
AVLTree::~AVLTree() { destroyTree(root); root = nullptr; }

int AVLTree::getHeight(AVLNode* node) const {
    if (node == nullptr) return 0;
    return node->height;
}

int AVLTree::getBalance(AVLNode* node) const {
    if (node == nullptr) return 0;
    return getHeight(node->left) - getHeight(node->right);
}

AVLNode* AVLTree::rightRotate(AVLNode* y) {
    AVLNode* x = y->left;
    AVLNode* T2 = x->right;
    x->right = y;
    y->left = T2;
    int yLeftHeight = getHeight(y->left);
    int yRightHeight = getHeight(y->right);
    y->height = (yLeftHeight > yRightHeight ? yLeftHeight : yRightHeight) + 1;
    int xLeftHeight = getHeight(x->left);
    int xRightHeight = getHeight(x->right);
    x->height = (xLeftHeight > xRightHeight ? xLeftHeight : xRightHeight) + 1;
    return x;
}

AVLNode* AVLTree::leftRotate(AVLNode* x) {
    AVLNode* y = x->right;
    AVLNode* T2 = y->left;
    y->left = x;
    x->right = T2;
    int xLeftHeight = getHeight(x->left);
    int xRightHeight = getHeight(x->right);
    x->height = (xLeftHeight > xRightHeight ? xLeftHeight : xRightHeight) + 1;
    int yLeftHeight = getHeight(y->left);
    int yRightHeight = getHeight(y->right);
    y->height = (yLeftHeight > yRightHeight ? yLeftHeight : yRightHeight) + 1;
    return y;
}

AVLNode* AVLTree::insertNode(AVLNode* node, const Movie& movie) {
    if (node == nullptr) {
        return new AVLNode(movie);
    }
    if (movie.id < node->data.id) {
        node->left = insertNode(node->left, movie);
    } else if (movie.id > node->data.id) {
        node->right = insertNode(node->right, movie);
    } else {
        return node; // Duplicate IDs not allowed
    }

    int leftHeight = getHeight(node->left);
    int rightHeight = getHeight(node->right);
    node->height = 1 + (leftHeight > rightHeight ? leftHeight : rightHeight);

    int balance = getBalance(node);
    if (balance > 1 && movie.id < node->left->data.id) return rightRotate(node);       // LL
    if (balance < -1 && movie.id > node->right->data.id) return leftRotate(node);     // RR
    if (balance > 1 && movie.id > node->left->data.id) {                              // LR
        node->left = leftRotate(node->left);
        return rightRotate(node);
    }
    if (balance < -1 && movie.id < node->right->data.id) {                            // RL
        node->right = rightRotate(node->right);
        return leftRotate(node);
    }
    return node;
}

AVLNode* AVLTree::searchNode(AVLNode* node, int movieId) const {
    if (node == nullptr || node->data.id == movieId) {
        return node;
    }
    if (movieId < node->data.id) {
        return searchNode(node->left, movieId);
    }
    return searchNode(node->right, movieId);
}

void AVLTree::inOrder(AVLNode* node) const {
    if (node == nullptr) return;
    inOrder(node->left);
    std::cout << "ID: " << node->data.id
              << " | Title: " << node->data.title
              << " | Genre: " << node->data.genre
              << " | Rating: " << node->data.rating << '\n';
    inOrder(node->right);
}

void AVLTree::destroyTree(AVLNode* node) {
    if (node == nullptr) return;
    destroyTree(node->left);
    destroyTree(node->right);
    delete node;
}

bool AVLTree::isEmpty() const {
    return root == nullptr;
}

void AVLTree::insert(const Movie& movie) {
    root = insertNode(root, movie);
}

AVLNode* AVLTree::search(int movieId) const {
    return searchNode(root, movieId);
}

void AVLTree::displayInOrder() const {
    if (isEmpty()) {
        std::cout << "AVL Tree is empty.\n";
        return;
    }
    inOrder(root);
}
