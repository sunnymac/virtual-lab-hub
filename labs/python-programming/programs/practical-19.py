choice = input().strip()
try:
    if choice == 'value':
        number = int('abc')
    elif choice == 'name':
        print(undefined_variable)
    elif choice == 'io':
        with open('/__python_lab_missing__/sample.txt', encoding='utf-8') as f:
            print(f.read())
    else:
        number = int('42')
        print(number)
except ValueError:
    print('Handled ValueError')
except NameError:
    print('Handled NameError')
except OSError:
    print('Handled IOError / OSError')
else:
    print('No exception')
finally:
    print('Finished')
