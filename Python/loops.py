score = 85

# Multi-way branching with if-elif-else
if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
else:
    grade = "F"

print(f"Score: {score}, Grade: {grade}")  # Score: 85, Grade: B

# Checking Truthy / Falsy values directly
cart_items = ["Keyboard"]

if cart_items:
    print(f"Items in cart: {len(cart_items)}")
else:
    print("Your cart is empty.")

# Ternary expression example
status = "Adult" if score >= 18 else "Minor"
print(f"Status: {status}")



#######################################################

n=[1,2,3,4,5]

for i in n:
    print(f"Number is {i}")

# Iterating over dictionary key-value pairs
user = {"name": "Swamy", "role": "Developer"}
for key, value in user.items():
    print(f"{key} -> {value}")

count = 1
while count <= 3:
    print(f"Count: {count}")
    count += 1  # Increment to reach termination condition



    # Loop completing normally
for i in range(3):
    print(i)
else:
    print("Loop finished successfully!")

# Loop interrupted by break (else is skipped)
for i in range(5):
    if i == 2:
        break
    print(i)
else:
    print("This will NOT print because loop was broken.")


    # Accumulating a total using a while loop
balance = 1000
withdrawals = [200, 150, 300]

index = 0
while index < len(withdrawals):
    amount = withdrawals[index]
    balance -= amount
    print(f"Withdrew RS {amount}, Remaining Balance: RS {balance}")
    index += 1


###################################################

# range(stop) -> 0 to 4
for i in range(5):
    print(i, end=" ")  # Output: 0 1 2 3 4
print()

# range(start, stop) -> 2 to 5
for i in range(2, 6):
    print(i, end=" ")  # Output: 2 3 4 5
print()

# range(start, stop, step) -> 1 to 9 step 2
for i in range(1, 10, 2):
    print(i, end=" ")  # Output: 1 3 5 7 9
print()

# Countdown (negative step)
for i in range(3, 0, -1):
    print(i, end=" ")  # Output: 3 2 1
print()


for num in range(1, 10):
    if num == 5:
        print("Target found! Exiting loop.")
        break  # Loop ends immediately when num is 5
    print(f"Checking {num}...")


for num in range(1, 6):
    if num % 2 == 0:
        continue  # Skip even numbers
    print(f"Odd number: {num}")


# 1. Membership Operators (in, not in)
# Strings
print("cat" in "caterpillar")  # True

# Lists & Sets
numbers = [10, 20, 30]
print(50 in numbers)          # False
print(50 not in numbers)      # True

# Dictionaries
user = {"name": "Swamy", "role": "Dev"}
print("name" in user)         # True (checks keys)
print("Dev" in user)          # False (values require user.values())
print("Dev" in user.values()) # True


# 2. Identity Operators (is, is not)
# Case 1: Identical values, distinct memory locations
list_a = [1, 2, 3]
list_b = [1, 2, 3]

print(list_a == list_b)  # True (Values match)
print(list_a is list_b)  # False (Different objects in memory!)

# Case 2: Aliasing (Pointing to identical memory location)
list_c = list_a

print(list_a is list_c)  # True (Both refer to exact same list)


result = None

# Preferred Pythonic check
if result is None:
    print("No result returned")

if result is not None:
    print("Valid result exists")