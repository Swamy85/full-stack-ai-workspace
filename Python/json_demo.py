# Serialization (Encoding): Converting Python objects (dicts, lists, strings, etc.) into JSON formatted text or files.

# Deserialization (Decoding): Converting JSON formatted text or files back into standard Python objects.

# 1. Working with Strings (json.dumps and json.loads)
# Use the "s" suffix functions when converting to/from Python strings.

# Serialization: json.dumps() (Object -> JSON String)

import json

student_data = {
    "name": "Swamy",
    "age": 23,
    "is_graduated": True,
    "skills": ["Java", "Python", "React"]
}

# Convert Python dict to formatted JSON string
json_string = json.dumps(student_data, indent=4)
print(json_string)

# Deserialization: json.loads() JSON String -> Object

raw_json = '{"name": "Swamy", "role": "Developer", "active": true}'

# Parse JSON string into Python dict
user_dict = json.loads(raw_json)
print(user_dict["name"])   # Output: Swamy
print(type(user_dict))     # Output: <class 'dict'>


# Writing JSON to a File: json.dump()

import json

config = {
    "app_name": "CricketClash",
    "version": "1.0.0",
    "port": 5000,
    "debug_mode": False
}

# Windows path handling with raw string
config_path = r"C:\Users\Public\config.json"

with open(config_path, "w", encoding="utf-8") as file:
    json.dump(config, file, indent=4)

print("Configuration written successfully.")


# Reading JSON from a File: json.load()

with open(config_path, "r", encoding="utf-8") as file:
    loaded_config = json.load(file)

print(f"Loaded App: {loaded_config['app_name']}")
print(f"Port: {loaded_config['port']}")