#ifndef INPUT_UTILS_H
#define INPUT_UTILS_H

#include <iostream>
#include <string>
#include <limits>

// ============================================================================
// File: InputUtils.h
// Owner: [Assign to Beginner Member - e.g., Ahmed Sameh / Abdullah]
// Description: Safe input reading & validation so invalid user input never
//              crashes the menu-driven application (Rule 5).
// ============================================================================

namespace InputUtils {

    // TODO: Implement these in src/InputUtils.cpp
    int readInt(const std::string& prompt, int minVal, int maxVal);
    double readDouble(const std::string& prompt, double minVal, double maxVal);
    std::string readNonEmptyString(const std::string& prompt);
    void pauseScreen();

} // namespace InputUtils

#endif // INPUT_UTILS_H
