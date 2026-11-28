# Exceptions are errors that occur during program execution. If unhandled, an exception crashes your program. Exception handling allows you to handle runtime errors gracefully and keep your application running.

try:
    number = int(input("Enter a number: "))
    result = 100 / number
    print(f"Result: {result}")
except ZeroDivisionError:
    print("Error: You cannot divide by zero!")
except ValueError:
    print("Error: Please enter a valid integer!")

try:
    file = open("config.txt", "r")
    content = file.read()
except (FileNotFoundError, PermissionError) as err:
    print(f"File handling error: {err}")


try:
    num1 = int("50")
    num2 = int("10")
    quotient = num1 / num2
except ZeroDivisionError:
    print("Division by zero failed.")
except ValueError:
    print("Invalid number conversion.")
else:
    print(f"Calculation successful! Result: {quotient}")
finally:
    print("Cleanup: Execution complete.")


# Gracefully opening a file path on Windows
file_path = r"C:\non_existent_folder\data.txt"

try:
    with open(file_path, "r") as file:
        data = file.read()
except FileNotFoundError as err:
    print(f"[Windows System Error] Specified file path was not found: {err}")
finally:
    print("Operation attempt logged.")

class InsufficientFundsError(Exception):
    """Raised when a bank transaction exceeds the available account balance."""
    pass

def withdraw_money(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(f"Attempted to withdraw ₹{amount:,}, but available balance is only ₹{balance:,}.")
    
    balance -= amount
    return balance

# Example usage
account_balance = 5000
withdrawal_amount = 7500

try:
    account_balance = withdraw_money(account_balance, withdrawal_amount)
except InsufficientFundsError as err:
    print(f"[Transaction Declined] {err}")


class ValidationError(Exception):
    """Custom exception for user input validation errors."""
    def __init__(self, field_name, message, code=400):
        super().__init__(message)
        self.field_name = field_name
        self.message = message
        self.code = code

def validate_age(age):
    if age < 18:
        raise ValidationError(
            field_name="age", 
            message="User must be at least 18 years old.", 
            code=422
        )
    return True

# Example handling with access to custom attributes
try:
    validate_age(15)
except ValidationError as err:
    print(f"HTTP Status: {err.code}")
    print(f"Invalid Field: {err.field_name}")
    print(f"Details: {err.message}")