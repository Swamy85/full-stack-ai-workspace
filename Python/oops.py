# Object-Oriented Programming (OOP) is a programming paradigm based on the concept of "objects", which contain data in the form of attributes (variables) and code in the form of methods (functions).

# Class Definition (Blueprint)
class Student:
    # Class attribute (shared by all instances)
    college_name = "Vardhaman College of Engineering"

# Object Creation (Instantiation)
student1 = Student()
student2 = Student()

print(student1.college_name)  # Vardhaman College of Engineering
print(student2.college_name)  # Vardhaman College of Engineering

class Car:
    wheels = 4  # Class attribute (all cars have 4 wheels)

car1 = Car()
car2 = Car()

# Modifying class attribute via class name updates all instances
Car.wheels = 4

# Creating instance-specific modifications
car1.model = "Sedan"  # Instance attribute added dynamically
car2.model = "SUV"    # Instance attribute added dynamically

print(f"Car 1: {car1.model}, Wheels: {car1.wheels}")  # Car 1: Sedan, Wheels: 4
print(f"Car 2: {car2.model}, Wheels: {car2.wheels}")  # Car 2: SUV, Wheels: 4

class User:
    pass

u = User()

print(type(u))              # <class '__main__.User'>
print(isinstance(u, User))  # True


# the __init__() method is a special built-in method (known as a constructor) that automatically executes whenever a new object is created from a class.
# The primary purpose of __init__() is to initialize an object's instance attributes with initial values when memory is allocated for the instance.

# self represents the current instance of the class.

class Student:
    # Constructor method
    def __init__(self, name, roll_no, branch="CSE"):
        # Instance attributes (unique to each object)
        self.name = name
        self.roll_no = roll_no
        self.branch = branch

    # Instance method using self to access attributes
    def display_details(self):
        print(f"Name: {self.name} | Roll No: {self.roll_no} | Branch: {self.branch}")

# Creating instances (self is passed automatically by Python)
student1 = Student("Kotari Swamy", 101)
student2 = Student("Rahul VCE", 102, "ECE")

# Invoking instance methods
student1.display_details()
# Output: Name: Akotare Swami | Roll No: 101 | Branch: CSE

student2.display_details()
# Output: Name: Rahul | Roll No: 102 | Branch: ECE

class BankAccount:
    def __init__(self, owner, initial_balance=0):
        self.owner = owner
        self.balance = initial_balance

    def deposit(self, amount):
        self.balance += amount
        print(f"Deposited Rs {amount:,}. New balance: Rs {self.balance:,}")

account = BankAccount("Swami", 5000)
account.deposit(2000)  # Deposited ₹2,000. New balance: ₹7,000

# Direct attribute modification
account.balance = 10000
print(f"Updated balance: Rs {account.balance:,}")  # Updated balance: ₹10,000

class Student:
    def __init__(self, name, score):
        self.name = name
        self.score = score

    # Instance method
    def get_result(self):
        return f"{self.name} scored {self.score}%"

# Class methods operate on the class itself rather than individual instances. They are marked with the @classmethod decorator and take cls as their first parameter.

class Student:
    passing_score = 40  # Class attribute

    def __init__(self, name, score):
        self.name = name
        self.score = score

    @classmethod
    def set_passing_score(cls, new_score):
        cls.passing_score = new_score

    # Factory method: creating an instance from a string
    @classmethod
    def from_string(cls, data_str):
        name, score = data_str.split("-")
        return cls(name, int(score))

# Using class methods
Student.set_passing_score(50)
student1 = Student.from_string("Swami-85")
print(student1.name, student1.score)  # Swami 85


# @staticmethod

class Student:
    @staticmethod
    def is_valid_score(score):
        return 0 <= score <= 100

# Using static method without creating an instance
print(Student.is_valid_score(95))   # True
print(Student.is_valid_score(105))  # False


# Inheritance

# Parent Class
class Person:
    def __init__(self, name, user_id):
        self.name = name
        self.user_id = user_id

    def display_info(self):
        print(f"ID: {self.user_id} | Name: {self.name}")

# Child Class inheriting from Person
class Student(Person):
    def __init__(self, name, user_id, branch):
        # Call parent constructor using super()
        super().__init__(name, user_id)
        self.branch = branch

    # Overriding parent method
    def display_info(self):
        print(f"ID: {self.user_id} | Name: {self.name} | Branch: {self.branch}")

student = Student("Kotari Swamy", 101, "CSE")
student.display_info()  # Output: ID: 101 | Name: Akotare Swami | Branch: CSE

# Polymorphism

class Circle:
    def draw(self):
        print("Drawing a Circle")

class Square:
    def draw(self):
        print("Drawing a Square")

# Polymorphic behavior: treating different shapes uniformly
shapes = [Circle(), Square()]
for shape in shapes:
    shape.draw()

# Public: name — Accessible from anywhere.

# Protected: _name (Single underscore) — Hint that it should be used internally or in subclasses.

# Private: __name (Double underscore) — Triggers name mangling, preventing direct access outside the class.

class BankAccount:
    def __init__(self, owner, balance):
        self.owner = owner
        self.__balance = balance  # Private attribute

    def deposit(self, amount):
        if amount > 0:
            self.__balance += amount
            print(f"Deposited: {amount:,}")

    def get_balance(self):  # Getter method
        return self.__balance

account = BankAccount("Swamy", 5000)
account.deposit(1500)
print("Balance:", account.get_balance())  # Output: Balance: 6500

# Direct access fails due to name mangling
# print(account.__balance)  # Raises AttributeError



class Book:
    def __init__(self, title, author):
        self.title = title
        self.author = author

    def __str__(self):
        return f"'{self.title}' by {self.author}"

    def __repr__(self):
        return f"Book(title='{self.title}', author='{self.author}')"

