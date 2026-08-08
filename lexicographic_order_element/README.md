# Lexicographic Order Element

Find the kth permutation of numbers `1..n` in lexicographic order.

## Build & Run

```bash
# Solution (reads n and k from stdin)
g++ -std=c++17 -O2 -o solution solution.cpp
echo "3 3" | ./solution   # Output: 213

# Tests
g++ -std=c++17 -O2 -o test test.cpp
./test
```

## Example

For `n = 3`, all permutations in lexicographic order:

1. `123`
2. `132`
3. `213` ← k = 3
4. `231`
5. `312`
6. `321`

## Approach

Uses the factorial number system: at each position, determine which unused digit to place using `(k-1) / (remaining-1)!`.

Time: O(n²) due to vector erase. Space: O(n).
