try:
    print(int(input()))
except (ValueError, TypeError) as error:
    print(type(error).__name__)
