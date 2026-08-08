#include <iostream>
#include <string>
#include <vector>

// Returns the kth permutation (1-indexed) of numbers 1..n in lexicographic order.
std::string kthLexicographicPermutation(int n, long long k) {
    std::vector<int> numbers;
    for (int i = 1; i <= n; ++i) {
        numbers.push_back(i);
    }

    std::vector<long long> factorial(n + 1, 1);
    for (int i = 1; i <= n; ++i) {
        factorial[i] = factorial[i - 1] * i;
    }

    std::string result;
    long long remaining = k - 1;  // convert to 0-indexed

    for (int i = n; i >= 1; --i) {
        long long index = remaining / factorial[i - 1];
        remaining %= factorial[i - 1];
        result.push_back(static_cast<char>('0' + numbers[index]));
        numbers.erase(numbers.begin() + index);
    }

    return result;
}

int main() {
    int n, k;
    std::cin >> n >> k;
    std::cout << kthLexicographicPermutation(n, k) << '\n';
    return 0;
}
