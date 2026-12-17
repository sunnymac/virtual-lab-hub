contacts = {"Asha": "0000000001", "Ravi": "0000000002"}
while True:
    action = input("Add/Search/Delete/Show/Exit: ").strip().lower()
    if action == "exit":
        break
    if action == "show":
        for name, phone in contacts.items():
            print(name, phone)
        continue
    if action not in ("add", "search", "delete"):
        print("Invalid action")
        continue
    name = input("Name: ").strip()
    if not name:
        print("Name cannot be empty")
        continue
    if action == "add":
        phone = input("Phone: ").strip()
        if not phone or not phone.removeprefix("+").isascii() or not phone.removeprefix("+").isdigit():
            print("Use digits, with optional leading +")
            continue
        contacts[name] = phone
        print("Saved")
    elif action == "search":
        print(contacts.get(name, "Not found"))
    elif name in contacts:
        del contacts[name]
        print("Deleted")
    else:
        print("Not found")
