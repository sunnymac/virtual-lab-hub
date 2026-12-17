inventory = [("P101", "Pen"), ("P102", "Notebook")]
while True:
    action = input("Add/Search/Remove/Show/Exit: ").strip().lower()
    if action == "exit":
        break
    if action == "show":
        print(inventory)
        continue
    if action not in ("add", "search", "remove"):
        print("Invalid action")
        continue
    code = input("Product code: ").strip().upper()
    found = None
    for product in inventory:
        if product[0] == code:
            found = product
            break
    if action == "add":
        name = input("Product name: ").strip()
        if not code or not name or found is not None:
            print("Invalid or duplicate product")
        else:
            inventory.append((code, name))
            print("Added")
    elif found is None:
        print("Not found")
    elif action == "remove":
        inventory.remove(found)
        print("Removed")
    else:
        print(found)
