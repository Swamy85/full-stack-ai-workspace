fruits = ["apple", "banana", "cherry", "date"]

print(fruits[0])     # 'apple' (First item)
print(fruits[-1])    # 'date' (Last item)
print(fruits[1:3])   # ['banana', 'cherry'] (Slicing)

numbers = [10, 20, 30, 40]

# Modifying an element
numbers[1] = 25
print(numbers)  # [10, 25, 30, 40]

# Checking membership using 'in'
print(25 in numbers)   # True
print(100 in numbers)  # False

# Syntax: [expression for item in iterable if condition]

# Example: Get squares of even numbers
numbers = [1, 2, 3, 4, 5, 6]
even_squares = [x**2 for x in numbers if x % 2 == 0]

print(even_squares)  # [4, 16]

# Shopping cart workflow
cart = ["Laptop", "Mouse", "Keyboard"]

# Add items
cart.append("Headphones")
cart.insert(1, "Monitor")

print("Updated Cart:", cart)
# ['Laptop', 'Monitor', 'Mouse', 'Keyboard', 'Headphones']

# Remove item by name
cart.remove("Mouse")

# Remove and store last item
last_added = cart.pop()
print(f"Removed '{last_added}', Remaining Cart:", cart)

# Sort alphabetically
cart.sort()
print("Sorted Cart:", cart)