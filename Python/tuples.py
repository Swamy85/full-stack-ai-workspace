# A tuple is an ordered, immutable (unchangeable) collection of items enclosed in parentheses (...). Once created, elements cannot be added, removed, or modified.
# Creating tuples
coordinates = (12.9716, 77.5946)
single_element_tuple = (42,)  # Requires trailing comma! (Without it, Python evaluates it as an int)
empty_tuple = ()

# Accessing elements (Zero-indexed & Slicing work identically to lists)
print(coordinates[0])   # 12.9716
print(coordinates[-1])  # 77.5946

# Packing
person = ("Alice", 28, "Software Engineer")

# Unpacking
name, age, role = person

print(name)  # "Alice"
print(age)   # 28

# Advanced unpacking with asterisk (*)
numbers = (1, 2, 3, 4, 5)
first, *middle, last = numbers

print(first)   # 1
print(middle)  # [2, 3, 4] (collects remaining as a list)
print(last)    # 5

# Function returning multiple values using a tuple
def get_min_max(numbers):
    return min(numbers), max(numbers)  # Packs return values into a tuple

data = [45, 12, 89, 3, 67]
low, high = get_min_max(data)          # Unpacks the returned tuple

print(f"Minimum: {low}, Maximum: {high}")

# Immutability check
point = (10, 20)
# point[0] = 15  # Raises TypeError: 'tuple' object does not support item assignment

###############################################################################
# sets and set operations { }
#########################################################
# uniqueness, unordered, mutable collection of items enclosed in curly braces {...}. Sets do not allow duplicate elements and do not maintain any order.

# Creating a set with elements
fruits = {"apple", "banana", "cherry", "apple"}  # Duplicates are ignored
print(fruits)  # {'banana', 'apple', 'cherry'}

# CRITICAL: Empty set creation
empty_set = set()      # Correct (creates an empty set)
empty_dict = {}       # Incorrect (creates an empty dictionary!)

# Converting a list to a set (Removing duplicates)
numbers = [1, 2, 2, 3, 4, 4, 4, 5]
unique_numbers = set(numbers)
print(unique_numbers)  # {1, 2, 3, 4, 5}

# Managing user permissions
admin_permissions = {"read", "write", "delete", "execute"}
user_permissions = {"read", "write"}

# Check subset / superset relationships
print("Is user subset of admin?", user_permissions.issubset(admin_permissions))  # True
print("Is admin superset of user?", admin_permissions.issuperset(user_permissions))  # True

# Find missing permissions for user
missing_permissions = admin_permissions - user_permissions
print("User lacks permissions:", missing_permissions)  # {'delete', 'execute'}

# Membership testing (O(1) average lookup time)
print("Can write?", "write" in user_permissions)  # True


############################################################
#dictionaries and dictionary operations {key: value}
#############################################################################

# Creating a dictionary
student = {
    "name": "Swamy",
    "age": 23,
    "course": "CSE",
    "skills": ["Java", "Python", "React"]
}

# Accessing values using keys
print(student["name"])      # Output: Swamy

# Safe access using .get() (avoids KeyError if key doesn't exist)
print(student.get("age"))            # Output: 23
print(student.get("grade", "N/A"))   # Output: N/A (default value used)


# Adding a new key-value pair
student["email"] = "swamy@example.com"

# Updating an existing key
student["age"] = 24

print(student)
print("updated age", student.get("age"))

user_profile = {
    "username": "swamy85",
    "role": "Developer",
    "is_active": True
}

# Iterating through key-value pairs
for key, value in user_profile.items():
    print(f"{key}: {value}")

# Merging dictionaries
additional_info = {"location": "Hyderabad", "role": "Full-Stack Engineer"}
user_profile.update(additional_info)

print("Updated Profile:", user_profile)