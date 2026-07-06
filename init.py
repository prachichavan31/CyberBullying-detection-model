import os

base_path = os.path.join(os.getcwd(), "backend", "app")

folders = [
    "",
    "models",
    "routes",
    "schemas",
    "services",
    "utils",
    "ml"
]

for folder in folders:
    dir_path = os.path.join(base_path, folder)
    os.makedirs(dir_path, exist_ok=True)

    init_file = os.path.join(dir_path, "__init__.py")
    if not os.path.exists(init_file):
        with open(init_file, "w", encoding="utf-8") as f:
            f.write("# Package initializer\n")
        print(f"Created: {init_file}")
    else:
        print(f"Already exists: {init_file}")

print("All __init__.py files created successfully.")