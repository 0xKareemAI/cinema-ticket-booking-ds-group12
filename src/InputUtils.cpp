#include "../include/InputUtils.h"

namespace InputUtils {

    static void clearInputBuffer() {
        std::cin.clear();
        std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
    }

    int readInt(const std::string& prompt, int minVal, int maxVal) {
        int value = 0;
        while (true) {
            std::cout << prompt;
            if (minVal <= maxVal) {
                std::cout << " (" << minVal << " - " << maxVal << "): ";
            } else {
                std::cout << ": ";
            }

            if (std::cin >> value) {
                char nextChar = static_cast<char>(std::cin.peek());
                if (nextChar == '\n' || nextChar == '\r' || nextChar == EOF) {
                    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
                    if (minVal > maxVal || (value >= minVal && value <= maxVal)) {
                        return value;
                    }
                    std::cout << "Out of range. Please enter a number between "
                              << minVal << " and " << maxVal << ".\n";
                } else {
                    clearInputBuffer();
                    std::cout << "Invalid input. Please enter a valid integer.\n";
                }
            } else {
                clearInputBuffer();
                std::cout << "Invalid input. Please enter a valid integer.\n";
            }
        }
    }

    double readDouble(const std::string& prompt, double minVal, double maxVal) {
        double value = 0.0;
        while (true) {
            std::cout << prompt;
            if (minVal <= maxVal) {
                std::cout << " (" << minVal << " - " << maxVal << "): ";
            } else {
                std::cout << ": ";
            }

            if (std::cin >> value) {
                char nextChar = static_cast<char>(std::cin.peek());
                if (nextChar == '\n' || nextChar == '\r' || nextChar == EOF) {
                    std::cin.ignore(std::numeric_limits<std::streamsize>::max(), '\n');
                    if (minVal > maxVal || (value >= minVal && value <= maxVal)) {
                        return value;
                    }
                    std::cout << "Out of range. Please enter a number between "
                              << minVal << " and " << maxVal << ".\n";
                } else {
                    clearInputBuffer();
                    std::cout << "Invalid input. Please enter a valid number.\n";
                }
            } else {
                clearInputBuffer();
                std::cout << "Invalid input. Please enter a valid number.\n";
            }
        }
    }

    std::string readNonEmptyString(const std::string& prompt) {
        std::string input;
        while (true) {
            std::cout << prompt;
            if (!std::getline(std::cin, input)) {
                clearInputBuffer();
                std::cout << "Invalid input. Please try again.\n";
                continue;
            }
            bool hasNonSpace = false;
            for (size_t i = 0; i < input.size(); ++i) {
                char ch = input[i];
                if (ch != ' ' && ch != '\t' && ch != '\r' && ch != '\n') {
                    hasNonSpace = true;
                    break;
                }
            }
            if (hasNonSpace) {
                return input;
            }
            std::cout << "Input cannot be empty. Please try again.\n";
        }
    }

    void pauseScreen() {
        std::cout << "\nPress Enter to continue...";
        std::cin.clear();
        std::cin.get();
    }

} // namespace InputUtils
