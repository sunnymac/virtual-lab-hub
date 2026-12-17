window.LESSONS = [
  {
    "n": 1,
    "title": "Student Grade Calculator",
    "hours": 4,
    "concepts": [
      "input()",
      "float",
      "arithmetic",
      "if / elif / else"
    ],
    "aim": "Accept marks of five subjects, calculate the percentage and assign a grade using conditional logic.",
    "story": "Imagine a teacher preparing five-subject result sheets. Python can calculate the same result every time, without manually adding the marks.",
    "learn": [
      [
        "First Python program",
        "print(\"Hello\") displays a message. input(\"Marks: \") asks the user to type something and returns text. float() converts numeric text such as \"84.5\" into a number."
      ],
      [
        "Variables and lists",
        "A variable is a named box for a value. A list stores several values in order. marks.append(value) puts the next mark at the end."
      ],
      [
        "Percentage",
        "Assume each subject is out of 100, so total maximum = 500. percentage = total / 500 * 100. The syllabus does not prescribe a grading scale; this lesson uses an illustrative one."
      ],
      [
        "Conditions",
        "if checks a condition. elif checks another only if earlier conditions failed. else runs if no earlier condition is true. Python uses indentation to group statements."
      ]
    ],
    "steps": [
      "Start with an empty list",
      "Read and validate five marks",
      "Add marks and calculate percentage",
      "Compare grade thresholds from highest to lowest",
      "Display total, percentage and grade"
    ],
    "explain": [
      [
        "for i in range(5)",
        "Repeats the indented block five times; i is 0, 1, 2, 3, 4."
      ],
      [
        "marks.append(value)",
        "Stores a validated number."
      ],
      [
        "sum(marks) / 500 * 100",
        "Calculates the percentage before rounding for display."
      ],
      [
        "if percent >= 90",
        "Checks the highest grade first; the next elif is skipped when true."
      ]
    ],
    "mistakes": [
      "input() gives text, so convert it before arithmetic.",
      "Do not divide by 5 and then multiply by 100 again.",
      "Use >= to include the exact threshold.",
      "Reject marks below 0, above 100 or non-finite."
    ],
    "challenges": [
      "Test all five marks as 80.",
      "Try 0, 100 and a decimal mark.",
      "Change the grade scale in the Python editor."
    ],
    "quiz": [
      [
        "What does input() return?",
        [
          "Text",
          "Integer automatically",
          "List"
        ],
        0,
        "Use float() or int() to convert numeric text."
      ],
      [
        "Maximum total for five 100-mark subjects?",
        [
          "100",
          "500",
          "50"
        ],
        1,
        "Five times 100 is 500."
      ],
      [
        "Why test >=90 before >=80?",
        [
          "To avoid giving an A to an A+ score",
          "To sort the marks",
          "To repeat the input"
        ],
        0,
        "Only the first true branch runs."
      ],
      [
        "What is 400/500 × 100?",
        [
          "40",
          "80",
          "400"
        ],
        1,
        "The percentage is 80%."
      ]
    ],
    "viva": [
      [
        "What is a variable?",
        "A name referring to a value."
      ],
      [
        "Difference between int and float?",
        "int represents whole numbers; float represents floating-point numbers."
      ],
      [
        "Why use elif?",
        "It checks another condition only when earlier branches failed."
      ],
      [
        "What is indentation?",
        "Leading whitespace defining a Python block."
      ]
    ],
    "code": "marks = []\nfor i in range(5):\n    value = float(input(f\"Subject {i + 1} marks: \"))\n    if not 0 <= value <= 100:\n        raise ValueError(\"Marks must be between 0 and 100\")\n    marks.append(value)\n\ntotal = sum(marks)\npercent = total / 500 * 100\nif percent >= 90:\n    grade = \"A+\"\nelif percent >= 80:\n    grade = \"A\"\nelif percent >= 70:\n    grade = \"B\"\nelif percent >= 60:\n    grade = \"C\"\nelif percent >= 50:\n    grade = \"D\"\nelif percent >= 35:\n    grade = \"E\"\nelse:\n    grade = \"F\"\nprint(f\"Total: {total:g}/500\")\nprint(f\"Percentage: {percent:.2f}%\")\nprint(\"Grade:\", grade)\n",
    "inputs": "85\n90\n78\n88\n84",
    "output": "Subject 1 marks: Subject 2 marks: Subject 3 marks: Subject 4 marks: Subject 5 marks: Total: 425/500\nPercentage: 85.00%\nGrade: A\n",
    "examples": [
      [
        "Boundary",
        "80\n80\n80\n80\n80",
        "Subject 1 marks: Subject 2 marks: Subject 3 marks: Subject 4 marks: Subject 5 marks: Total: 400/500\nPercentage: 80.00%\nGrade: A\n"
      ],
      [
        "Low marks",
        "10\n20\n30\n40\n50",
        "Subject 1 marks: Subject 2 marks: Subject 3 marks: Subject 4 marks: Subject 5 marks: Total: 150/500\nPercentage: 30.00%\nGrade: F\n"
      ]
    ]
  },
  {
    "n": 2,
    "title": "Odd and Even Roll Numbers",
    "hours": 2,
    "concepts": [
      "lists",
      "for loop",
      "% operator",
      "if / else"
    ],
    "aim": "Classify student roll numbers into separate odd and even lists using loops and conditions.",
    "story": "A teacher wants to divide a class into two groups. A roll number that is divisible by two belongs to the even group; all others belong to the odd group.",
    "learn": [
      [
        "List basics",
        "A list is an ordered collection, written with square brackets: [1, 2, 3]. It can grow when append() is called."
      ],
      [
        "Remainder",
        "The expression 7 % 2 gives 1; 8 % 2 gives 0. The % symbol is the remainder operator."
      ],
      [
        "Loop and decision",
        "for roll in rolls visits each number once. if roll % 2 == 0 checks evenness. == compares values, while = assigns a value."
      ]
    ],
    "steps": [
      "Read roll numbers separated by spaces",
      "Create two empty lists",
      "Visit each roll number",
      "Check its remainder after division by 2",
      "Append to the correct list and print both"
    ],
    "explain": [
      [
        "input().split()",
        "Splits a line of text at whitespace."
      ],
      [
        "[int(x) for x in ...]",
        "Converts each piece to an integer and makes a list."
      ],
      [
        "roll % 2 == 0",
        "True for even integers."
      ],
      [
        "odd.append(roll)",
        "Adds a roll number without replacing the earlier items."
      ]
    ],
    "mistakes": [
      "Use == for comparison, not =.",
      "Keep both lists outside the loop.",
      "Roll numbers should be positive integers."
    ],
    "challenges": [
      "Classify 1 to 10.",
      "Try only odd numbers.",
      "Modify the code to count both groups."
    ],
    "quiz": [
      [
        "What is 9 % 2?",
        [
          "0",
          "1",
          "4"
        ],
        1,
        "Nine divided by two leaves remainder one."
      ],
      [
        "What adds an item to a list?",
        [
          "append()",
          "split()",
          "print()"
        ],
        0,
        "append adds an item at the end."
      ],
      [
        "What checks equality?",
        [
          "=",
          "==",
          "!="
        ],
        1,
        "== compares two values."
      ],
      [
        "What happens to repeated rolls?",
        [
          "They are retained",
          "They are deleted",
          "An error always occurs"
        ],
        0,
        "Lists allow duplicates."
      ]
    ],
    "viva": [
      [
        "What is a list?",
        "An ordered, mutable collection."
      ],
      [
        "What is a loop?",
        "A block that repeats for each item or while a condition holds."
      ],
      [
        "What is modulo?",
        "The remainder after division."
      ],
      [
        "What is append?",
        "A method that adds one item to a list."
      ]
    ],
    "code": "rolls = [int(x) for x in input(\"Roll numbers: \").split()]\nodd = []\neven = []\nfor roll in rolls:\n    if roll <= 0:\n        raise ValueError(\"Roll numbers must be positive\")\n    if roll % 2 == 0:\n        even.append(roll)\n    else:\n        odd.append(roll)\nprint(\"Odd:\", odd)\nprint(\"Even:\", even)\n",
    "inputs": "1 2 3 4 5 6 7 8",
    "output": "Roll numbers: Odd: [1, 3, 5, 7]\nEven: [2, 4, 6, 8]\n",
    "examples": [
      [
        "Only odd",
        "1 3 5 7",
        "Roll numbers: Odd: [1, 3, 5, 7]\nEven: []\n"
      ],
      [
        "Duplicates",
        "2 2 3 3",
        "Roll numbers: Odd: [3, 3]\nEven: [2, 2]\n"
      ]
    ]
  },
  {
    "n": 3,
    "title": "Store Inventory Manager",
    "hours": 4,
    "concepts": [
      "list",
      "tuple",
      "append",
      "remove",
      "search"
    ],
    "aim": "Manage a list of products, using tuples for fixed product code and name. Support adding, removing and searching products.",
    "story": "A shopkeeper stores each product as a small pair: code and name. A list holds all the product pairs. A product code is unique so the same product is not accidentally entered twice.",
    "learn": [
      [
        "List vs tuple",
        "A list can be modified. A tuple such as (\"P101\", \"Pen\") groups fixed details and cannot be changed in place."
      ],
      [
        "Indexing",
        "product[0] is the code, product[1] the name. Python indexes start at 0."
      ],
      [
        "Search",
        "Visit each tuple until its code matches. The next() expression can return the first match, or None when absent."
      ],
      [
        "Removal",
        "Remove the matching tuple from the outer list. This changes the list, not the tuple."
      ]
    ],
    "steps": [
      "Create sample inventory",
      "Read an operation and code",
      "Search for matching code",
      "Add or remove only when valid",
      "Display current inventory"
    ],
    "explain": [
      [
        "inventory = [(\"P101\", \"Pen\"), ...]",
        "A list containing tuples."
      ],
      [
        "for product in inventory",
        "Inspects one tuple at a time."
      ],
      [
        "inventory.append((code, name))",
        "Adds a new fixed pair."
      ],
      [
        "inventory.remove(found)",
        "Removes exactly the found tuple."
      ]
    ],
    "mistakes": [
      "Do not try to assign product[1] directly.",
      "Reject duplicate codes and blank fields.",
      "Check that a product exists before removing it."
    ],
    "challenges": [
      "Add a product, search for it, then remove it.",
      "Try a duplicate code.",
      "Add a display of the number of products."
    ],
    "quiz": [
      [
        "Which is immutable?",
        [
          "List",
          "Tuple",
          "Both"
        ],
        1,
        "Tuple items cannot be reassigned."
      ],
      [
        "What is product[0]?",
        [
          "The code",
          "The name",
          "The whole list"
        ],
        0,
        "Index zero is the first tuple element."
      ],
      [
        "How to remove a matched tuple?",
        [
          "inventory.remove(found)",
          "found.remove()",
          "print(found)"
        ],
        0,
        "The outer list is mutable."
      ],
      [
        "Why use unique codes?",
        [
          "To identify a single product",
          "To sort prices",
          "To prevent all typing"
        ],
        0,
        "A unique identifier avoids ambiguous matches."
      ]
    ],
    "viva": [
      [
        "What is a tuple?",
        "An ordered immutable collection."
      ],
      [
        "Can a list contain tuples?",
        "Yes."
      ],
      [
        "What is None?",
        "A special value representing absence."
      ],
      [
        "What is a unique identifier?",
        "A value that distinguishes one record from another."
      ]
    ],
    "code": "inventory = [(\"P101\", \"Pen\"), (\"P102\", \"Notebook\")]\nwhile True:\n    action = input(\"Add/Search/Remove/Show/Exit: \").strip().lower()\n    if action == \"exit\":\n        break\n    if action == \"show\":\n        print(inventory)\n        continue\n    if action not in (\"add\", \"search\", \"remove\"):\n        print(\"Invalid action\")\n        continue\n    code = input(\"Product code: \").strip().upper()\n    found = None\n    for product in inventory:\n        if product[0] == code:\n            found = product\n            break\n    if action == \"add\":\n        name = input(\"Product name: \").strip()\n        if not code or not name or found is not None:\n            print(\"Invalid or duplicate product\")\n        else:\n            inventory.append((code, name))\n            print(\"Added\")\n    elif found is None:\n        print(\"Not found\")\n    elif action == \"remove\":\n        inventory.remove(found)\n        print(\"Removed\")\n    else:\n        print(found)\n",
    "inputs": "add\nP103\nPencil\nsearch\nP103\nshow\nremove\nP103\nshow\nexit",
    "output": "Add/Search/Remove/Show/Exit: Product code: Product name: Added\nAdd/Search/Remove/Show/Exit: Product code: ('P103', 'Pencil')\nAdd/Search/Remove/Show/Exit: [('P101', 'Pen'), ('P102', 'Notebook'), ('P103', 'Pencil')]\nAdd/Search/Remove/Show/Exit: Product code: Removed\nAdd/Search/Remove/Show/Exit: [('P101', 'Pen'), ('P102', 'Notebook')]\nAdd/Search/Remove/Show/Exit: ",
    "examples": [
      [
        "Duplicate",
        "add\nP101\nOther\nshow\nexit",
        "Add/Search/Remove/Show/Exit: Product code: Product name: Invalid or duplicate product\nAdd/Search/Remove/Show/Exit: [('P101', 'Pen'), ('P102', 'Notebook')]\nAdd/Search/Remove/Show/Exit: "
      ],
      [
        "Missing",
        "search\nP999\nremove\nP999\nexit",
        "Add/Search/Remove/Show/Exit: Product code: Not found\nAdd/Search/Remove/Show/Exit: Product code: Not found\nAdd/Search/Remove/Show/Exit: "
      ]
    ]
  },
  {
    "n": 4,
    "title": "Alphabetical Attendance List",
    "hours": 4,
    "concepts": [
      "list",
      "sorted()",
      "str.casefold",
      "user input"
    ],
    "aim": "Maintain an alphabetically sorted list of student names for attendance using sorted() and user input.",
    "story": "A teacher receives names in random order. Sorting makes attendance easier. Here we ignore differences between uppercase and lowercase while preserving the typed names.",
    "learn": [
      [
        "Reading several names",
        "Use a comma-separated input so names can contain spaces. split(\",\") separates entries and strip() removes extra spaces."
      ],
      [
        "sorted()",
        "Returns a new sorted list. The original list is not changed. list.sort() changes the existing list."
      ],
      [
        "Sorting key",
        "key=str.casefold compares names without case differences. Python sorting is stable: equal keys keep their original relative order."
      ]
    ],
    "steps": [
      "Read comma-separated names",
      "Trim spaces and discard empty entries",
      "Keep the original list",
      "Create sorted list with a case-insensitive key",
      "Display the ordered attendance list"
    ],
    "explain": [
      [
        "text.split(\",\")",
        "Separates the input at commas."
      ],
      [
        "name.strip()",
        "Removes surrounding whitespace."
      ],
      [
        "sorted(names, key=str.casefold)",
        "Creates a sorted copy using a case-insensitive key."
      ],
      [
        "enumerate(ordered, 1)",
        "Provides a serial number starting at one."
      ]
    ],
    "mistakes": [
      "sorted() returns a new list; save the result.",
      "Do not use a space delimiter for full names.",
      "Alphabetical order here is Unicode case-folded, not locale-specific dictionary order."
    ],
    "challenges": [
      "Try mixed case names.",
      "Include two identical names.",
      "Change to descending order using reverse=True."
    ],
    "quiz": [
      [
        "What does sorted() return?",
        [
          "New sorted list",
          "None",
          "A tuple always"
        ],
        0,
        "The source list remains unchanged."
      ],
      [
        "What removes surrounding spaces?",
        [
          "strip()",
          "append()",
          "len()"
        ],
        0,
        "strip removes leading and trailing whitespace."
      ],
      [
        "Why use casefold?",
        [
          "Ignore letter case for comparison",
          "Delete names",
          "Count names"
        ],
        0,
        "It creates a case-insensitive comparison key."
      ],
      [
        "What starts numbering at 1?",
        [
          "enumerate(names, 1)",
          "range(0)",
          "split()"
        ],
        0,
        "enumerate supplies index and item."
      ]
    ],
    "viva": [
      [
        "Difference between sorted and sort?",
        "sorted returns a new list; list.sort modifies the list."
      ],
      [
        "What is a sorting key?",
        "A function that supplies the value used for comparisons."
      ],
      [
        "Can two names be identical?",
        "Yes; a list retains duplicates."
      ],
      [
        "What is stable sorting?",
        "Equal keys retain their original relative order."
      ]
    ],
    "code": "text = input(\"Enter names separated by commas: \")\nnames = [name.strip() for name in text.split(\",\") if name.strip()]\nordered = sorted(names, key=str.casefold)\nprint(\"Original:\", names)\nprint(\"Attendance list:\")\nfor number, name in enumerate(ordered, 1):\n    print(number, name)\n",
    "inputs": "Zara, amit, Bhavya, Asha, Dev",
    "output": "Enter names separated by commas: Original: ['Zara', 'amit', 'Bhavya', 'Asha', 'Dev']\nAttendance list:\n1 amit\n2 Asha\n3 Bhavya\n4 Dev\n5 Zara\n",
    "examples": [
      [
        "Mixed case",
        "bob, Alice, alice, CHIRAG",
        "Enter names separated by commas: Original: ['bob', 'Alice', 'alice', 'CHIRAG']\nAttendance list:\n1 Alice\n2 alice\n3 bob\n4 CHIRAG\n"
      ],
      [
        "Whitespace",
        "  Neha, , Ravi,  Alka  ",
        "Enter names separated by commas: Original: ['Neha', 'Ravi', 'Alka']\nAttendance list:\n1 Alka\n2 Neha\n3 Ravi\n"
      ]
    ]
  },
  {
    "n": 5,
    "title": "Library Book Records with Files",
    "hours": 4,
    "concepts": [
      "open()",
      "with",
      "read",
      "append mode",
      "text files"
    ],
    "aim": "Add, search and display book records stored in a text file using Python file handling.",
    "story": "A list disappears when a Python program closes. A text file can retain book titles so a librarian can read them during a later session.",
    "learn": [
      [
        "Text files",
        "A text file stores characters. Here we use books.txt, one title per line. This simple format is chosen for beginners."
      ],
      [
        "File modes",
        "\"r\" opens for reading; \"a\" appends without erasing old records and creates a missing file; \"w\" overwrites existing content."
      ],
      [
        "with open(...)",
        "The with block automatically closes the file, even if an exception occurs. encoding=\"utf-8\" supports a wide range of characters."
      ],
      [
        "Searching",
        "Read the file line by line, remove the newline with strip(), compare case-folded text. Handle a missing file as an empty library."
      ]
    ],
    "steps": [
      "Choose add, search or show",
      "For add, open in append mode and write one line",
      "For search/show, read existing lines",
      "Compare titles for a search",
      "Close the file and display output"
    ],
    "explain": [
      [
        "with open(PATH, \"a\", encoding=\"utf-8\") as file",
        "Opens an append stream and closes it automatically."
      ],
      [
        "file.write(title + \"\\n\")",
        "Writes a title followed by a line break."
      ],
      [
        "except FileNotFoundError",
        "Handles the first run when no file exists."
      ],
      [
        "query.casefold() in title.casefold()",
        "Checks a case-insensitive substring."
      ]
    ],
    "mistakes": [
      "Do not open in w mode when adding records.",
      "Write a newline after every title.",
      "Do not assume the file exists.",
      "The visual simulator uses an in-memory text buffer, not a real disk file."
    ],
    "challenges": [
      "Add two titles, search for part of one.",
      "Download the simulated books.txt and inspect it.",
      "Run the Python program locally twice to verify persistence."
    ],
    "quiz": [
      [
        "Which mode appends?",
        [
          "r",
          "w",
          "a"
        ],
        2,
        "Append mode preserves earlier content."
      ],
      [
        "What does with do?",
        [
          "Automatically closes the file",
          "Deletes file",
          "Sorts text"
        ],
        0,
        "The context manager closes the stream."
      ],
      [
        "What separates book titles?",
        [
          "A newline",
          "A tuple",
          "A dictionary key"
        ],
        0,
        "One title per line."
      ],
      [
        "Which error can occur for absent file in r mode?",
        [
          "FileNotFoundError",
          "ZeroDivisionError",
          "None"
        ],
        0,
        "The file may not exist on the first run."
      ]
    ],
    "viva": [
      [
        "What is a file?",
        "A named storage object containing data."
      ],
      [
        "Difference between w and a?",
        "w truncates; a appends."
      ],
      [
        "What is UTF-8?",
        "A Unicode text encoding."
      ],
      [
        "Why use a text file?",
        "It can retain information beyond one program run."
      ]
    ],
    "code": "PATH = \"books.txt\"\ndef read_books():\n    try:\n        with open(PATH, \"r\", encoding=\"utf-8\") as file:\n            return [line.strip() for line in file if line.strip()]\n    except FileNotFoundError:\n        return []\n\nwhile True:\n    action = input(\"Add/Search/Show/Exit: \").strip().lower()\n    if action == \"exit\":\n        break\n    if action == \"add\":\n        title = input(\"Book title: \").strip()\n        if not title:\n            print(\"Title cannot be empty\")\n            continue\n        with open(PATH, \"a\", encoding=\"utf-8\") as file:\n            file.write(title + \"\\n\")\n        print(\"Saved\")\n    elif action == \"search\":\n        query = input(\"Search title: \").strip().casefold()\n        matches = [title for title in read_books() if query in title.casefold()]\n        print(matches if matches else \"No matching books\")\n    elif action == \"show\":\n        print(read_books())\n    else:\n        print(\"Invalid action\")\n",
    "inputs": "add\nPython Basics\nadd\nData Structures\nsearch\npython\nshow\nexit",
    "output": "Add/Search/Show/Exit: Book title: Saved\nAdd/Search/Show/Exit: Book title: Saved\nAdd/Search/Show/Exit: Search title: ['Python Basics']\nAdd/Search/Show/Exit: ['Python Basics', 'Data Structures']\nAdd/Search/Show/Exit: ",
    "examples": [
      [
        "Empty library",
        "show\nsearch\nPython\nexit",
        "Add/Search/Show/Exit: []\nAdd/Search/Show/Exit: Search title: No matching books\nAdd/Search/Show/Exit: "
      ],
      [
        "Two matching titles",
        "add\nPython 1\nadd\nPython 2\nsearch\npython\nexit",
        "Add/Search/Show/Exit: Book title: Saved\nAdd/Search/Show/Exit: Book title: Saved\nAdd/Search/Show/Exit: Search title: ['Python 1', 'Python 2']\nAdd/Search/Show/Exit: "
      ]
    ]
  },
  {
    "n": 6,
    "title": "Temperature Conversion Tool",
    "hours": 4,
    "concepts": [
      "def",
      "parameters",
      "return",
      "arithmetic"
    ],
    "aim": "Write reusable functions to convert Celsius, Fahrenheit and Kelvin based on user input.",
    "story": "A weather website receives temperatures in different scales. Convert them into a common scale before showing the result in another unit.",
    "learn": [
      [
        "Function",
        "def defines a reusable block. Parameters are input names in parentheses; return sends a result to the caller."
      ],
      [
        "Conversion formulas",
        "F = C × 9/5 + 32; C = (F − 32) × 5/9; K = C + 273.15; C = K − 273.15. Convert through Celsius for all six directions."
      ],
      [
        "Physical boundary",
        "Absolute zero equals 0 K, −273.15 °C and −459.67 °F. Reject temperatures below it. Kelvin does not use the degree symbol."
      ]
    ],
    "steps": [
      "Read value and source/target unit",
      "Convert source to Celsius",
      "Reject invalid units and values below absolute zero",
      "Convert Celsius to requested unit",
      "Return and display result"
    ],
    "explain": [
      [
        "def to_celsius(value, unit):",
        "Creates a function with two parameters."
      ],
      [
        "return (value - 32) * 5 / 9",
        "Returns the Fahrenheit conversion."
      ],
      [
        "celsius = to_celsius(value, source)",
        "Calls the function and stores its result."
      ],
      [
        "from_celsius(celsius, target)",
        "Converts the intermediate value."
      ]
    ],
    "mistakes": [
      "Use parentheses around F - 32.",
      "Do not add 273.15 to Fahrenheit directly.",
      "Do not confuse print with return."
    ],
    "challenges": [
      "Convert 0 C to F and K.",
      "Convert 32 F to C.",
      "Try −1 K and explain why it is rejected."
    ],
    "quiz": [
      [
        "0 °C is how many °F?",
        [
          "0",
          "32",
          "273.15"
        ],
        1,
        "The formula adds 32."
      ],
      [
        "Which keyword returns a value?",
        [
          "print",
          "return",
          "def"
        ],
        1,
        "return sends a value back."
      ],
      [
        "Absolute zero in Kelvin?",
        [
          "0",
          "−273.15",
          "32"
        ],
        0,
        "Kelvin begins at absolute zero."
      ],
      [
        "What is a parameter?",
        [
          "An input name in a function",
          "A loop always",
          "A file"
        ],
        0,
        "Parameters receive arguments."
      ]
    ],
    "viva": [
      [
        "What is a function?",
        "A named reusable block of code."
      ],
      [
        "Difference between parameter and argument?",
        "Parameter is the definition name; argument is the value passed."
      ],
      [
        "What is return?",
        "It sends a result back to the caller."
      ],
      [
        "Why convert through Celsius?",
        "It avoids writing six separate formulas."
      ]
    ],
    "code": "import math\n\ndef to_celsius(value, unit):\n    if unit == \"C\":\n        return value\n    if unit == \"F\":\n        return (value - 32) * 5 / 9\n    if unit == \"K\":\n        return value - 273.15\n    raise ValueError(\"Use C, F or K\")\n\ndef from_celsius(value, unit):\n    if unit == \"C\":\n        return value\n    if unit == \"F\":\n        return value * 9 / 5 + 32\n    if unit == \"K\":\n        return value + 273.15\n    raise ValueError(\"Use C, F or K\")\n\nvalue = float(input(\"Temperature: \"))\nsource = input(\"From (C/F/K): \").strip().upper()\ntarget = input(\"To (C/F/K): \").strip().upper()\ncelsius = to_celsius(value, source)\nif not math.isfinite(celsius) or celsius < -273.15 - 1e-9:\n    raise ValueError(\"Invalid temperature below absolute zero or non-finite\")\ncelsius = max(celsius, -273.15)\nresult = from_celsius(celsius, target)\nprint(f\"Result: {result:.2f} {target}\")\n",
    "inputs": "100\nC\nF",
    "output": "Temperature: From (C/F/K): To (C/F/K): Result: 212.00 F\n",
    "examples": [
      [
        "Freezing point",
        "32\nF\nC",
        "Temperature: From (C/F/K): To (C/F/K): Result: 0.00 C\n"
      ],
      [
        "Kelvin",
        "0\nC\nK",
        "Temperature: From (C/F/K): To (C/F/K): Result: 273.15 K\n"
      ]
    ]
  },
  {
    "n": 7,
    "title": "Dictionary Contact Book",
    "hours": 4,
    "concepts": [
      "dict",
      "keys",
      "values",
      "get()",
      "del"
    ],
    "aim": "Use a dictionary to store, add, search and delete names and phone numbers.",
    "story": "A contact book matches a person’s name to a phone number. A dictionary lets us look up the value directly by its key. We use imaginary numbers only.",
    "learn": [
      [
        "Dictionary",
        "A dictionary stores key-value pairs: {\"Asha\": \"0000000001\"}. Keys must be unique. Values can repeat."
      ],
      [
        "Phone numbers are strings",
        "Phone numbers are identifiers, not quantities to add. A string preserves leading zeros and optional + signs."
      ],
      [
        "Operations",
        "contacts[name] = phone adds or updates; contacts.get(name) looks up a key without raising KeyError; del contacts[name] deletes an existing key."
      ],
      [
        "Exact keys",
        "This exercise uses case-sensitive names after trimming. \"Asha\" and \"asha\" are different keys."
      ]
    ],
    "steps": [
      "Create sample contacts",
      "Choose operation and read name",
      "Add or update a phone string",
      "Search via get or delete existing key",
      "Display all key-value pairs"
    ],
    "explain": [
      [
        "contacts = {...}",
        "Creates a dictionary."
      ],
      [
        "contacts[name] = phone",
        "Adds a key or replaces its value."
      ],
      [
        "contacts.get(name, \"Not found\")",
        "Returns the value or default message."
      ],
      [
        "del contacts[name]",
        "Deletes a key only after checking membership."
      ]
    ],
    "mistakes": [
      "Do not convert phone numbers to integers.",
      "Check membership before deleting.",
      "A repeated name replaces the old number; use a different key for a different person.",
      "Use fictional contacts, never real personal data in the lab."
    ],
    "challenges": [
      "Add a fictional number with leading zeros.",
      "Update a contact and search for it.",
      "Delete an absent contact."
    ],
    "quiz": [
      [
        "A dictionary stores what?",
        [
          "Key-value pairs",
          "Only integers",
          "Only ordered marks"
        ],
        0,
        "Each key maps to a value."
      ],
      [
        "Why phone as text?",
        [
          "Preserve leading zeros",
          "Multiply numbers",
          "Make it a float"
        ],
        0,
        "The number is an identifier."
      ],
      [
        "Which method accepts a default?",
        [
          "get()",
          "append()",
          "sort()"
        ],
        0,
        "get returns the default when a key is absent."
      ],
      [
        "Adding an existing name does what?",
        [
          "Updates its value",
          "Creates duplicate key",
          "Always fails"
        ],
        0,
        "Dictionary keys are unique."
      ]
    ],
    "viva": [
      [
        "What is a key?",
        "A unique identifier in a dictionary."
      ],
      [
        "What is a value?",
        "The object associated with a key."
      ],
      [
        "What is KeyError?",
        "An exception when accessing a missing key directly."
      ],
      [
        "How to check a key?",
        "Use name in contacts."
      ]
    ],
    "code": "contacts = {\"Asha\": \"0000000001\", \"Ravi\": \"0000000002\"}\nwhile True:\n    action = input(\"Add/Search/Delete/Show/Exit: \").strip().lower()\n    if action == \"exit\":\n        break\n    if action == \"show\":\n        for name, phone in contacts.items():\n            print(name, phone)\n        continue\n    if action not in (\"add\", \"search\", \"delete\"):\n        print(\"Invalid action\")\n        continue\n    name = input(\"Name: \").strip()\n    if not name:\n        print(\"Name cannot be empty\")\n        continue\n    if action == \"add\":\n        phone = input(\"Phone: \").strip()\n        if not phone or not phone.removeprefix(\"+\").isascii() or not phone.removeprefix(\"+\").isdigit():\n            print(\"Use digits, with optional leading +\")\n            continue\n        contacts[name] = phone\n        print(\"Saved\")\n    elif action == \"search\":\n        print(contacts.get(name, \"Not found\"))\n    elif name in contacts:\n        del contacts[name]\n        print(\"Deleted\")\n    else:\n        print(\"Not found\")\n",
    "inputs": "add\nNeha\n0000000003\nsearch\nNeha\nshow\ndelete\nNeha\nshow\nexit",
    "output": "Add/Search/Delete/Show/Exit: Name: Phone: Saved\nAdd/Search/Delete/Show/Exit: Name: 0000000003\nAdd/Search/Delete/Show/Exit: Asha 0000000001\nRavi 0000000002\nNeha 0000000003\nAdd/Search/Delete/Show/Exit: Name: Deleted\nAdd/Search/Delete/Show/Exit: Asha 0000000001\nRavi 0000000002\nAdd/Search/Delete/Show/Exit: ",
    "examples": [
      [
        "Update",
        "add\nAsha\n+0000000042\nsearch\nAsha\nexit",
        "Add/Search/Delete/Show/Exit: Name: Phone: Saved\nAdd/Search/Delete/Show/Exit: Name: +0000000042\nAdd/Search/Delete/Show/Exit: "
      ],
      [
        "Missing",
        "delete\nUnknown\nsearch\nUnknown\nexit",
        "Add/Search/Delete/Show/Exit: Name: Not found\nAdd/Search/Delete/Show/Exit: Name: Not found\nAdd/Search/Delete/Show/Exit: "
      ]
    ]
  },
  {
    "n": 8,
    "title": "Password Strength Checker",
    "hours": 4,
    "concepts": [
      "string",
      "for loop",
      "boolean",
      "conditions",
      "string methods"
    ],
    "aim": "Check a sample password using length, uppercase, lowercase, digits and special characters.",
    "story": "A website may check whether a proposed password satisfies a set of classroom rules. This exercise teaches character classification, not a real-world password security rating. Use made-up examples only.",
    "learn": [
      [
        "Strings",
        "A string is a sequence of characters. len(password) counts characters. A for loop visits each character."
      ],
      [
        "Boolean flags",
        "A flag stores True or False. Start each flag False; change it to True when a matching character appears."
      ],
      [
        "Character tests",
        "For this example, use ASCII letters A–Z and a–z, digits 0–9, and printable punctuation from string.punctuation. Whitespace is not a special character."
      ],
      [
        "Classroom scale",
        "We use five checks: length at least 8, uppercase, lowercase, digit and punctuation. 5/5 means all rules met; 3–4 partial; 0–2 few. It does not prove resistance to guessing."
      ]
    ],
    "steps": [
      "Read a fictional sample password",
      "Initialize four character flags",
      "Visit each character and update flags",
      "Check length and count passed rules",
      "Display rule results without printing the password"
    ],
    "explain": [
      [
        "len(password) >= 8",
        "Tests the chosen classroom minimum."
      ],
      [
        "if \"A\" <= ch <= \"Z\":",
        "Checks whether the character is an uppercase ASCII letter."
      ],
      [
        "elif ch in string.punctuation",
        "Checks ASCII punctuation."
      ],
      [
        "sum(checks.values())",
        "Counts True values because True behaves as 1."
      ]
    ],
    "mistakes": [
      "Do not reset flags inside the loop.",
      "A blank space is not punctuation.",
      "Never enter real passwords in a learning website.",
      "Passing these rules alone does not establish password security."
    ],
    "challenges": [
      "Try the fictional examples abc, Demo1234!, ABC123!!.",
      "Test a sample containing only spaces.",
      "Change the minimum length in the Python program."
    ],
    "quiz": [
      [
        "What does len() return?",
        [
          "Character count",
          "Uppercase text",
          "A boolean always"
        ],
        0,
        "len counts characters."
      ],
      [
        "What is a boolean?",
        [
          "True or False",
          "A list",
          "A float"
        ],
        0,
        "Booleans express logical values."
      ],
      [
        "When should flags be initialized?",
        [
          "Before the loop",
          "After every character",
          "Never"
        ],
        0,
        "Flags accumulate evidence across characters."
      ],
      [
        "Does 5/5 guarantee security?",
        [
          "Yes",
          "No",
          "Only for digits"
        ],
        1,
        "Predictable passwords can satisfy all five rules."
      ]
    ],
    "viva": [
      [
        "What is a string?",
        "A sequence of characters."
      ],
      [
        "What is a flag?",
        "A variable representing a condition, usually boolean."
      ],
      [
        "What is punctuation?",
        "Here, ASCII punctuation from string.punctuation."
      ],
      [
        "Why not log real passwords?",
        "Passwords are sensitive and should not be exposed."
      ]
    ],
    "code": "import string\npassword = input(\"Fictional sample password: \")\nupper = lower = digit = special = False\nfor ch in password:\n    if \"A\" <= ch <= \"Z\":\n        upper = True\n    elif \"a\" <= ch <= \"z\":\n        lower = True\n    elif \"0\" <= ch <= \"9\":\n        digit = True\n    elif ch in string.punctuation:\n        special = True\nchecks = {\"Length >= 8\": len(password) >= 8,\n          \"Uppercase\": upper, \"Lowercase\": lower,\n          \"Digit\": digit, \"Punctuation\": special}\nfor rule, passed in checks.items():\n    print(rule, \"PASS\" if passed else \"FAIL\")\nscore = sum(checks.values())\nprint(f\"Rules met: {score}/5\")\nprint(\"All rules met\" if score == 5 else \"Partial\" if score >= 3 else \"Few rules met\")\n",
    "inputs": "Demo1234!",
    "output": "Fictional sample password: Length >= 8 PASS\nUppercase PASS\nLowercase PASS\nDigit PASS\nPunctuation PASS\nRules met: 5/5\nAll rules met\n",
    "examples": [
      [
        "Few rules",
        "abc",
        "Fictional sample password: Length >= 8 FAIL\nUppercase FAIL\nLowercase PASS\nDigit FAIL\nPunctuation FAIL\nRules met: 1/5\nFew rules met\n"
      ],
      [
        "Missing lowercase",
        "ABC123!!",
        "Fictional sample password: Length >= 8 PASS\nUppercase PASS\nLowercase FAIL\nDigit PASS\nPunctuation PASS\nRules met: 4/5\nPartial\n"
      ]
    ]
  }
];
