# string literarls '...' & "..." & '''...'''
#String Indexing and Slicing
# String:   P   y   t   h   o   n
#  Index:    0   1   2   3   4   5
# Neg Ind:  -6  -5  -4  -3  -2  -1

text = "Python Programming"

print(text[0])       # 'P' (First character)
print(text[-1])      # 'g' (Last character)
print(text[0:6])     # 'Python' (Index 0 to 5)
print(text[7:])      # 'Programming' (Index 7 to end)
print(text[:6])      # 'Python' (Start to index 5)
print(text[::-1])    # 'gnimmargorP nohtyP' (Reverses string)

# .lower()
# .upper()
# .strip()-> removes leading and trailing spaces
# .split()
# .startswith()
# .endswith()


raw_input = "  alice,25,developer  "

# Cleaning and processing text
cleaned_input = raw_input.strip()
print("Cleaned:", cleaned_input)  # "alice,25,developer"

# Splitting data into a list
data = cleaned_input.split(",")
print("Split Data:", data)        # ['alice', '25', 'developer']

# Extracting and formatting name
name = data[0].capitalize()
role = data[2].upper()

# Joining list elements into a sentence
formatted_info = " | ".join([name, data[1], role])
print("Joined Info:", formatted_info)  # "Alice | 25 | DEVELOPER"

# f-strings
# ===============

name="Alice"
age=25

msg=f"Hello, my name is {name} and i am{age} years old."
print(msg)

x = 10
y = 20
text = "python"

print(f"Sum: {x + y}")                  # Sum: 30
print(f"Uppercase: {text.upper()}")     # Uppercase: PYTHON
print(f"Is x even? {x % 2 == 0}")      # Is x even? True

# :.Nf
title = "Python"

print(f"{title:<10}")   # Left-align in 10-char width: 'Python    '
print(f"{title:>10}")   # Right-align in 10-char width: '    Python'
print(f"{title:^10}")   # Center-align in 10-char width: '  Python  '

length = 5.2
width = 3.0

print(f"{length=}, {width=}, area={length * width}")
# Output: length=5.2, width=3.0, area=15.6

item = "Laptop"
quantity = 3
unit_price = 49999.99
discount = 0.10

total = quantity * unit_price * (1 - discount)

# Combining formatting options
invoice_summary = f"""
--- INVOICE SUMMARY ---
Item:       {item}
Quantity:   {quantity}
Unit Price: Rs.{unit_price:,.2f}
Discount:   {discount:.0%}
Total Due:  Rs.{total:,.2f}
-----------------------
"""

print(invoice_summary)