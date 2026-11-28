# Import directly using the clean package interface defined in __init__.py
from my_package import add, reverse_string

# Or import specific submodules directly:
# from my_package.math_utils import add
# from my_package.string_utils import reverse_string

def run():
    sum_result = add(15, 25)
    reversed_text = reverse_string("Python")

    print(f"Sum: {sum_result}")
    print(f"Reversed Text: {reversed_text}")

if __name__ == "__main__":
    run()