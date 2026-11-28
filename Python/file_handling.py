# r->read
# w->write
# a->append
# r+->read/write
# b->binary

# Modern, safe file handling using context manager
with open("sample.txt", "w", encoding="utf-8") as file:
    file.write("Hello from Python!\n")
    file.write("This is line 2.\n")

# File is automatically closed here

with open("sample.txt", "r", encoding="utf-8") as file:
    # Option 1: Read entire file content into a single string
    content = file.read()
    print("Full content:\n", content)

with open("sample.txt", "r", encoding="utf-8") as file:
    # Option 2: Iterate over lines directly (Memory efficient for large files)
    for line_num, line in enumerate(file, 1):
        print(f"Line {line_num}: {line.strip()}")

with open("sample.txt", "r", encoding="utf-8") as file:
    # Option 3: Read all lines into a list of strings
    lines = file.readlines()
    print("Lines list:", lines)

# Writing (Overwrites existing content)
with open("log.txt", "w", encoding="utf-8") as file:
    file.write("[INFO] Application started.\n")

# Appending (Adds new lines to the end without deleting existing text)
with open("log.txt", "a", encoding="utf-8") as file:
    file.write("[INFO] User logged in.\n")
    file.write("[WARNING] Memory usage high.\n")

import os

# Windows raw path syntax
file_path = r"C:\Users\Public\app_log.txt"

# Write lines to file
log_data = ["Event 1: System Boot", "Event 2: DB Connection Established"]

with open(file_path, "w", encoding="utf-8") as file:
    for entry in log_data:
        file.write(entry + "\n")

# Read back and verify existence
if os.path.exists(file_path):
    with open(file_path, "r", encoding="utf-8") as file:
        print("--- Windows Log Output ---")
        print(file.read())