window.LESSONS = [
  {
    "id": 1,
    "title": "Python as a programming language",
    "aim": "Study situations in which Python is preferable to other programming languages.",
    "intro": "Python is a general-purpose language. Its readable syntax, interactive execution and extensive ecosystem make it useful for prototypes, automation, education and data processing. The best language depends on the requirements: speed, memory, deployment, safety and team skills.",
    "concepts": [
      [
        "Readability",
        "Indentation defines blocks; no braces are needed. A variable is a name bound to an object, and its type follows the object."
      ],
      [
        "Rapid prototyping",
        "Lists, dictionaries and built-in functions reduce boilerplate. A short prototype can validate a problem before a production system is built."
      ],
      [
        "Ecosystem",
        "The standard library handles files, text and mathematics. Third-party packages extend it for data science, web development and automation."
      ],
      [
        "Trade-offs",
        "CPython is often slower than compiled C for CPU-bound loops. JavaScript is native to browsers; C or Rust can suit low-level systems; Java may suit JVM enterprise systems."
      ],
      [
        "Case study: marks analysis",
        "A teacher can calculate an average, count passing marks and find the highest score using a few built-in operations. Python is a good choice when development time matters more than microsecond latency."
      ]
    ],
    "steps": [
      "Read marks as integers.",
      "Use sum and len to calculate the average.",
      "Use a comprehension to select passing marks.",
      "Display results; compare the development trade-offs."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "marks = [int(x) for x in input().split()]\n# Built-in functions work on the collection\naverage = sum(marks) / len(marks)\npassed = [m for m in marks if m >= 40]\nprint('Average:', round(average, 2))\nprint('Highest:', max(marks))\nprint('Passed:', len(passed))\n",
        "stdin": "72 35 81 64 48",
        "output": "Average: 60.0\nHighest: 81\nPassed: 4",
        "file": "practical-01.py"
      },
      {
        "name": "Automation: count words",
        "code": "text = input()\nwords = text.split()\nprint('Words:', len(words))\nprint('Unique:', len(set(words)))\n",
        "stdin": "Python makes Python code readable",
        "output": "Words: 5\nUnique: 4",
        "file": "practical-01-example-2.py"
      },
      {
        "name": "Compare a loop and a built-in",
        "code": "values = [10, 20, 30]\ntotal = 0\nfor value in values:\n    total += value\nprint(total)\nprint(sum(values))\n",
        "stdin": "",
        "output": "60\n60",
        "file": "practical-01-example-3.py"
      }
    ],
    "trace": [
      [
        "Input",
        "72 35 81 64 48"
      ],
      [
        "Sum / count",
        "300 / 5 = 60"
      ],
      [
        "Passing marks",
        "72, 81, 64, 48"
      ],
      [
        "Result",
        "Average 60; highest 81; 4 passed"
      ]
    ],
    "mistakes": [
      [
        "Python is always fastest",
        "Language suitability depends on workload; benchmark representative inputs."
      ],
      [
        "Empty marks",
        "Check that at least one mark is supplied before dividing."
      ]
    ],
    "tasks": [
      "Change the marks and predict the average.",
      "Add a line displaying the lowest mark.",
      "Compare Python and C for a microcontroller with very limited RAM."
    ],
    "quiz": [
      {
        "q": "Which task suits Python especially well?",
        "options": [
          "Rapid automation",
          "Writing CPU microcode",
          "Replacing every language"
        ],
        "correct": 0,
        "why": "Readable syntax and libraries help automate tasks."
      },
      {
        "q": "What defines a Python block?",
        "options": [
          "Braces",
          "Indentation",
          "Semicolons"
        ],
        "correct": 1,
        "why": "Indentation is syntactically significant."
      },
      {
        "q": "Is Python always the fastest choice?",
        "options": [
          "Yes",
          "Only for lists",
          "No"
        ],
        "correct": 2,
        "why": "Execution performance depends on the workload."
      }
    ],
    "viva": [
      [
        "What is dynamic typing?",
        "Types belong to objects; a name can be rebound to objects of different types."
      ],
      [
        "Why is Python good for prototyping?",
        "Concise syntax and libraries allow quick implementation."
      ],
      [
        "When might C be preferable?",
        "Low-level control or strict resource and performance constraints."
      ],
      [
        "What is the standard library?",
        "Modules and built-ins distributed with Python."
      ]
    ],
    "note": ""
  },
  {
    "id": 2,
    "title": "String functions",
    "aim": "Demonstrate common string functions and methods.",
    "intro": "A string is an immutable sequence of Unicode characters. String methods return new strings rather than changing the original. Indexing starts at zero, and negative indices count from the end.",
    "concepts": [
      [
        "Indexing and slicing",
        "s[0] selects the first character; s[-1] selects the last. s[1:4] selects indices 1, 2, 3."
      ],
      [
        "Case and whitespace",
        "upper(), lower(), title() change case in a returned string. strip() removes leading and trailing whitespace, not internal spaces."
      ],
      [
        "Searching and replacing",
        "find() returns the first index or -1; index() raises ValueError if absent. replace(old, new) returns a modified copy."
      ],
      [
        "Splitting and joining",
        "split() breaks a string into a list; separator.join(items) combines strings. count() counts non-overlapping occurrences."
      ],
      [
        "Validation",
        "isalpha(), isdigit(), isalnum() test character properties; empty strings return False for these tests."
      ]
    ],
    "steps": [
      "Read a string.",
      "Apply case, trim and length functions.",
      "Search, replace, split and join.",
      "Observe that the original string remains unchanged."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "s = input()\nprint('Original:', repr(s))\nprint('Length:', len(s))\nprint('Upper:', s.upper())\nprint('Lower:', s.lower())\nprint('Title:', s.title())\nprint('Strip:', repr(s.strip()))\nprint('Slice:', repr(s[1:4]))\nprint('Find Python:', s.find('Python'))\nprint('Count o:', s.count('o'))\nprint('Replace:', s.replace('Python', 'Java'))\nwords = s.split()\nprint('Words:', words)\nprint('Join:', '-'.join(words))\n",
        "stdin": "  Hello Python  ",
        "output": "Original: '  Hello Python  '\nLength: 16\nUpper:   HELLO PYTHON  \nLower:   hello python  \nTitle:   Hello Python  \nStrip: 'Hello Python'\nSlice: ' He'\nFind Python: 8\nCount o: 2\nReplace:   Hello Java  \nWords: ['Hello', 'Python']\nJoin: Hello-Python",
        "file": "practical-02.py"
      },
      {
        "name": "Indexing and validation",
        "code": "s = input()\nprint('Reverse:', s[::-1])\nprint('Alphabetic:', s.isalpha())\nprint('Numeric:', s.isdigit())\nprint('Starts with P:', s.startswith('P'))\n",
        "stdin": "Python",
        "output": "Reverse: nohtyP\nAlphabetic: True\nNumeric: False\nStarts with P: True",
        "file": "practical-02-example-2.py"
      },
      {
        "name": "Case-insensitive search",
        "code": "s = input()\nprint('python' in s.lower())\n",
        "stdin": "I LOVE PYTHON",
        "output": "True",
        "file": "practical-02-example-3.py"
      }
    ],
    "trace": [
      [
        "s",
        "\"  Hello Python  \""
      ],
      [
        "strip()",
        "\"Hello Python\""
      ],
      [
        "find(\"Python\")",
        "8"
      ],
      [
        "split()",
        "[\"Hello\", \"Python\"]"
      ]
    ],
    "mistakes": [
      [
        "s.upper() does not change s",
        "Assign s = s.upper() if the result is needed later."
      ],
      [
        "IndexError on empty string",
        "Check len(s) before accessing s[0]."
      ]
    ],
    "tasks": [
      "Try a string with repeated words.",
      "Display the reversed string using [::-1].",
      "Count vowels without changing the original text."
    ],
    "quiz": [
      {
        "q": "Are strings mutable?",
        "options": [
          "Yes",
          "No",
          "Only after strip"
        ],
        "correct": 1,
        "why": "Strings are immutable."
      },
      {
        "q": "What does find return if absent?",
        "options": [
          "0",
          "-1",
          "None"
        ],
        "correct": 1,
        "why": "find returns -1."
      },
      {
        "q": "Which method joins strings?",
        "options": [
          "split",
          "strip",
          "join"
        ],
        "correct": 2,
        "why": "The separator calls join."
      }
    ],
    "viva": [
      [
        "What is slicing?",
        "Selecting a subsequence with start, stop and optional step."
      ],
      [
        "Difference between find and index?",
        "find returns -1; index raises ValueError."
      ],
      [
        "What does strip remove?",
        "Leading and trailing whitespace by default."
      ],
      [
        "Why does replace return a new string?",
        "Strings cannot be mutated."
      ]
    ],
    "note": ""
  },
  {
    "id": 3,
    "title": "List functions and methods",
    "aim": "Explore Python list operations, built-in functions and methods.",
    "intro": "A list stores an ordered, mutable collection. Elements may have different types; indices start at zero. Mutating methods change the list itself, while functions such as sorted() return a new list.",
    "concepts": [
      [
        "Creation",
        "Use square brackets or list(iterable). len(), min(), max() and sum() inspect numeric lists."
      ],
      [
        "Adding",
        "append(x) inserts one object; extend(iterable) adds each element; insert(i, x) places an item at an index."
      ],
      [
        "Removing",
        "remove(x) removes the first matching value; pop(i) removes and returns an item; clear() empties the list."
      ],
      [
        "Ordering",
        "sort() and reverse() mutate the list. sorted() creates a new sorted list. sort() returns None."
      ],
      [
        "Copying",
        "b = a aliases the same list. a.copy() makes a shallow copy; nested objects remain shared."
      ]
    ],
    "steps": [
      "Create a list from input.",
      "Add elements using append, extend and insert.",
      "Remove elements and inspect the returned value.",
      "Sort, reverse and compare with a copy."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "a = [int(x) for x in input().split()]\nprint('Original:', a)\nprint('Length and sum:', len(a), sum(a))\na.append(50)\nprint('Append:', a)\na.extend([60, 70])\nprint('Extend:', a)\na.insert(0, 5)\nprint('Insert:', a)\na.remove(5)\nlast = a.pop()\nprint('Popped:', last, 'Remaining:', a)\na.sort()\nprint('Sorted:', a)\na.reverse()\nprint('Reversed:', a)\nprint('Count 20:', a.count(20))\ncopy = a.copy()\na.clear()\nprint('Cleared:', a, 'Copy:', copy)\n",
        "stdin": "30 10 20 20",
        "output": "Original: [30, 10, 20, 20]\nLength and sum: 4 80\nAppend: [30, 10, 20, 20, 50]\nExtend: [30, 10, 20, 20, 50, 60, 70]\nInsert: [5, 30, 10, 20, 20, 50, 60, 70]\nPopped: 70 Remaining: [30, 10, 20, 20, 50, 60]\nSorted: [10, 20, 20, 30, 50, 60]\nReversed: [60, 50, 30, 20, 20, 10]\nCount 20: 2\nCleared: [] Copy: [60, 50, 30, 20, 20, 10]",
        "file": "practical-03.py"
      },
      {
        "name": "List indexing and slicing",
        "code": "a = [10, 20, 30, 40]\nprint(a[0], a[-1], a[1:3])\na[1] = 99\nprint(a)\n",
        "stdin": "",
        "output": "10 40 [20, 30]\n[10, 99, 30, 40]",
        "file": "practical-03-example-2.py"
      },
      {
        "name": "Alias versus copy",
        "code": "a = [1, 2]\nb = a\nc = a.copy()\na.append(3)\nprint(b, c)\n",
        "stdin": "",
        "output": "[1, 2, 3] [1, 2]",
        "file": "practical-03-example-3.py"
      }
    ],
    "trace": [
      [
        "Original",
        "[30,10,20,20]"
      ],
      [
        "append(50)",
        "[30,10,20,20,50]"
      ],
      [
        "extend([60,70])",
        "[30,10,20,20,50,60,70]"
      ],
      [
        "pop()",
        "70 removed"
      ],
      [
        "sort()",
        "[10,20,20,30,50,60]"
      ]
    ],
    "mistakes": [
      [
        "a = a.sort()",
        "sort returns None. Use a.sort() or a = sorted(a)."
      ],
      [
        "remove absent value",
        "Check membership first to avoid ValueError."
      ]
    ],
    "tasks": [
      "Add an element at index 2.",
      "Compare append([8,9]) and extend([8,9]).",
      "Demonstrate aliasing versus copy."
    ],
    "quiz": [
      {
        "q": "Which adds each item of an iterable?",
        "options": [
          "append",
          "extend",
          "pop"
        ],
        "correct": 1,
        "why": "extend consumes iterable items."
      },
      {
        "q": "What does sort return?",
        "options": [
          "Sorted list",
          "None",
          "True"
        ],
        "correct": 1,
        "why": "sort mutates in place."
      },
      {
        "q": "Which removes by value?",
        "options": [
          "remove",
          "pop",
          "insert"
        ],
        "correct": 0,
        "why": "remove finds the first matching value."
      }
    ],
    "viva": [
      [
        "Are lists mutable?",
        "Yes; their contents may be modified."
      ],
      [
        "What is negative indexing?",
        "An index relative to the end, starting at -1."
      ],
      [
        "Difference between pop and remove?",
        "pop uses index and returns item; remove uses value."
      ],
      [
        "What is shallow copy?",
        "A new outer container sharing references to nested objects."
      ]
    ],
    "note": ""
  },
  {
    "id": 4,
    "title": "Flatten a nested list",
    "aim": "Convert a nested list into a one-dimensional list.",
    "intro": "Flattening removes list nesting while preserving item order. A nested list contains other lists as elements. A recursive function can process arbitrary nesting depths.",
    "concepts": [
      [
        "Nested list",
        "[1, [2, 3]] contains an integer and another list. The inner list is a separate object."
      ],
      [
        "Type testing",
        "isinstance(item, list) tests whether an item is a list; other values are treated as leaves."
      ],
      [
        "Recursion",
        "A function calls itself on smaller sublists. The base case is a non-list item, which is appended."
      ],
      [
        "append versus extend",
        "append adds a single object; extend adds the elements of the returned flat list."
      ],
      [
        "Order and complexity",
        "Each element is visited in depth-first order. Recursive extension can copy elements multiple times in deep structures."
      ]
    ],
    "steps": [
      "Read a nested list using ast.literal_eval.",
      "Visit items from left to right.",
      "Recursively flatten each inner list.",
      "Append leaf values and return the result."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "from ast import literal_eval\n\ndef flatten(items):\n    result = []\n    for item in items:\n        if isinstance(item, list):\n            result.extend(flatten(item))\n        else:\n            result.append(item)\n    return result\n\nnested = literal_eval(input())\nprint(flatten(nested))\n",
        "stdin": "[1, [2, 3], [4, 5, 6]]",
        "output": "[1, 2, 3, 4, 5, 6]",
        "file": "practical-04.py"
      },
      {
        "name": "One-level flattening",
        "code": "nested = [1, [2, 3], [4, 5, 6]]\nresult = []\nfor item in nested:\n    if isinstance(item, list):\n        result.extend(item)\n    else:\n        result.append(item)\nprint(result)\n",
        "stdin": "",
        "output": "[1, 2, 3, 4, 5, 6]",
        "file": "practical-04-example-2.py"
      }
    ],
    "trace": [
      [
        "1",
        "append 1 → [1]"
      ],
      [
        "[2,3]",
        "flatten → [2,3]; extend → [1,2,3]"
      ],
      [
        "[4,5,6]",
        "extend → [1,2,3,4,5,6]"
      ]
    ],
    "mistakes": [
      [
        "Using append on a flattened sublist",
        "Use extend to avoid retaining a nested list."
      ],
      [
        "Using eval on input",
        "Use ast.literal_eval for Python literal input, not arbitrary code."
      ]
    ],
    "tasks": [
      "Add another level of nesting.",
      "Try empty inner lists.",
      "Include 7 in the input and verify the output."
    ],
    "quiz": [
      {
        "q": "Which method adds inner elements individually?",
        "options": [
          "append",
          "extend",
          "sort"
        ],
        "correct": 1,
        "why": "extend adds each element."
      },
      {
        "q": "What stops recursion?",
        "options": [
          "A non-list leaf or empty list",
          "A negative number",
          "A duplicate"
        ],
        "correct": 0,
        "why": "Leaves are appended; empty lists have no iterations."
      },
      {
        "q": "What is the flat form of [1,[2]]?",
        "options": [
          "[[1,2]]",
          "[1,[2]]",
          "[1,2]"
        ],
        "correct": 2,
        "why": "Nesting is removed."
      }
    ],
    "viva": [
      [
        "What is recursion?",
        "A function calling itself on a smaller subproblem."
      ],
      [
        "Why use isinstance?",
        "To distinguish lists from leaf values."
      ],
      [
        "What does literal_eval do?",
        "Parses Python literal values without executing arbitrary expressions."
      ],
      [
        "What happens to an empty sublist?",
        "It contributes no elements."
      ]
    ],
    "note": "The published example includes 7 in its output but not its input. The corrected example produces [1, 2, 3, 4, 5, 6]; add 7 to the input to obtain the longer result."
  },
  {
    "id": 5,
    "title": "Remove duplicate list values",
    "aim": "Eliminate repeated values from a list while retaining first occurrence order.",
    "intro": "A duplicate is a value equal to an earlier item. The result should include each distinct value once. An ordinary set removes duplicates but does not promise the original order.",
    "concepts": [
      [
        "Membership",
        "x in a checks whether x equals an element in a. not in is its logical negation."
      ],
      [
        "Accumulator list",
        "Start with an empty result list and append only unseen values."
      ],
      [
        "Stable order",
        "Keeping first occurrences preserves the original relative order."
      ],
      [
        "Hash-based alternative",
        "dict.fromkeys(a) keeps insertion order for hashable elements. A set can track seen values in average O(1) membership time."
      ],
      [
        "Cost",
        "Repeated membership in a growing list can take O(n²) time; hash-based methods require hashable values and average O(n) time."
      ]
    ],
    "steps": [
      "Read list values.",
      "Initialize an empty result.",
      "For each value, check whether it already exists.",
      "Append only new values and print the result."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "a = [int(x) for x in input().split()]\nresult = []\nfor value in a:\n    if value not in result:\n        result.append(value)\nprint('Unique:', result)\n",
        "stdin": "1 2 2 3 1 4 4",
        "output": "Unique: [1, 2, 3, 4]",
        "file": "practical-05.py"
      },
      {
        "name": "Using dict.fromkeys",
        "code": "a = [int(x) for x in input().split()]\nprint(list(dict.fromkeys(a)))\n",
        "stdin": "1 2 2 3 1 4 4",
        "output": "[1, 2, 3, 4]",
        "file": "practical-05-example-2.py"
      }
    ],
    "trace": [
      [
        "1",
        "new → [1]"
      ],
      [
        "2",
        "new → [1,2]"
      ],
      [
        "2",
        "duplicate → unchanged"
      ],
      [
        "3,1,4,4",
        "keep 3 and 4 → [1,2,3,4]"
      ]
    ],
    "mistakes": [
      [
        "Using set(a) when order matters",
        "Use a stable algorithm or dict.fromkeys."
      ],
      [
        "Removing items while iterating",
        "Build a new list; mutating the original can skip elements."
      ]
    ],
    "tasks": [
      "Try an empty list.",
      "Use repeated negative numbers.",
      "Compare the output with dict.fromkeys."
    ],
    "quiz": [
      {
        "q": "Which preserves first occurrence order?",
        "options": [
          "list(set(a)) always",
          "Append unseen items",
          "Sort then delete always"
        ],
        "correct": 1,
        "why": "The result grows in encounter order."
      },
      {
        "q": "What is x not in result?",
        "options": [
          "A membership test",
          "A sort",
          "An assignment"
        ],
        "correct": 0,
        "why": "It checks absence."
      },
      {
        "q": "Can a list be a set element?",
        "options": [
          "Yes",
          "No",
          "Only if empty"
        ],
        "correct": 1,
        "why": "Lists are unhashable."
      }
    ],
    "viva": [
      [
        "What is a duplicate?",
        "A value equal to an earlier value."
      ],
      [
        "Why use a result list?",
        "It preserves order and avoids mutating the source."
      ],
      [
        "What is hashable?",
        "An object with a stable hash and compatible equality."
      ],
      [
        "What is the worst case of repeated list membership?",
        "Quadratic time over n unique values."
      ]
    ],
    "note": ""
  },
  {
    "id": 6,
    "title": "Count strings with matching ends",
    "aim": "Count strings of length at least two whose first and last characters are equal.",
    "intro": "This combines a length check, indexing and Boolean logic. A word such as aba qualifies; a single character does not, even though its first and last characters coincide.",
    "concepts": [
      [
        "Length",
        "len(word) counts Unicode code points in a Python string."
      ],
      [
        "Indexing",
        "word[0] is first and word[-1] is last. Empty strings cannot be indexed."
      ],
      [
        "Short circuit",
        "A and B evaluates B only if A is truthy. Put the length test first to avoid IndexError."
      ],
      [
        "Counter",
        "Initialize count = 0 and increment once per qualifying string."
      ],
      [
        "Case sensitivity",
        "Python compares characters exactly; A and a differ unless normalized."
      ]
    ],
    "steps": [
      "Read a list of strings.",
      "For each string, test length >= 2.",
      "Compare the first and last characters.",
      "Increment the counter only when both tests hold."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "from ast import literal_eval\nwords = literal_eval(input())\ncount = 0\nfor word in words:\n    if len(word) >= 2 and word[0] == word[-1]:\n        count += 1\nprint('Count:', count)\n",
        "stdin": "['abc', 'xyz', 'aba', '1221']",
        "output": "Count: 2",
        "file": "practical-06.py"
      },
      {
        "name": "Comprehension solution",
        "code": "from ast import literal_eval\nwords = literal_eval(input())\nmatched = [w for w in words if len(w) >= 2 and w[0] == w[-1]]\nprint(matched)\nprint(len(matched))\n",
        "stdin": "['abc','xyz','aba','1221']",
        "output": "['aba', '1221']\n2",
        "file": "practical-06-example-2.py"
      }
    ],
    "trace": [
      [
        "abc",
        "length 3; a != c → 0"
      ],
      [
        "xyz",
        "x != z → 0"
      ],
      [
        "aba",
        "a == a → 1"
      ],
      [
        "1221",
        "1 == 1 → 2"
      ]
    ],
    "mistakes": [
      [
        "Indexing before checking length",
        "Check len first to handle empty strings."
      ],
      [
        "Using or instead of and",
        "Both conditions are mandatory."
      ]
    ],
    "tasks": [
      "Try empty and single-character strings.",
      "Check case-sensitive input such as Abba.",
      "Print qualifying strings as well as the count."
    ],
    "quiz": [
      {
        "q": "Does \"a\" qualify?",
        "options": [
          "Yes",
          "No",
          "Sometimes"
        ],
        "correct": 1,
        "why": "Length must be at least two."
      },
      {
        "q": "What does and do?",
        "options": [
          "Requires both conditions",
          "Requires either",
          "Assigns values"
        ],
        "correct": 0,
        "why": "Both conditions must be true."
      },
      {
        "q": "Expected sample count?",
        "options": [
          "1",
          "2",
          "4"
        ],
        "correct": 1,
        "why": "aba and 1221 qualify."
      }
    ],
    "viva": [
      [
        "Why use -1?",
        "It selects the last element."
      ],
      [
        "What is short-circuit evaluation?",
        "The second condition is skipped when the first is false for and."
      ],
      [
        "Why initialize count outside the loop?",
        "To accumulate across iterations."
      ],
      [
        "How to ignore case?",
        "Normalize with casefold() or lower() before comparing."
      ]
    ],
    "note": ""
  },
  {
    "id": 7,
    "title": "Check a palindrome list",
    "aim": "Determine whether a list reads identically forward and backward.",
    "intro": "A palindrome list has mirrored elements, such as [1, 2, 1]. A reversed copy can be compared with the original, or pairs can be compared directly.",
    "concepts": [
      [
        "Reverse slicing",
        "a[::-1] produces a reversed copy with step -1."
      ],
      [
        "Equality",
        "List equality compares lengths and corresponding elements."
      ],
      [
        "Two pointers",
        "Start at first and last indices; move inward after a successful comparison."
      ],
      [
        "Stopping condition",
        "When left >= right, all mirrored pairs match. Any mismatch proves the list is not a palindrome."
      ],
      [
        "Edge cases",
        "Empty and single-element lists are palindromes by the usual sequence definition."
      ]
    ],
    "steps": [
      "Read list values.",
      "Initialize left and right indices.",
      "Compare mirrored pairs and stop on mismatch.",
      "Print the final Boolean result."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "a = [int(x) for x in input().split()]\nleft, right = 0, len(a) - 1\npalindrome = True\nwhile left < right:\n    if a[left] != a[right]:\n        palindrome = False\n        break\n    left += 1\n    right -= 1\nprint('Palindrome:', palindrome)\n",
        "stdin": "1 2 3 2 1",
        "output": "Palindrome: True",
        "file": "practical-07.py"
      },
      {
        "name": "Reverse slice",
        "code": "a = [int(x) for x in input().split()]\nprint('Reversed:', a[::-1])\nprint('Palindrome:', a == a[::-1])\n",
        "stdin": "1 2 2 1",
        "output": "Reversed: [1, 2, 2, 1]\nPalindrome: True",
        "file": "practical-07-example-2.py"
      }
    ],
    "trace": [
      [
        "left=0, right=4",
        "1 == 1 → move inward"
      ],
      [
        "left=1, right=3",
        "2 == 2 → move inward"
      ],
      [
        "left=2, right=2",
        "stop → True"
      ]
    ],
    "mistakes": [
      [
        "a.reverse() == a",
        "reverse returns None and mutates a; use a[::-1]."
      ],
      [
        "right = len(a)",
        "Last valid index is len(a)-1."
      ]
    ],
    "tasks": [
      "Try an even-length palindrome.",
      "Try a list with a mismatch near the centre.",
      "Compare two-pointer and slicing approaches."
    ],
    "quiz": [
      {
        "q": "What is [1,2,1]?",
        "options": [
          "Palindrome",
          "Not palindrome",
          "Invalid"
        ],
        "correct": 0,
        "why": "Mirrored values agree."
      },
      {
        "q": "What does [::-1] do?",
        "options": [
          "Sort",
          "Reverse copy",
          "Remove last"
        ],
        "correct": 1,
        "why": "Negative step traverses backwards."
      },
      {
        "q": "When can two pointers stop?",
        "options": [
          "After every item twice",
          "When left >= right",
          "Only at index 0"
        ],
        "correct": 1,
        "why": "All required pairs were compared."
      }
    ],
    "viva": [
      [
        "What is a palindrome?",
        "A sequence equal to its reverse."
      ],
      [
        "Why use two pointers?",
        "To avoid creating a reversed copy."
      ],
      [
        "Is an empty list a palindrome?",
        "Yes, there are no unequal mirrored pairs."
      ],
      [
        "Time complexity?",
        "O(n); the two-pointer method needs O(1) auxiliary space."
      ]
    ],
    "note": ""
  },
  {
    "id": 8,
    "title": "Prime numbers with filter()",
    "aim": "Identify prime numbers in an inclusive integer range using filter().",
    "intro": "A prime is an integer greater than one with exactly two positive divisors: one and itself. filter() keeps elements for which a predicate returns a truthy value.",
    "concepts": [
      [
        "Predicate",
        "A function such as is_prime(n) returns True or False."
      ],
      [
        "Trial division",
        "If n has a non-trivial factor, at least one factor is at most sqrt(n). math.isqrt returns the integer square root."
      ],
      [
        "Remainder",
        "n % d == 0 means d divides n exactly."
      ],
      [
        "filter",
        "filter(predicate, iterable) returns an iterator of accepted values; list() materializes it."
      ],
      [
        "Inclusive range",
        "range(start, end + 1) includes end. If start > end, the range is empty."
      ]
    ],
    "steps": [
      "Read start and end.",
      "Define a prime predicate, rejecting n < 2.",
      "Test divisors up to isqrt(n).",
      "Pass predicate and range to filter; convert to list."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "from math import isqrt\n\ndef is_prime(n):\n    if n < 2:\n        return False\n    for d in range(2, isqrt(n) + 1):\n        if n % d == 0:\n            return False\n    return True\n\nstart, end = map(int, input().split())\nprint('Primes:', list(filter(is_prime, range(start, end + 1))))\n",
        "stdin": "1 20",
        "output": "Primes: [2, 3, 5, 7, 11, 13, 17, 19]",
        "file": "practical-08.py"
      },
      {
        "name": "Trace trial division",
        "code": "from math import isqrt\nn = int(input())\nif n < 2:\n    print('Not prime')\nelse:\n    for d in range(2, isqrt(n) + 1):\n        print(d, n % d)\n        if n % d == 0:\n            print('Not prime')\n            break\n    else:\n        print('Prime')\n",
        "stdin": "49",
        "output": "2 1\n3 1\n4 1\n5 4\n6 1\n7 0\nNot prime",
        "file": "practical-08-example-2.py"
      }
    ],
    "trace": [
      [
        "1",
        "n < 2 → reject"
      ],
      [
        "2",
        "no candidate divisors → accept"
      ],
      [
        "9",
        "9 % 3 = 0 → reject"
      ],
      [
        "11",
        "no divisors 2 or 3 → accept"
      ]
    ],
    "mistakes": [
      [
        "Treating 1 as prime",
        "Reject every integer below 2."
      ],
      [
        "Passing is_prime() to filter",
        "Pass the function object is_prime, not the result of a call."
      ]
    ],
    "tasks": [
      "Try -5 to 5.",
      "Find primes from 50 to 100.",
      "Explain why checking sqrt(n) is sufficient."
    ],
    "quiz": [
      {
        "q": "Is 1 prime?",
        "options": [
          "Yes",
          "No",
          "Depends on range"
        ],
        "correct": 1,
        "why": "A prime must exceed 1."
      },
      {
        "q": "What does filter return?",
        "options": [
          "List always",
          "Iterator",
          "Boolean"
        ],
        "correct": 1,
        "why": "Wrap it in list to display all results."
      },
      {
        "q": "Why add 1 to end?",
        "options": [
          "range excludes stop",
          "To skip first",
          "To include zero"
        ],
        "correct": 0,
        "why": "The stop endpoint is exclusive."
      }
    ],
    "viva": [
      [
        "What is a predicate?",
        "A function used to test a condition."
      ],
      [
        "Why use isqrt?",
        "Exact integer square root avoids floating point issues."
      ],
      [
        "What does % mean?",
        "Remainder after division."
      ],
      [
        "How does filter differ from map?",
        "filter selects items; map transforms them."
      ]
    ],
    "note": ""
  },
  {
    "id": 9,
    "title": "Range summation with reduce()",
    "aim": "Calculate the sum of an inclusive integer range using functools.reduce().",
    "intro": "reduce repeatedly combines an accumulator with the next item, producing one final value. For addition, initialize the accumulator to zero.",
    "concepts": [
      [
        "Import",
        "reduce is in functools, not a Python 3 built-in."
      ],
      [
        "Lambda",
        "lambda a, b: a + b defines a two-argument function returning the sum."
      ],
      [
        "Accumulator",
        "With initial 0, each iteration combines the previous sum and next number."
      ],
      [
        "Empty range",
        "Providing initial 0 makes an empty range return 0 rather than raising TypeError."
      ],
      [
        "Alternatives",
        "sum(range(...)) is idiomatic for sums; reduce is useful for learning general accumulation."
      ]
    ],
    "steps": [
      "Read start and end.",
      "Build an inclusive range.",
      "Combine values using reduce with addition and initial 0.",
      "Print the accumulated result."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "from functools import reduce\nstart, end = map(int, input().split())\nvalues = range(start, end + 1)\ntotal = reduce(lambda a, b: a + b, values, 0)\nprint('Sum:', total)\n",
        "stdin": "1 5",
        "output": "Sum: 15",
        "file": "practical-09.py"
      },
      {
        "name": "Named accumulator for detailed tracing",
        "code": "from functools import reduce\nstart, end = map(int, input().split())\ndef combine(a, b):\n    result = a + b\n    print(a, '+', b, '=', result)\n    return result\nprint('Total:', reduce(combine, range(start, end + 1), 0))\n",
        "stdin": "1 5",
        "output": "0 + 1 = 1\n1 + 2 = 3\n3 + 3 = 6\n6 + 4 = 10\n10 + 5 = 15\nTotal: 15",
        "file": "practical-09-example-2.py"
      }
    ],
    "trace": [
      [
        "Initial",
        "0"
      ],
      [
        "0 + 1",
        "1"
      ],
      [
        "1 + 2",
        "3"
      ],
      [
        "3 + 3",
        "6"
      ],
      [
        "6 + 4",
        "10"
      ],
      [
        "10 + 5",
        "15"
      ]
    ],
    "mistakes": [
      [
        "Missing functools import",
        "Use from functools import reduce."
      ],
      [
        "No initial value on an empty iterable",
        "Supply 0 for addition."
      ]
    ],
    "tasks": [
      "Sum integers from -3 to 3.",
      "Use reduce to calculate a product with initial 1.",
      "Compare with sum(range(...))."
    ],
    "quiz": [
      {
        "q": "Which module contains reduce?",
        "options": [
          "math",
          "functools",
          "sys"
        ],
        "correct": 1,
        "why": "reduce lives in functools."
      },
      {
        "q": "What is the sum from 1 to 5?",
        "options": [
          "10",
          "15",
          "20"
        ],
        "correct": 1,
        "why": "1+2+3+4+5=15."
      },
      {
        "q": "What initial value is appropriate for addition?",
        "options": [
          "0",
          "1",
          "None"
        ],
        "correct": 0,
        "why": "Zero is the additive identity."
      }
    ],
    "viva": [
      [
        "What does reduce return?",
        "One accumulated value."
      ],
      [
        "What is lambda?",
        "An anonymous expression function."
      ],
      [
        "What happens to an empty range with initial 0?",
        "The result is 0."
      ],
      [
        "How is reduce different from map?",
        "reduce combines items into one result; map yields transformed items."
      ]
    ],
    "note": ""
  },
  {
    "id": 10,
    "title": "Armstrong numbers with map()",
    "aim": "Find Armstrong numbers in an inclusive range using map().",
    "intro": "A non-negative integer is an Armstrong number when it equals the sum of its digits, each raised to the number of digits. For example, 153 = 1³ + 5³ + 3³.",
    "concepts": [
      [
        "Digits",
        "str(n) converts a non-negative integer to decimal characters. map(int, str(n)) converts each character to an integer."
      ],
      [
        "Exponent",
        "The exponent is len(str(n)), not always 3. 1634 uses fourth powers."
      ],
      [
        "Mapping",
        "map(function, iterable) returns an iterator of transformed values."
      ],
      [
        "Predicate",
        "A number qualifies when sum of powered digits equals the original."
      ],
      [
        "Range",
        "Skip negative numbers; 0 and all positive one-digit numbers qualify under this definition."
      ]
    ],
    "steps": [
      "Read start and end.",
      "Convert each non-negative number to digits.",
      "Use map to raise each digit to the digit count.",
      "Compare their sum with the number and collect matches."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "def is_armstrong(n):\n    if n < 0:\n        return False\n    digits = str(n)\n    power = len(digits)\n    powered = map(lambda d: int(d) ** power, digits)\n    return sum(powered) == n\n\nstart, end = map(int, input().split())\nresult = [n for n in range(start, end + 1) if is_armstrong(n)]\nprint('Armstrong:', result)\n",
        "stdin": "100 500",
        "output": "Armstrong: [153, 370, 371, 407]",
        "file": "practical-10.py"
      },
      {
        "name": "Inspect each powered digit",
        "code": "n = int(input())\nif n < 0:\n    print('Not Armstrong')\nelse:\n    digits = str(n)\n    powers = list(map(lambda d: int(d) ** len(digits), digits))\n    print(powers)\n    print(sum(powers) == n)\n",
        "stdin": "153",
        "output": "[1, 125, 27]\nTrue",
        "file": "practical-10-example-2.py"
      }
    ],
    "trace": [
      [
        "153",
        "three digits → exponent 3"
      ],
      [
        "1³, 5³, 3³",
        "1, 125, 27"
      ],
      [
        "Sum",
        "153 → qualifies"
      ],
      [
        "154",
        "1+125+64=190 → reject"
      ]
    ],
    "mistakes": [
      [
        "Using cube for every number",
        "Use the actual digit count."
      ],
      [
        "Using ^ for exponentiation",
        "Python uses **; ^ means bitwise XOR."
      ]
    ],
    "tasks": [
      "Test the range 0 to 10.",
      "Find four-digit Armstrong numbers.",
      "Print the power of each digit for 9474."
    ],
    "quiz": [
      {
        "q": "What is 153?",
        "options": [
          "Armstrong",
          "Prime only",
          "Negative"
        ],
        "correct": 0,
        "why": "1³+5³+3³=153."
      },
      {
        "q": "What exponent for 1634?",
        "options": [
          "2",
          "3",
          "4"
        ],
        "correct": 2,
        "why": "There are four digits."
      },
      {
        "q": "Which operator raises to a power?",
        "options": [
          "^",
          "**",
          "//"
        ],
        "correct": 1,
        "why": "** is exponentiation."
      }
    ],
    "viva": [
      [
        "What is an Armstrong number?",
        "A number equal to the sum of its digits raised to digit count."
      ],
      [
        "Why use map?",
        "It applies the power transformation to each digit."
      ],
      [
        "Does map return a list?",
        "No, it returns an iterator."
      ],
      [
        "Is 0 an Armstrong number?",
        "Yes, 0¹ = 0."
      ]
    ],
    "note": ""
  },
  {
    "id": 11,
    "title": "Find multiple tuple items",
    "aim": "Search for multiple items in a tuple and report their matching indices.",
    "intro": "Tuples are ordered immutable sequences. The syllabus wording is open to interpretation; here we cover retrieving several elements, searching multiple targets and reporting all repeated matches.",
    "concepts": [
      [
        "Tuple syntax",
        "(10, 20) creates a tuple; a single item needs a trailing comma: (10,)."
      ],
      [
        "Membership",
        "target in values checks whether a value occurs at least once."
      ],
      [
        "index and count",
        "index(x) returns the first matching index or raises ValueError; count(x) counts matches."
      ],
      [
        "enumerate",
        "enumerate(values) yields index-value pairs, enabling all occurrences to be collected."
      ],
      [
        "Immutability",
        "Tuple slots cannot be reassigned, although a mutable object inside can change."
      ]
    ],
    "steps": [
      "Read tuple values and search targets.",
      "For every target, traverse index-value pairs.",
      "Collect matching indices.",
      "Print each target and positions."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "values = tuple(map(int, input().split()))\ntargets = list(map(int, input().split()))\nfor target in targets:\n    positions = [i for i, value in enumerate(values) if value == target]\n    print(target, ':', positions)\n",
        "stdin": "10 20 10 30 40\n10 40 99",
        "output": "10 : [0, 2]\n40 : [4]\n99 : []",
        "file": "practical-11.py"
      },
      {
        "name": "Retrieving selected positions",
        "code": "values = (10, 20, 30, 40)\nindices = (0, 2, 3)\nprint(tuple(values[i] for i in indices))\n",
        "stdin": "",
        "output": "(10, 30, 40)",
        "file": "practical-11-example-2.py"
      },
      {
        "name": "Membership and count",
        "code": "values = (10, 20, 10, 30)\nprint(10 in values, values.count(10), values.index(10))\n",
        "stdin": "",
        "output": "True 2 0",
        "file": "practical-11-example-3.py"
      }
    ],
    "trace": [
      [
        "10",
        "indices 0 and 2"
      ],
      [
        "40",
        "index 4"
      ],
      [
        "99",
        "no matches → []"
      ]
    ],
    "mistakes": [
      [
        "Using index() for all matches",
        "index only finds the first occurrence; enumerate finds all."
      ],
      [
        "Trying to modify a tuple slot",
        "Create a new tuple or use a list."
      ]
    ],
    "tasks": [
      "Try a target repeated three times.",
      "Search an empty tuple.",
      "Retrieve items at indices 0 and 2 using a comprehension."
    ],
    "quiz": [
      {
        "q": "Can a tuple slot be reassigned?",
        "options": [
          "Yes",
          "No",
          "Only integers"
        ],
        "correct": 1,
        "why": "Tuples are immutable."
      },
      {
        "q": "What does index return?",
        "options": [
          "All indices",
          "First matching index",
          "Count"
        ],
        "correct": 1,
        "why": "It returns the first match."
      },
      {
        "q": "What does enumerate yield?",
        "options": [
          "Index-value pairs",
          "Only values",
          "Sorted values"
        ],
        "correct": 0,
        "why": "Each item is paired with its index."
      }
    ],
    "viva": [
      [
        "Why use a tuple?",
        "It represents a fixed ordered collection."
      ],
      [
        "What is a singleton tuple?",
        "A one-element tuple written (x,)."
      ],
      [
        "How to get all indices?",
        "Enumerate and select matching values."
      ],
      [
        "What if index cannot find a value?",
        "It raises ValueError."
      ]
    ],
    "note": ""
  },
  {
    "id": 12,
    "title": "Dictionary of numbers and squares",
    "aim": "Create a dictionary with integer keys 1 through 15 inclusive and their squares as values.",
    "intro": "A dictionary maps unique hashable keys to values. A comprehension can create all key-value pairs from a range without repeatedly writing assignments.",
    "concepts": [
      [
        "Key-value pair",
        "{1: 1, 2: 4} maps key 2 to value 4. A key can occur only once."
      ],
      [
        "Assignment",
        "d[k] = v inserts or replaces the value associated with k."
      ],
      [
        "Comprehension",
        "{n: n**2 for n in range(1,16)} constructs a mapping in one expression."
      ],
      [
        "Iteration",
        "items() yields key-value pairs; keys() yields keys; values() yields values."
      ],
      [
        "Order",
        "Modern Python dictionaries preserve insertion order, not automatic numeric sorting."
      ]
    ],
    "steps": [
      "Read the upper bound (15 by default).",
      "Initialize an empty dictionary.",
      "Loop from 1 through the bound, assigning each square.",
      "Print the completed dictionary."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "end = int(input())\nsquares = {}\nfor n in range(1, end + 1):\n    squares[n] = n ** 2\nprint(squares)\n",
        "stdin": "15",
        "output": "{1: 1, 2: 4, 3: 9, 4: 16, 5: 25, 6: 36, 7: 49, 8: 64, 9: 81, 10: 100, 11: 121, 12: 144, 13: 169, 14: 196, 15: 225}",
        "file": "practical-12.py"
      },
      {
        "name": "Dictionary comprehension",
        "code": "squares = {n: n ** 2 for n in range(1, 16)}\nprint(squares)\nprint(squares[12])\n",
        "stdin": "",
        "output": "{1: 1, 2: 4, 3: 9, 4: 16, 5: 25, 6: 36, 7: 49, 8: 64, 9: 81, 10: 100, 11: 121, 12: 144, 13: 169, 14: 196, 15: 225}\n144",
        "file": "practical-12-example-2.py"
      }
    ],
    "trace": [
      [
        "n=1",
        "{1: 1}"
      ],
      [
        "n=2",
        "{1: 1, 2: 4}"
      ],
      [
        "n=3",
        "add 3: 9"
      ],
      [
        "n=15",
        "add 15: 225; 15 pairs"
      ]
    ],
    "mistakes": [
      [
        "Using range(1,15)",
        "Use range(1,16) to include 15."
      ],
      [
        "Using n*n with strings",
        "Convert numeric input to int first."
      ]
    ],
    "tasks": [
      "Generate cubes instead of squares.",
      "Display only even keys.",
      "Retrieve the square associated with key 12."
    ],
    "quiz": [
      {
        "q": "What is value at key 15?",
        "options": [
          "15",
          "225",
          "30"
        ],
        "correct": 1,
        "why": "15² = 225."
      },
      {
        "q": "How many pairs for 1 through 15?",
        "options": [
          "14",
          "15",
          "16"
        ],
        "correct": 1,
        "why": "Both endpoints are included."
      },
      {
        "q": "Which syntax creates a dictionary comprehension?",
        "options": [
          "[n:n*n for n in a]",
          "{n:n*n for n in a}",
          "(n:n*n for n in a)"
        ],
        "correct": 1,
        "why": "Curly braces with key:value form a dict."
      }
    ],
    "viva": [
      [
        "What is a dictionary?",
        "A mapping of unique keys to values."
      ],
      [
        "Can a key repeat?",
        "No; reassignment replaces the earlier value."
      ],
      [
        "What is items()?",
        "A view of key-value pairs."
      ],
      [
        "What is a comprehension?",
        "Compact syntax for constructing a collection from an iterable."
      ]
    ],
    "note": ""
  },
  {
    "id": 13,
    "title": "Remove a dictionary key",
    "aim": "Remove a specified key from a dictionary safely.",
    "intro": "Dictionary deletion is based on keys, not positions. pop() removes a key and returns its value; a default prevents a missing key from raising KeyError.",
    "concepts": [
      [
        "del",
        "del d[key] deletes a mapping; it raises KeyError if absent."
      ],
      [
        "pop",
        "d.pop(key, default) removes and returns the value if present; otherwise returns the default."
      ],
      [
        "Membership",
        "key in d checks keys, not values."
      ],
      [
        "Missing keys",
        "Use a membership test when the stored value could itself be None."
      ],
      [
        "Other methods",
        "popitem() removes the most recently inserted pair; clear() removes all mappings."
      ]
    ],
    "steps": [
      "Read a dictionary and target key.",
      "Check whether the key exists.",
      "Pop the key if found; otherwise leave the dictionary unchanged.",
      "Display the updated dictionary."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "from ast import literal_eval\ndata = literal_eval(input())\nkey = input()\nif key in data:\n    removed = data.pop(key)\n    print('Removed:', removed)\nelse:\n    print('Key not found')\nprint('Updated:', data)\n",
        "stdin": "{'name': 'Asha', 'age': 20, 'city': 'Kadi'}\nage",
        "output": "Removed: 20\nUpdated: {'name': 'Asha', 'city': 'Kadi'}",
        "file": "practical-13.py"
      },
      {
        "name": "Using del and pop defaults",
        "code": "d = {'a': 1, 'b': 2}\nif 'a' in d:\n    del d['a']\nprint(d.pop('missing', 'Not found'))\nprint(d)\n",
        "stdin": "",
        "output": "Not found\n{'b': 2}",
        "file": "practical-13-example-2.py"
      }
    ],
    "trace": [
      [
        "Initial",
        "name, age, city"
      ],
      [
        "Lookup age",
        "present → True"
      ],
      [
        "pop",
        "returns 20"
      ],
      [
        "Final",
        "name and city remain"
      ]
    ],
    "mistakes": [
      [
        "Deleting missing key with del",
        "Check membership or use pop with a default."
      ],
      [
        "Confusing key type",
        "Input returns a string; numeric keys require numeric conversion."
      ]
    ],
    "tasks": [
      "Remove a missing key.",
      "Use del after checking membership.",
      "Try a key whose value is None."
    ],
    "quiz": [
      {
        "q": "What does pop return when key exists?",
        "options": [
          "Key",
          "Value",
          "Whole dict"
        ],
        "correct": 1,
        "why": "pop returns the removed value."
      },
      {
        "q": "What does key in d check?",
        "options": [
          "Keys",
          "Values",
          "Both"
        ],
        "correct": 0,
        "why": "Dictionary membership tests keys."
      },
      {
        "q": "Which error for del d[missing]?",
        "options": [
          "NameError",
          "KeyError",
          "SyntaxError"
        ],
        "correct": 1,
        "why": "The requested key does not exist."
      }
    ],
    "viva": [
      [
        "How is del different from pop?",
        "del has no returned value; pop returns the removed value."
      ],
      [
        "What is KeyError?",
        "An exception for a missing mapping key."
      ],
      [
        "What does clear do?",
        "Removes all items."
      ],
      [
        "How to safely delete?",
        "Check membership or use pop with a default."
      ]
    ],
    "note": ""
  },
  {
    "id": 14,
    "title": "Check whether all dictionaries are empty",
    "aim": "Determine whether every dictionary in a list is empty.",
    "intro": "An empty dictionary has zero key-value pairs. In Boolean context it is false. all() returns True when every supplied condition is true, including an empty iterable.",
    "concepts": [
      [
        "Truthiness",
        "bool({}) is False; bool({\"a\":0}) is True because the mapping contains a key."
      ],
      [
        "not",
        "not d is True only if d is empty, assuming d is a dictionary."
      ],
      [
        "all",
        "all(not d for d in dictionaries) evaluates lazily and stops when a non-empty dictionary is found."
      ],
      [
        "any",
        "not any(dictionaries) is equivalent for a list of dictionaries."
      ],
      [
        "Empty input",
        "all([]) is True by vacuous truth; no element violates the condition."
      ]
    ],
    "steps": [
      "Read the list of dictionaries.",
      "Test each dictionary for emptiness.",
      "Combine tests with all().",
      "Display the Boolean result."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "from ast import literal_eval\nitems = literal_eval(input())\nchecks = [not d for d in items]\nprint('Empty checks:', checks)\nprint('All empty:', all(checks))\n",
        "stdin": "[{}, {}, {\"a\": 0}]",
        "output": "Empty checks: [True, True, False]\nAll empty: False",
        "file": "practical-14.py"
      },
      {
        "name": "Short-circuit alternative",
        "code": "from ast import literal_eval\nitems = literal_eval(input())\nprint(not any(items))\n",
        "stdin": "[{}, {}]",
        "output": "True",
        "file": "practical-14-example-2.py"
      }
    ],
    "trace": [
      [
        "{}",
        "not {} → True"
      ],
      [
        "{}",
        "True"
      ],
      [
        "{\"a\":0}",
        "False (one key)"
      ],
      [
        "all",
        "True,True,False → False"
      ]
    ],
    "mistakes": [
      [
        "Checking values instead of keys",
        "A dictionary with a zero value is still non-empty."
      ],
      [
        "Using any(not d ...)",
        "That checks whether at least one dictionary is empty, not all."
      ]
    ],
    "tasks": [
      "Test [ {}, {} ].",
      "Test an empty outer list.",
      "Rewrite using not any(items)."
    ],
    "quiz": [
      {
        "q": "Is {\"a\":0} empty?",
        "options": [
          "Yes",
          "No",
          "Depends on value"
        ],
        "correct": 1,
        "why": "It contains a mapping."
      },
      {
        "q": "What is all([])?",
        "options": [
          "False",
          "True",
          "Error"
        ],
        "correct": 1,
        "why": "No condition is false."
      },
      {
        "q": "Which expression checks all empty?",
        "options": [
          "any(items)",
          "all(items)",
          "all(not d for d in items)"
        ],
        "correct": 2,
        "why": "Every dictionary must be falsey."
      }
    ],
    "viva": [
      [
        "What is truthiness?",
        "The Boolean interpretation of an object."
      ],
      [
        "What is vacuous truth?",
        "A universal condition over an empty collection is true."
      ],
      [
        "What does any return?",
        "True if at least one item is truthy."
      ],
      [
        "Why use not d?",
        "It checks whether a dictionary has no entries."
      ]
    ],
    "note": ""
  },
  {
    "id": 15,
    "title": "Text file reading methods",
    "aim": "Read a text file using read(), readline() and readlines().",
    "intro": "A file object represents a stream with a current position. Each read advances the position. Reopen the file or call seek(0) before comparing methods on the same content.",
    "concepts": [
      [
        "Opening files",
        "open(path, \"r\", encoding=\"utf-8\") opens a text file for reading. Missing files raise FileNotFoundError."
      ],
      [
        "Context manager",
        "with open(...) as f closes the file when the block ends, even after exceptions."
      ],
      [
        "read",
        "read() returns the remaining text as one string; read(n) reads at most n characters."
      ],
      [
        "readline and readlines",
        "readline() reads one line including its newline if present; readlines() returns remaining lines as a list."
      ],
      [
        "Position",
        "seek(0) rewinds to the start. At end of file read() and readline() return empty strings; readlines() returns []."
      ]
    ],
    "steps": [
      "Create a sample file so the example is reproducible.",
      "Open the file using a context manager.",
      "Read entire text, rewind, then read one line.",
      "Rewind again and read all lines into a list."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "from pathlib import Path\ntext = input().replace('\\\\n', '\\n')\nPath('sample.txt').write_text(text, encoding='utf-8')\nwith open('sample.txt', 'r', encoding='utf-8') as f:\n    print('read():', repr(f.read()))\n    f.seek(0)\n    print('readline():', repr(f.readline()))\n    print('Next line:', repr(f.readline()))\n    f.seek(0)\n    print('readlines():', f.readlines())\n",
        "stdin": "Hello Python!\\nThis is a file.\\nHappy learning!",
        "output": "read(): 'Hello Python!\\nThis is a file.\\nHappy learning!'\nreadline(): 'Hello Python!\\n'\nNext line: 'This is a file.\\n'\nreadlines(): ['Hello Python!\\n', 'This is a file.\\n', 'Happy learning!']",
        "file": "practical-15.py"
      },
      {
        "name": "Read five characters at a time",
        "code": "from pathlib import Path\nPath('sample.txt').write_text('Hello world!', encoding='utf-8')\nwith open('sample.txt', encoding='utf-8') as f:\n    print(repr(f.read(5)))\n    print(repr(f.read(5)))\n    print(repr(f.read()))\n",
        "stdin": "",
        "output": "'Hello'\n' worl'\n'd!'",
        "file": "practical-15-example-2.py"
      }
    ],
    "trace": [
      [
        "read()",
        "all 3 lines; cursor reaches EOF"
      ],
      [
        "seek(0)",
        "rewind"
      ],
      [
        "readline()",
        "first line"
      ],
      [
        "readline()",
        "second line"
      ],
      [
        "seek(0); readlines()",
        "list of all 3 lines"
      ]
    ],
    "mistakes": [
      [
        "Calling readlines after read without rewind",
        "The cursor is at EOF; rewind or reopen."
      ],
      [
        "Forgetting newline characters",
        "repr makes newline escapes visible."
      ]
    ],
    "tasks": [
      "Change the file text using literal \\n for new lines.",
      "Read only five characters with read(5).",
      "Read repeatedly until readline returns an empty string."
    ],
    "quiz": [
      {
        "q": "What does readlines return?",
        "options": [
          "String",
          "List of strings",
          "Integer"
        ],
        "correct": 1,
        "why": "Each remaining line is a list element."
      },
      {
        "q": "What does seek(0) do?",
        "options": [
          "Closes file",
          "Rewinds",
          "Deletes contents"
        ],
        "correct": 1,
        "why": "It moves to the beginning."
      },
      {
        "q": "What does readline return at EOF?",
        "options": [
          "None",
          "0",
          "Empty string"
        ],
        "correct": 2,
        "why": "An empty string marks EOF."
      }
    ],
    "viva": [
      [
        "Why use with?",
        "It ensures the file is closed automatically."
      ],
      [
        "What is EOF?",
        "End of file: no further data remains."
      ],
      [
        "Difference between read and readline?",
        "read reads remaining text; readline reads one line."
      ],
      [
        "Why specify encoding?",
        "To decode bytes consistently into text."
      ]
    ],
    "note": "The browser uses a virtual filesystem. Files created here do not automatically appear on your computer. The downloaded program creates sample.txt in the current directory."
  },
  {
    "id": 16,
    "title": "Instance, class and static methods",
    "aim": "Demonstrate instance methods, class methods and static methods.",
    "intro": "A class is a blueprint for objects. Methods are functions defined in a class. Python distinguishes instance-bound methods, class-bound methods and methods that receive no implicit object.",
    "concepts": [
      [
        "Instance method",
        "The first parameter is conventionally self, referring to the object. It can read or modify instance attributes."
      ],
      [
        "Class method",
        "@classmethod binds the class as cls, useful for class state or alternative constructors."
      ],
      [
        "Static method",
        "@staticmethod supplies neither self nor cls automatically. It groups a related utility with the class."
      ],
      [
        "Constructor",
        "__init__ initializes the newly created object; it receives self and supplied arguments."
      ],
      [
        "Calling methods",
        "obj.method() binds the instance automatically; Class.method() works for class and static methods."
      ]
    ],
    "steps": [
      "Define a Student class with a shared pass mark.",
      "Create an instance with its own marks.",
      "Use an instance method to check passing.",
      "Update the shared pass mark through a class method and call a static utility."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "class Student:\n    pass_mark = 40\n\n    def __init__(self, marks):\n        self.marks = marks\n\n    def passed(self):\n        return self.marks >= self.pass_mark\n\n    @classmethod\n    def set_pass_mark(cls, value):\n        cls.pass_mark = value\n\n    @staticmethod\n    def valid_marks(value):\n        return 0 <= value <= 100\n\nmarks, threshold = map(int, input().split())\ns = Student(marks)\nprint('Valid:', Student.valid_marks(marks))\nprint('Passed before:', s.passed())\nStudent.set_pass_mark(threshold)\nprint('Passed after:', s.passed())\n",
        "stdin": "45 50",
        "output": "Valid: True\nPassed before: True\nPassed after: False",
        "file": "practical-16.py"
      },
      {
        "name": "Alternative constructor",
        "code": "class Student:\n    def __init__(self, name):\n        self.name = name\n    @classmethod\n    def from_text(cls, text):\n        return cls(text.strip().title())\ns = Student.from_text('  asha  ')\nprint(s.name)\n",
        "stdin": "",
        "output": "Asha",
        "file": "practical-16-example-2.py"
      }
    ],
    "trace": [
      [
        "Student(45)",
        "self.marks = 45"
      ],
      [
        "passed()",
        "45 >= 40 → True"
      ],
      [
        "set_pass_mark(50)",
        "class threshold becomes 50"
      ],
      [
        "passed()",
        "45 >= 50 → False"
      ]
    ],
    "mistakes": [
      [
        "Missing self in instance method",
        "Declare self as the first parameter."
      ],
      [
        "Using self in a static method",
        "No self is implicitly supplied to static methods."
      ]
    ],
    "tasks": [
      "Create two students and change the shared threshold.",
      "Try invalid marks such as 120.",
      "Add a classmethod alternative constructor."
    ],
    "quiz": [
      {
        "q": "Which decorator receives cls?",
        "options": [
          "@staticmethod",
          "@classmethod",
          "@property"
        ],
        "correct": 1,
        "why": "classmethod binds the class."
      },
      {
        "q": "Which receives self automatically?",
        "options": [
          "Instance method",
          "Static method",
          "Neither"
        ],
        "correct": 0,
        "why": "Instance method binds the object."
      },
      {
        "q": "Which receives neither automatically?",
        "options": [
          "Instance",
          "Class",
          "Static"
        ],
        "correct": 2,
        "why": "Static methods are unbound utilities."
      }
    ],
    "viva": [
      [
        "What is self?",
        "The conventional name for the instance parameter."
      ],
      [
        "What is cls?",
        "The conventional name for the class parameter."
      ],
      [
        "When to use staticmethod?",
        "For a utility logically related to a class but independent of its state."
      ],
      [
        "What is __init__?",
        "An initializer called after object creation."
      ]
    ],
    "note": ""
  },
  {
    "id": 17,
    "title": "Class, instance and local variables",
    "aim": "Illustrate the differences between class, instance and local variables.",
    "intro": "Variable location determines its scope and lifetime. Class attributes are shared via the class, instance attributes belong to objects, and local names belong to a function call.",
    "concepts": [
      [
        "Class attribute",
        "Defined in the class body; instances can look it up unless they shadow it."
      ],
      [
        "Instance attribute",
        "self.name = value stores a value on the current instance."
      ],
      [
        "Local variable",
        "A name assigned inside a function usually lives only in that call."
      ],
      [
        "Shadowing",
        "obj.school = value creates an instance attribute shadowing the class attribute; it does not necessarily modify the class."
      ],
      [
        "Mutable shared state",
        "A mutable class list is shared by all instances unless replaced; initialize independent lists in __init__."
      ]
    ],
    "steps": [
      "Define a class attribute.",
      "Create two objects with different instance attributes.",
      "Compute a local variable in a method.",
      "Change the class attribute and compare both objects."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "class Student:\n    school = 'KSV'\n\n    def __init__(self, name, marks):\n        self.name = name\n        self.marks = marks\n\n    def show(self):\n        bonus = 5\n        print(self.name, self.school, self.marks + bonus)\n\nm1, m2 = map(int, input().split())\na = Student('Asha', m1)\nb = Student('Ravi', m2)\na.show()\nb.show()\nStudent.school = 'VSITR'\na.show()\nb.show()\n",
        "stdin": "70 80",
        "output": "Asha KSV 75\nRavi KSV 85\nAsha VSITR 75\nRavi VSITR 85",
        "file": "practical-17.py"
      },
      {
        "name": "Attribute shadowing",
        "code": "class Student:\n    school = 'KSV'\na = Student()\nb = Student()\na.school = 'VSITR'\nprint(a.school, b.school, Student.school)\n",
        "stdin": "",
        "output": "VSITR KSV KSV",
        "file": "practical-17-example-2.py"
      }
    ],
    "trace": [
      [
        "Class",
        "school = KSV"
      ],
      [
        "a, b",
        "Asha 70; Ravi 80"
      ],
      [
        "show",
        "local bonus = 5 → 75,85"
      ],
      [
        "Class update",
        "both see VSITR"
      ]
    ],
    "mistakes": [
      [
        "Accessing bonus outside show",
        "It is local; return it or store on self if needed."
      ],
      [
        "Changing a.school expecting all instances to change",
        "Modify Student.school for shared lookup."
      ]
    ],
    "tasks": [
      "Shadow the school on only one object.",
      "Add a class counter incremented for each new student.",
      "Compare independent instance lists with a shared class list."
    ],
    "quiz": [
      {
        "q": "Where is self.name stored?",
        "options": [
          "Instance",
          "Local only",
          "Class only"
        ],
        "correct": 0,
        "why": "self refers to an object."
      },
      {
        "q": "Where is bonus accessible directly?",
        "options": [
          "Everywhere",
          "Inside show",
          "Only class body"
        ],
        "correct": 1,
        "why": "It is a local name."
      },
      {
        "q": "Which updates a shared class attribute?",
        "options": [
          "Student.school = value",
          "bonus = value",
          "a.school = value always"
        ],
        "correct": 0,
        "why": "Assign directly on the class."
      }
    ],
    "viva": [
      [
        "What is scope?",
        "The region where a name is accessible."
      ],
      [
        "What is shadowing?",
        "A nearer attribute or name hides another with the same name."
      ],
      [
        "What is instance state?",
        "Attributes associated with a particular object."
      ],
      [
        "Why avoid mutable class defaults?",
        "They may be shared unintentionally."
      ]
    ],
    "note": ""
  },
  {
    "id": 18,
    "title": "Operator overloading",
    "aim": "Overload three operators for custom objects.",
    "intro": "Operator overloading defines the meaning of built-in operators for user-defined classes. Python dispatches operators to special methods such as __add__, __sub__ and __mul__.",
    "concepts": [
      [
        "Special methods",
        "Double-underscore methods are invoked by language operations; a + b calls a suitable __add__ implementation."
      ],
      [
        "Vector representation",
        "A two-dimensional vector has x and y components. Addition and subtraction operate componentwise."
      ],
      [
        "Scalar multiplication",
        "Multiplying a vector by a number scales both coordinates. __mul__ handles vector * scalar."
      ],
      [
        "NotImplemented",
        "Return NotImplemented for unsupported operand types so Python can try reflected methods or raise TypeError."
      ],
      [
        "Representation",
        "__repr__ returns a readable string for printing and inspection."
      ]
    ],
    "steps": [
      "Define Vector with x and y components.",
      "Implement addition, subtraction and scalar multiplication.",
      "Create two vectors from input.",
      "Execute the three overloaded operators."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "class Vector:\n    def __init__(self, x, y):\n        self.x, self.y = x, y\n\n    def __add__(self, other):\n        if not isinstance(other, Vector):\n            return NotImplemented\n        return Vector(self.x + other.x, self.y + other.y)\n\n    def __sub__(self, other):\n        if not isinstance(other, Vector):\n            return NotImplemented\n        return Vector(self.x - other.x, self.y - other.y)\n\n    def __mul__(self, scalar):\n        if not isinstance(scalar, (int, float)):\n            return NotImplemented\n        return Vector(self.x * scalar, self.y * scalar)\n\n    def __repr__(self):\n        return f'Vector({self.x}, {self.y})'\n\nx, y, u, v, k = map(int, input().split())\na, b = Vector(x, y), Vector(u, v)\nprint('Add:', a + b)\nprint('Subtract:', a - b)\nprint('Multiply:', a * k)\n",
        "stdin": "3 4 1 2 2",
        "output": "Add: Vector(4, 6)\nSubtract: Vector(2, 2)\nMultiply: Vector(6, 8)",
        "file": "practical-18.py"
      },
      {
        "name": "Overload equality",
        "code": "class Point:\n    def __init__(self, x):\n        self.x = x\n    def __eq__(self, other):\n        if not isinstance(other, Point):\n            return NotImplemented\n        return self.x == other.x\nprint(Point(3) == Point(3))\nprint(Point(3) == Point(4))\n",
        "stdin": "",
        "output": "True\nFalse",
        "file": "practical-18-example-2.py"
      }
    ],
    "trace": [
      [
        "a+b",
        "(3+1,4+2) = (4,6)"
      ],
      [
        "a-b",
        "(3-1,4-2) = (2,2)"
      ],
      [
        "a*2",
        "(3×2,4×2) = (6,8)"
      ]
    ],
    "mistakes": [
      [
        "Returning a tuple instead of Vector",
        "Return a Vector to support further vector operations."
      ],
      [
        "Expecting scalar * vector to work automatically",
        "Implement __rmul__ as well for reflected multiplication."
      ]
    ],
    "tasks": [
      "Try negative coordinates.",
      "Implement __rmul__ to allow 2 * a.",
      "Add an equality operator __eq__."
    ],
    "quiz": [
      {
        "q": "Which method implements +?",
        "options": [
          "__plus__",
          "__add__",
          "add"
        ],
        "correct": 1,
        "why": "Python uses __add__."
      },
      {
        "q": "What is (3,4)+(1,2) componentwise?",
        "options": [
          "(4,6)",
          "(3,8)",
          "(2,2)"
        ],
        "correct": 0,
        "why": "Add corresponding coordinates."
      },
      {
        "q": "What to return for an unsupported operand?",
        "options": [
          "0",
          "NotImplemented",
          "False always"
        ],
        "correct": 1,
        "why": "NotImplemented allows fallback dispatch."
      }
    ],
    "viva": [
      [
        "What is operator overloading?",
        "Customizing operators for user-defined types."
      ],
      [
        "What is a dunder method?",
        "A special method named with double underscores."
      ],
      [
        "Why use __repr__?",
        "To produce a readable representation."
      ],
      [
        "What is reflected multiplication?",
        "Handling the operation when the custom object is the right operand."
      ]
    ],
    "note": ""
  },
  {
    "id": 19,
    "title": "Handle multiple exceptions",
    "aim": "Handle I/O errors, NameError and ValueError with multiple exception handlers.",
    "intro": "Exceptions interrupt normal execution when an operation cannot complete. try encloses risky statements; except handles matching errors. Only the first matching handler executes for a raised exception.",
    "concepts": [
      [
        "ValueError",
        "A valid operation receives an inappropriate value, such as int(\"abc\")."
      ],
      [
        "NameError",
        "A name has not been defined in the accessible scopes."
      ],
      [
        "OSError / IOError",
        "In Python 3 IOError is an alias of OSError. FileNotFoundError is a subclass of OSError."
      ],
      [
        "else and finally",
        "else runs when try succeeds without an exception. finally runs when leaving the try statement, including after a handled error."
      ],
      [
        "Handler ordering",
        "Specific exception classes should precede general ones; avoid bare except for routine errors."
      ]
    ],
    "steps": [
      "Read a scenario choice.",
      "Perform an operation within try.",
      "Catch the three error categories separately.",
      "Use else for success and finally for cleanup reporting."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "choice = input().strip()\ntry:\n    if choice == 'value':\n        number = int('abc')\n    elif choice == 'name':\n        print(undefined_variable)\n    elif choice == 'io':\n        with open('/__python_lab_missing__/sample.txt', encoding='utf-8') as f:\n            print(f.read())\n    else:\n        number = int('42')\n        print(number)\nexcept ValueError:\n    print('Handled ValueError')\nexcept NameError:\n    print('Handled NameError')\nexcept OSError:\n    print('Handled IOError / OSError')\nelse:\n    print('No exception')\nfinally:\n    print('Finished')\n",
        "stdin": "value",
        "output": "Handled ValueError\nFinished",
        "file": "practical-19.py"
      },
      {
        "name": "Catch a tuple of exceptions",
        "code": "try:\n    print(int(input()))\nexcept (ValueError, TypeError) as error:\n    print(type(error).__name__)\n",
        "stdin": "oops",
        "output": "ValueError",
        "file": "practical-19-example-2.py"
      }
    ],
    "trace": [
      [
        "choice=value",
        "enter try"
      ],
      [
        "int(\"abc\")",
        "raises ValueError"
      ],
      [
        "except ValueError",
        "prints handled message"
      ],
      [
        "finally",
        "prints Finished"
      ]
    ],
    "mistakes": [
      [
        "Using except Exception first",
        "It would catch most of these before specific handlers."
      ],
      [
        "Assuming all except blocks run",
        "Only the first matching handler executes."
      ]
    ],
    "tasks": [
      "Use input name, io and ok in separate runs.",
      "Catch two exception classes with one except tuple.",
      "Add a ZeroDivisionError example."
    ],
    "quiz": [
      {
        "q": "What does int(\"abc\") raise?",
        "options": [
          "NameError",
          "ValueError",
          "OSError"
        ],
        "correct": 1,
        "why": "The string cannot be converted to int."
      },
      {
        "q": "When does finally run?",
        "options": [
          "Only on error",
          "Only on success",
          "When leaving try normally or via exception"
        ],
        "correct": 2,
        "why": "finally is used for cleanup."
      },
      {
        "q": "What does a missing file usually raise?",
        "options": [
          "FileNotFoundError",
          "NameError",
          "IndexError"
        ],
        "correct": 0,
        "why": "FileNotFoundError subclasses OSError."
      }
    ],
    "viva": [
      [
        "What is an exception?",
        "A runtime signal that normal execution cannot continue at that point."
      ],
      [
        "What is IOError in Python 3?",
        "An alias of OSError."
      ],
      [
        "When does else run?",
        "When the try suite finishes without an exception."
      ],
      [
        "Why order handlers specifically?",
        "A general superclass may catch the error before a specific handler."
      ]
    ],
    "note": ""
  },
  {
    "id": 20,
    "title": "Searching, sorting and hash tables",
    "aim": "Develop Python programs for searching, sorting and hash tables.",
    "intro": "Searching locates an item; sorting arranges data into order; a hash table maps keys to buckets using a hash function. These operations have different assumptions and performance trade-offs.",
    "concepts": [
      [
        "Linear search",
        "Inspect items in order until a match. Works on unsorted data; worst-case O(n)."
      ],
      [
        "Binary search",
        "On sorted data, compare with the middle element and discard half the remaining interval. Worst-case O(log n)."
      ],
      [
        "Bubble sort",
        "Repeatedly compare adjacent items and swap inverted pairs. Largest values move to the end. Worst-case O(n²)."
      ],
      [
        "Selection and insertion sort",
        "Selection chooses the smallest remaining item; insertion moves a new item into the sorted prefix. Both worst-case O(n²)."
      ],
      [
        "Merge and quick sort",
        "Merge sort divides and merges sorted halves, O(n log n) worst case. Quicksort partitions around a pivot; average O(n log n), worst O(n²)."
      ],
      [
        "Hash table",
        "Hash maps a key to a bucket. Separate chaining stores colliding key-value pairs in a bucket. Average lookup is O(1) with a good hash and controlled load; worst case O(n)."
      ]
    ],
    "steps": [
      "Choose a program from the examples.",
      "Read the data and target if required.",
      "Trace comparisons, swaps, intervals or bucket indices.",
      "Verify the resulting index, sorted list or mapping."
    ],
    "examples": [
      {
        "name": "Main program",
        "code": "a = list(map(int, input().split()))\ntarget = int(input())\nposition = -1\nfor i, value in enumerate(a):\n    if value == target:\n        position = i\n        break\nprint('Index:', position)\n",
        "stdin": "45 12 38 7 25 18\n7",
        "output": "Index: 3",
        "file": "practical-20.py"
      },
      {
        "name": "Binary search",
        "code": "a = sorted(map(int, input().split()))\ntarget = int(input())\nlow, high = 0, len(a) - 1\nposition = -1\nwhile low <= high:\n    mid = (low + high) // 2\n    if a[mid] == target:\n        position = mid\n        break\n    if a[mid] < target:\n        low = mid + 1\n    else:\n        high = mid - 1\nprint('Sorted:', a)\nprint('Index:', position)\n",
        "stdin": "45 12 38 7 25 18\n25",
        "output": "Sorted: [7, 12, 18, 25, 38, 45]\nIndex: 3",
        "file": "practical-20-example-2.py"
      },
      {
        "name": "Bubble sort",
        "code": "a = list(map(int, input().split()))\nfor end in range(len(a)-1, 0, -1):\n    swapped = False\n    for j in range(end):\n        if a[j] > a[j+1]:\n            a[j], a[j+1] = a[j+1], a[j]\n            swapped = True\n    if not swapped:\n        break\nprint(a)\n",
        "stdin": "45 12 38 7 25 18",
        "output": "[7, 12, 18, 25, 38, 45]",
        "file": "practical-20-example-3.py"
      },
      {
        "name": "Selection sort",
        "code": "a = list(map(int, input().split()))\nfor i in range(len(a)):\n    smallest = i\n    for j in range(i+1, len(a)):\n        if a[j] < a[smallest]:\n            smallest = j\n    a[i], a[smallest] = a[smallest], a[i]\nprint(a)\n",
        "stdin": "45 12 38 7 25 18",
        "output": "[7, 12, 18, 25, 38, 45]",
        "file": "practical-20-example-4.py"
      },
      {
        "name": "Insertion sort",
        "code": "a = list(map(int, input().split()))\nfor i in range(1, len(a)):\n    key = a[i]\n    j = i-1\n    while j >= 0 and a[j] > key:\n        a[j+1] = a[j]\n        j -= 1\n    a[j+1] = key\nprint(a)\n",
        "stdin": "45 12 38 7 25 18",
        "output": "[7, 12, 18, 25, 38, 45]",
        "file": "practical-20-example-5.py"
      },
      {
        "name": "Merge sort",
        "code": "def merge_sort(a):\n    if len(a) <= 1:\n        return a\n    mid = len(a)//2\n    left, right = merge_sort(a[:mid]), merge_sort(a[mid:])\n    result = []\n    i = j = 0\n    while i < len(left) and j < len(right):\n        if left[i] <= right[j]:\n            result.append(left[i]); i += 1\n        else:\n            result.append(right[j]); j += 1\n    return result + left[i:] + right[j:]\na = list(map(int, input().split()))\nprint(merge_sort(a))\n",
        "stdin": "45 12 38 7 25 18",
        "output": "[7, 12, 18, 25, 38, 45]",
        "file": "practical-20-example-6.py"
      },
      {
        "name": "Quick sort",
        "code": "def quick_sort(a):\n    if len(a) <= 1:\n        return a\n    pivot = a[len(a)//2]\n    left = [v for v in a if v < pivot]\n    equal = [v for v in a if v == pivot]\n    right = [v for v in a if v > pivot]\n    return quick_sort(left) + equal + quick_sort(right)\na = list(map(int, input().split()))\nprint(quick_sort(a))\n",
        "stdin": "45 12 38 7 25 18",
        "output": "[7, 12, 18, 25, 38, 45]",
        "file": "practical-20-example-7.py"
      },
      {
        "name": "Hash table with separate chaining",
        "code": "class HashTable:\n    def __init__(self, size=5):\n        self.buckets = [[] for _ in range(size)]\n    def bucket(self, key):\n        return self.buckets[key % len(self.buckets)]\n    def put(self, key, value):\n        bucket = self.bucket(key)\n        for i, (k, v) in enumerate(bucket):\n            if k == key:\n                bucket[i] = (key, value)\n                return\n        bucket.append((key, value))\n    def get(self, key):\n        for k, v in self.bucket(key):\n            if k == key:\n                return v\n        return None\n    def delete(self, key):\n        bucket = self.bucket(key)\n        for i, (k, v) in enumerate(bucket):\n            if k == key:\n                del bucket[i]\n                return True\n        return False\nkeys = list(map(int, input().split()))\ntarget = int(input())\nh = HashTable()\nfor key in keys:\n    h.put(key, key ** 2)\nprint('Buckets:', h.buckets)\nprint('Lookup:', h.get(target))\nprint('Deleted:', h.delete(target))\nprint('Buckets:', h.buckets)\n",
        "stdin": "1 6 11 2 7\n6",
        "output": "Buckets: [[], [(1, 1), (6, 36), (11, 121)], [(2, 4), (7, 49)], [], []]\nLookup: 36\nDeleted: True\nBuckets: [[], [(1, 1), (11, 121)], [(2, 4), (7, 49)], [], []]",
        "file": "practical-20-example-8.py"
      }
    ],
    "trace": [
      [
        "Linear search",
        "45,12,38 rejected; 7 matches index 3"
      ],
      [
        "Binary search",
        "sorted [7,12,18,25,38,45]; mid 18 → search left"
      ],
      [
        "Bubble sort",
        "45 > 12 → swap; then 45 > 38 → swap"
      ],
      [
        "Hashing",
        "keys 1 and 6 collide for 5 buckets"
      ]
    ],
    "mistakes": [
      [
        "Binary search on unsorted data",
        "Sort first; the index refers to sorted order."
      ],
      [
        "Forgetting to reduce the binary search interval",
        "Set low=mid+1 or high=mid-1."
      ],
      [
        "Overwriting colliding keys",
        "Store multiple key-value pairs in each bucket or probe alternatives."
      ]
    ],
    "tasks": [
      "Search for absent values.",
      "Sort an already sorted list and a reverse sorted list.",
      "Insert keys 1, 6 and 11 into five buckets.",
      "Compare algorithm complexity and stability."
    ],
    "quiz": [
      {
        "q": "Which search requires sorted data?",
        "options": [
          "Linear",
          "Binary",
          "Both"
        ],
        "correct": 1,
        "why": "Binary search discards halves based on order."
      },
      {
        "q": "Worst-case bubble sort time?",
        "options": [
          "O(1)",
          "O(log n)",
          "O(n²)"
        ],
        "correct": 2,
        "why": "Nested passes may compare quadratic pairs."
      },
      {
        "q": "What is a hash collision?",
        "options": [
          "Two keys map to one bucket",
          "Two identical values only",
          "A sorted list"
        ],
        "correct": 0,
        "why": "Distinct keys can map to the same bucket."
      },
      {
        "q": "Which sort is worst-case O(n log n)?",
        "options": [
          "Bubble",
          "Merge",
          "Selection"
        ],
        "correct": 1,
        "why": "Merge sort splits and merges at each level."
      }
    ],
    "viva": [
      [
        "What is linear search?",
        "Sequential inspection of each element."
      ],
      [
        "What is binary search?",
        "Repeatedly halve a sorted search interval."
      ],
      [
        "What is stable sorting?",
        "Equal-key items retain relative order."
      ],
      [
        "What is separate chaining?",
        "Store colliding entries in a collection within each bucket."
      ],
      [
        "What is load factor?",
        "Number of entries divided by bucket count."
      ],
      [
        "Why use a hash table?",
        "It can provide fast average lookup, insertion and deletion."
      ]
    ],
    "note": ""
  }
];
