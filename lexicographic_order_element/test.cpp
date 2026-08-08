#include <cassert>
#include <iostream>
#include <string>
#include <vector>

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
    long long remaining = k - 1;

    for (int i = n; i >= 1; --i) {
        long long index = remaining / factorial[i - 1];
        remaining %= factorial[i - 1];
        result.push_back(static_cast<char>('0' + numbers[index]));
        numbers.erase(numbers.begin() + index);
    }

    return result;
}

struct TestCase {
    int n;
    long long k;
    std::string expected;
};

void runTests() {
    const std::vector<TestCase> tests = {
        {2, 1, "12"},
        {2, 2, "21"},
        {3, 1, "123"},
        {3, 2, "132"},
        {3, 3, "213"},
        {3, 4, "231"},
        {3, 5, "312"},
        {3, 6, "321"},
        {4, 1, "1234"},
        {4, 9, "2314"},
        {4, 24, "4321"},
        {5, 1, "12345"},
        {5, 120, "54321"},
        {1, 1, "1"},
    };

    int passed = 0;
    for (const auto& test : tests) {
        const std::string actual = kthLexicographicPermutation(test.n, test.k);
        if (actual == test.expected) {
            std::cout << "PASS: n=" << test.n << ", k=" << test.k
                      << " -> " << actual << '\n';
            ++passed;
        } else {
            std::cout << "FAIL: n=" << test.n << ", k=" << test.k
                      << " expected=" << test.expected << " got=" << actual << '\n';
        }
    }

    std::cout << "\n" << passed << "/" << tests.size() << " tests passed.\n";
    assert(passed == static_cast<int>(tests.size()));
}

int main() {
    runTests();
    return 0;
}
