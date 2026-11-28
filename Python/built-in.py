# 1. map(function, iterable)
# Applies a given function to all items in an iterable and returns an iterator.

numbers = [1, 2, 3, 4]

# Double each number
doubles = list(map(lambda x: x * 2, numbers))
print(doubles)  # [2, 4, 6]

# 2. filter(function, iterable)
# Filters elements of an iterable based on a function that returns True or False.

scores = [45, 88, 62, 30, 95]

# Keep only passing scores (>= 50)
passed = list(filter(lambda s: s >= 50, scores))
print(passed)  # [88, 62, 95]


# 3. sorted(iterable, key=..., reverse=...)
# Returns a new sorted list from the elements of any iterable without altering the original container.

users = [("Swamy", 23), ("Rahul", 25), ("Anish", 21)]

# Sort by age (second element of tuple)
by_age = sorted(users, key=lambda u: u[1])
print(by_age)  # [('Anish', 21), ('Swamy', 23), ('Rahul', 25)]

# 4. zip(*iterables)
# Aggregates elements from multiple iterables element-wise, pairing items at matching indices into tuples.

names = ["Swamy", "Rahul", "Anish"]
roles = ["Dev", "Tester", "Manager"]

# Pair names with roles
combined = dict(zip(names, roles))
print(combined)  # {'Swamy': 'Dev', 'Rahul': 'Tester', 'Anish': 'Manager'}

# 5. enumerate(iterable, start=0)
# Returns an enumerate object yielding pairs containing an index (starting from start) and the corresponding item.

tasks = ["Setup DB", "Build API", "Deploy"]

for index, task in enumerate(tasks, start=1):
    print(f"{index}. {task}")

# Output:
# 1. Setup DB
# 2. Build API
# 3. Deploy