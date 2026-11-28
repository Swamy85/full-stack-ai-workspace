# 1. Indexing (Accessing Single Elements)
# Python uses zero-based indexing for elements from left to right, and negative indexing to count backward from the end.

data = ["Java", "Python", "JavaScript", "C++"]

print(data[0])    # 'Java' (First item)
print(data[2])    # 'JavaScript' (Third item)
print(data[-1])   # 'C++' (Last item)
print(data[-2])   # 'JavaScript' (Second to last item)

# Slicing (Extracting Subsequences)
# Slicing allows you to extract a portion of a sequence using the syntax:$$\text{sequence}[\text{start} : \text{stop} : \text{step}]$$start: The starting index (inclusive). Defaults to 0.stop: The ending index (exclusive—stops before this index). Defaults to len(sequence).step: The stride or step size between elements. Defaults to 1.
    
# Slicing Lists
numbers = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90]

print("First 3 elements:", numbers[:3])         # [0, 10, 20]
print("Middle slice (index 3 to 6):", numbers[3:7]) # [30, 40, 50, 60]
print("Every second element:", numbers[::2])     # [0, 20, 40, 60, 80]
print("Reversed list:", numbers[::-1])           # [90, 80, 70, ..., 0]

# Modifying List Slices (Lists are mutable)
numbers[1:4] = [100, 200, 300]
print("After slice modification:", numbers)      # [0, 100, 200, 300, 40, ...]