book = Book("Clean Code", "Robert C. Martin")
print(str(book))   # Output: 'Clean Code' by Robert C. Martin
print(repr(book))  # Output: Book(title='Clean Code', author='Robert C. Martin')

class Vector2D:
    def __init__(self, x, y):
        self.x = x
        self.y = y

    # Overloading the '+' operator
    def __add__(self, other):
        return Vector2D(self.x + other.x, self.y + other.y)

    # Overloading the '==' operator
    def __eq__(self, other):
        return self.x == other.x and self.y == other.y

    def __repr__(self):
        return f"Vector2D({self.x}, {self.y})"

v1 = Vector2D(2, 4)
v2 = Vector2D(3, 1)

v3 = v1 + v2
print(v3)          # Output: Vector2D(5, 5)
print(v1 == v2)    # Output: False

class Multiplier:
    def __init__(self, factor):
        self.factor = factor

    def __call__(self, number):
        return number * self.factor

double = Multiplier(2)
print(double(5))  # Output: 10

# Modern Syntax (Python 3.10+)
def process_id(user_id: int | str) -> str:
    return f"User ID: {user_id}"

print(process_id(101))       # Output: User ID: 101
print(process_id("US-101"))  # Output: User ID: US-101

# Legacy Syntax (Python 3.9 and earlier)
from typing import Union

def format_price(amount: Union[int, float]) -> str:
    return f"₹{amount:.2f}"

from typing import Optional

# Modern Python 3.10+ syntax
def find_student(roll_no: int) -> str | None:
    students = {101: "Akotare Swami", 102: "Rahul"}
    return students.get(roll_no)  # Returns None if roll_no not found

# Explicit Optional import (Python 3.9-)
def get_middle_name(full_name: str) -> Optional[str]:
    parts = full_name.split()
    if len(parts) > 2:
        return parts[1]
    return None

result = find_student(999)
if result is None:
    print("Student not found.")

from typing import Any

def print_data(item: Any) -> None:
    print(item)

from typing import TypeVar

T = TypeVar("T")  # Declare a generic type variable

def get_first_element(items: list[T]) -> T:
    """Returns the first item, preserving its exact type."""
    return items[0]

num = get_first_element([10, 20, 30])      # Inferred return type is int
name = get_first_element(["Swami", "Rahul"]) # Inferred return type is str

from typing import TypeVar, Generic

T = TypeVar("T")

class Stack(Generic[T]):
    def __init__(self) -> None:
        self._items: list[T] = []

    def push(self, item: T) -> None:
        self._items.append(item)

    def pop(self) -> T:
        return self._items.pop()

# Type-checked Stack of integers
int_stack = Stack[int]()
int_stack.push(100)
# int_stack.push("error") # mypy flags this as a type error!

# Type-checked Stack of strings
str_stack = Stack[str]()
str_stack.push("Python")

import time

def fetch_data(task_id: int, delay: int) -> str:
    print(f"Task {task_id}: Starting request...")
    time.sleep(delay)  # Blocks the entire thread
    print(f"Task {task_id}: Finished waiting!")
    return f"Data {task_id}"

def main():
    start_time = time.time()
    
    # Executes sequentially (total wait time = 2 + 3 = 5 seconds)
    fetch_data(1, 2)
    fetch_data(2, 3)
    
    elapsed = time.time() - start_time
    print(f"Total time elapsed: {elapsed:.2f} seconds")

main()


import asyncio

# Define an async function (Coroutine)
async def main() -> None:
    print("Hello from Async Python!")

# Run the coroutine using the event loop
asyncio.run(main())

import asyncio
import time

async def fetch_data(source_id: int, delay: int) -> str:
    print(f"[Source {source_id}] Requesting data...")
    # Yield control to the event loop for 'delay' seconds
    await asyncio.sleep(delay)
    print(f"[Source {source_id}] Received data after {delay}s!")
    return f"Result {source_id}"

async def main() -> None:
    start_time = time.time()
    
    # Executing sequential awaits within a coroutine
    res1 = await fetch_data(1, 2)
    res2 = await fetch_data(2, 1)
    
    elapsed = time.time() - start_time
    print(f"Sequential Execution Time: {elapsed:.2f} seconds")

asyncio.run(main())

import asyncio
import time

async def fetch_api(service_name: str, delay: int) -> dict[str, str]:
    print(f"Starting fetch for {service_name}...")
    await asyncio.sleep(delay)
    print(f"Completed fetch for {service_name}!")
    return {"service": service_name, "status": "200 OK"}

async def main() -> None:
    start_time = time.time()
    
    # Schedule and run multiple tasks concurrently
    results = await asyncio.gather(
        fetch_api("WeatherAPI", 3),
        fetch_api("UserAuthAPI", 1),
        fetch_api("PaymentGateway", 2)
    )
    
    elapsed = time.time() - start_time
    print(f"\nAll API responses: {results}")
    print(f"Total Concurrent Execution Time: {elapsed:.2f} seconds")

asyncio.run(main())


import logging

# Configure log output format and severity threshold
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S"
)

def divide_funds(total_amount: float, num_accounts: int) -> float:
    logging.info(f"Splitting ₹{total_amount:,} among {num_accounts} accounts.")
    if num_accounts == 0:
        logging.error("Attempted to divide funds across zero accounts.")
        raise ValueError("Account count cannot be zero.")
    return total_amount / num_accounts

try:
    result = divide_funds(10000, 4)
    logging.info(f"Split successful: ₹{result:,.2f} per account.")
    divide_funds(5000, 0)
except ValueError as err:
    logging.warning(f"Operation halted: {err}")