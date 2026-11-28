# main.py

# 1. Import full module
import calculator
print(calculator.add(10, 5))       # 15
print(calculator.PI)               # 3.14159

# 2. Import specific items
from calculator import multiply, PI
print(multiply(4, 2))              # 8

# 3. Import with alias
import calculator as calc
print(calc.add(2, 3))              # 5

from calculator import multiply as mult
print(mult(3, 3))                  # 9


import math
import random
import datetime

print(math.sqrt(16))               # 4.0
print(random.randint(1, 10))       # Random integer between 1 and 10
print(datetime.date.today())       # Current date (e.g., 2026-11-05)