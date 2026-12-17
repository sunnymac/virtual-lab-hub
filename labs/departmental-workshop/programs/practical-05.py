PATH = "books.txt"
def read_books():
    try:
        with open(PATH, "r", encoding="utf-8") as file:
            return [line.strip() for line in file if line.strip()]
    except FileNotFoundError:
        return []

while True:
    action = input("Add/Search/Show/Exit: ").strip().lower()
    if action == "exit":
        break
    if action == "add":
        title = input("Book title: ").strip()
        if not title:
            print("Title cannot be empty")
            continue
        with open(PATH, "a", encoding="utf-8") as file:
            file.write(title + "\n")
        print("Saved")
    elif action == "search":
        query = input("Search title: ").strip().casefold()
        matches = [title for title in read_books() if query in title.casefold()]
        print(matches if matches else "No matching books")
    elif action == "show":
        print(read_books())
    else:
        print("Invalid action")
