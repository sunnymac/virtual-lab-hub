import string
password = input("Fictional sample password: ")
upper = lower = digit = special = False
for ch in password:
    if "A" <= ch <= "Z":
        upper = True
    elif "a" <= ch <= "z":
        lower = True
    elif "0" <= ch <= "9":
        digit = True
    elif ch in string.punctuation:
        special = True
checks = {"Length >= 8": len(password) >= 8,
          "Uppercase": upper, "Lowercase": lower,
          "Digit": digit, "Punctuation": special}
for rule, passed in checks.items():
    print(rule, "PASS" if passed else "FAIL")
score = sum(checks.values())
print(f"Rules met: {score}/5")
print("All rules met" if score == 5 else "Partial" if score >= 3 else "Few rules met")
