print("Hello world!")

# Creating variables
# Valid & idiomatic Python variables
user_age = 22
total_price = 199.99
is_active = True

# Multiple assignment in a single line
x, y, z = 10, 20, 30

# Assigning the same value to multiple variables
a = b = c = 0

print(user_age, total_price, is_active)
print(x, y, z)

# Variable declarations
item_count = 3             # int
unit_price = 14.50         # float
product_name = "Notebook"  # str
in_stock = True            # bool
discount_code = None       # NoneType

# Displaying values
print("Product:", product_name)
print("Total Cost:", item_count * unit_price)
print("In Stock:", in_stock)
print("Discount Applied:", discount_code)


x = 42
y = 3.14
z = "Python"

print(type(x))  # <class 'int'>
print(type(y))  # <class 'float'>
print(type(z))  # <class 'str'>

age = 25

# Checking single type
print(isinstance(age, int))        # True
print(isinstance(age, str))        # False

# Checking multiple allowed types
print(isinstance(age, (int, float))) # True (checks if int OR float)


# Declare different variables
val_int = 100
val_float = 99.99
val_str = "Hello"
val_bool = False
val_none = None

# Using type()
print("val_int type:", type(val_int))        # <class 'int'>
print("val_float type:", type(val_float))    # <class 'float'>
print("val_str type:", type(val_str))        # <class 'str'>
print("val_bool type:", type(val_bool))      # <class 'bool'>
print("val_none type:", type(val_none))      # <class 'NoneType'>

# Conditional type checking example
data = "12345"

if isinstance(data, str):
    print("Data is a string of length:", len(data))
elif isinstance(data, int):
    print("Data is an integer with value:", data)



age = 22
has_license = True
has_criminal_record = False

# Example 1: using 'and'
can_drive = (age >= 18) and has_license
print("Can drive:", can_drive)  # True

# Example 2: using 'or'
is_eligible_for_discount = (age < 18) or (age >= 60)
print("Discount eligible:", is_eligible_for_discount)  # False

# Example 3: using 'not'
is_clean_record = not has_criminal_record
print("Clean record:", is_clean_record)  # True

# Example 4: combining operators
# 'not' has higher precedence than 'and', which is higher than 'or'
is_permitted = (age >= 18 and has_license) and not has_criminal_record
print("Permitted:", is_permitted)  # True


# Initial assignment
score = 100
print("Initial score:", score)

# Increment score
score += 50    # Equivalent to: score = score + 50
print("After += 50:", score)  # 150

# Apply penalty
score -= 20    # Equivalent to: score = score - 20
print("After -= 20:", score)  # 130

# Apply multiplier
score *= 2     # Equivalent to: score = score * 2
print("After *= 2:", score)   # 260

# Floor division
score //= 5    # Equivalent to: score = score // 5
print("After //= 5:", score)  # 52

# Modulus assign
score %= 10    # Equivalent to: score = score % 10
print("After %= 10:", score)  # 2

a = 5   # binary: 0101
b = 3   # binary: 0011

print("a & b :", a & b)   # 1
print("a | b :", a | b)   # 7
print("a ^ b :", a ^ b)   # 6
print("~a    :", ~a)      # -6
print("a << 1:", a << 1)  # 10
print("a >> 1:", a >> 1)  # 2

# Checking if a number is odd/even using Bitwise AND (& 1)
num = 7
if num & 1:
    print(f"{num} is Odd")
else:
    print(f"{num} is Even")
    