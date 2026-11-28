# A lambda function is a small, anonymous (unnamed) function in Python. It can take any number of arguments, but can only contain a single expression which is evaluated and returned automatically.
# Unlike regular functions defined with def, lambda functions do not require a return statement or a function name.

# Regular function
def add_regular(a, b):
    return a + b

# Equivalent lambda function
add_lambda = lambda a, b: a + b

print(add_regular(5, 3))  # 8
print(add_lambda(5, 3))   # 8

# Sorting a list of tuples by the second element (age)
users = [("Swamy", 23), ("Rahul", 25), ("Anish", 21)]

# Sort by age using lambda
users.sort(key=lambda user: user[1])
print("Sorted by age:", users)
# Output: [('Anish', 21), ('Swamy', 23), ('Rahul', 25)]\\

# Inline ternary expression inside lambda
get_max = lambda x, y: x if x > y else y

print(get_max(10, 20))  # 20

numbers = [1, 2, 3, 4, 5]
squares = []

for x in numbers:
    squares.append(x ** 2)

print(squares)  # [1, 4, 9, 16, 25]

numbers = [1, 2, 3, 4, 5]
squares = [x ** 2 for x in numbers]

print(squares)  # [1, 4, 9, 16, 25]

numbers = [10, 15, 20, 25, 30, 35]

# Keep only even numbers
evens = [n for n in numbers if n % 2 == 0]
print(evens)  # [10, 20, 30]

scores = [45, 82, 60, 33, 90]

# Label scores as 'Pass' or 'Fail'
status = ["Pass" if score >= 50 else "Fail" for score in scores]
print(status)  # ['Fail', 'Pass', 'Pass', 'Fail', 'Pass']

matrix = [[1, 2], [3, 4], [5, 6]]

# Flatten 2D list into 1D
flattened = [val for row in matrix for val in row]
print(flattened)  # [1, 2, 3, 4, 5, 6]

# Extract and clean string data
raw_users = ["  swamy ", "rahul", "  ANISH  ", "admin"]

# Strip whitespace and convert to lowercase for non-admin users
cleaned_users = [user.strip().lower() for user in raw_users if user.strip().lower() != "admin"]
print(cleaned_users)  # ['swamy', 'rahul', 'anish']

names = ["swamy", "rahul", "anish"]

# Create a dictionary mapping name -> length of name
name_lengths = {name: len(name) for name in names}
print(name_lengths)  # {'swamy': 5, 'rahul': 5, 'anish': 5}

prices_in_usd = {"laptop": 1000, "mouse": 25, "monitor": 200, "cable": 10}

# Convert USD to INR (assumed rate 80) only for items over $20
prices_in_inr = {item: price * 80 for item, price in prices_in_usd.items() if price > 20}
print(prices_in_inr)  # {'laptop': 80000, 'mouse': 2000, 'monitor': 16000}

original = {"a": 1, "b": 2, "c": 3}
inverted = {val: key for key, val in original.items()}
print(inverted)  # {1: 'a', 2: 'b', 3: 'c'}

words = ["apple", "banana", "cherry", "APPLE", "Banana"]

# Collect unique word lengths
unique_lengths = {len(w) for w in words}
print(unique_lengths)  # {5, 6}

# Extract unique normalized tags
raw_tags = [" Python ", "java", "PYTHON", " React ", "java "]
clean_tags = {tag.strip().lower() for tag in raw_tags}
print(clean_tags)  # {'python', 'java', 'react'}

