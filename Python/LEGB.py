# Local (L)        -> Inside current function block
#   Enclosing (E)    -> Outer function in nested functions
#   Global (G)       -> Top-level module/file scope
#   Built-in (B)      -> Python pre-defined names (len, print, range)

counter = 0  # Global variable

def increment():
    global counter
    counter += 1  # Modifies top-level global counter

increment()
print("Global counter:", counter)  # Output: 1

def outer_func():
    count = 10  # Enclosing scope variable

    def inner_func():
        nonlocal count
        count += 5  # Modifies outer_func's variable
        print("Inner count:", count)

    inner_func()
    print("Outer count:", count)

outer_func()
# Output:
# Inner count: 15
# Outer count: 15

# Demonstrating LEGB lookups
x = "Global X"

def outer():
    x = "Enclosing X"

    def inner():
        # Searching order: Local -> Enclosing -> Global -> Built-in
        x = "Local X"
        print("Resolved inside inner():", x)

    inner()
    print("Resolved inside outer():", x)

outer()
print("Resolved in main module:", x)

# Output:
# Resolved inside inner(): Local X
# Resolved inside outer(): Enclosing X
# Resolved in main module: Global X