# DRY — Don't Repeat Yourself

# 1. Defining and Calling Functions
# Functions are defined using the def keyword, followed by the function name, parentheses (), and a colon :. The code block inside must be indented.

def greet():
    print("Welcome")
greet()

def calc(num):
    return num**2
res=calc(5)
print(res)




def get_user_stats():
    name = "Swamy"
    score = 95
    status = "Passed"
    return name, score, status  # Returns a tuple: ("Swamy", 95, "Passed")

# Receiving and unpacking returned values
user_name, user_score, outcome = get_user_stats()

print(f"User: {user_name} | Score: {user_score} | Result: {outcome}")


def divide_numbers(numerator, denominator):
    """Calculates division and returns quotient along with success flag."""
    if denominator == 0:
        return False, "Error: Division by zero is not allowed"
    
    quotient = numerator / denominator
    return True, quotient

# Test successful division
success, value = divide_numbers(10, 2)
if success:
    print("Result:", value)  # Output: Result: 5.0

# Test zero division
success, error_msg = divide_numbers(10, 0)
if not success:
    print(error_msg)        # Output: Error: Division by zero is not allowed

def create_profile(username, role):
    return f"User: {username} | Role: {role}"

# Order matters
print(create_profile("swamy85", "Developer"))  # User: swamy85 | Role: Developer

def calculate_sum(*numbers):
    # numbers is a tuple of all passed arguments
    total = sum(numbers)
    return total

print(calculate_sum(10, 20))         # 30
print(calculate_sum(5, 15, 25, 35))  # 80


def print_user_details(**details):
    # details is a dictionary of key-value pairs
    for key, val in details.items():
        print(f"{key}: {val}")

print_user_details(name="Swamy", role="Engineer", location="Hyderabad")

def process_data(data_id, *values, status="active", **metadata):
    print(f"ID: {data_id}")
    print(f"Values: {values}")
    print(f"Status: {status}")
    print(f"Metadata: {metadata}")

process_data(101, 1, 2, 3, status="pending", user="Admin", env="Prod")

def greet(name, message="Welcome to Python"):
    return f"Hello {name}, {message}!"

print(greet("Swamy"))                          # Uses default message
print(greet("Swamy", "Good morning"))          # Overrides default message