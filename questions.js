// Auto-generated & verified dataset (330 questions)
window.QUESTION_BANK = [
  {
    "id": 1,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 1,
    "prompt": "",
    "code": "print(\"Welcome to\"\nprint(\"Python\")",
    "expected": "Welcome to\nPython",
    "answer": {
      "summary": "Line 1 — Syntax error — print(\"Welcome to\")",
      "details": [
        {
          "line": 1,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "print(\"Welcome to\")"
        }
      ],
      "explanation_ar": "القوس المفتوح في دالة print في السطر الأول لم يُغلق. يجب إضافة `)` في نهاية السطر الأول.",
      "explanation_en": "The opening parenthesis in line 1 is missing its closing `)`."
    }
  },
  {
    "id": 2,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 1,
    "prompt": "",
    "code": "name = \"Sara\"\nage = 19\nprint(name + \" - \" + age)",
    "expected": "Sara - 19",
    "answer": {
      "summary": "Line 3 — Runtime error (TypeError) — print(name + \" - \" + str(age))",
      "details": [
        {
          "line": 3,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(name + \" - \" + str(age))"
        }
      ],
      "explanation_ar": "لا يمكن دمج نص (`str`) مع رقم (`int`) باستخدام `+`. يجب تحويل `age` إلى نص باستخدام `str(age)` (أو استخدام f-string مثل `print(f\"{name} - {age}\")`).",
      "explanation_en": "Cannot concatenate `str` and `int` with `+`. Convert `age` using `str(age)`."
    }
  },
  {
    "id": 3,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 1,
    "prompt": "",
    "code": "print(\"Python\" * \"3\")",
    "expected": "PythonPythonPython",
    "answer": {
      "summary": "Line 1 — Runtime error (TypeError) — print(\"Python\" * 3)",
      "details": [
        {
          "line": 1,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(\"Python\" * 3)"
        }
      ],
      "explanation_ar": "لتكرار النص يجب ضربه في رقم صحيح `int` وليس في نص `\"3\"`.",
      "explanation_en": "String repetition requires an integer `3`, not a string `\"3\"`."
    }
  },
  {
    "id": 4,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 1,
    "prompt": "",
    "code": "print(\"C:\\new\\test\")",
    "expected": "C:\\new\\test",
    "answer": {
      "summary": "Line 1 — Logic error — print(r\"C:\\new\\test\") or print(\"C:\\\\new\\\\test\")",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "print(r\"C:\\new\\test\")"
        }
      ],
      "explanation_ar": "الرمز `\\n` يُفسّر كسطر جديد و`\\t` كمسافة Tab. لعرض المسار كما هو نستخدم raw string `r\"...\"` أو نضاعف الشرطة المائلة `\\\\`.",
      "explanation_en": "`\\n` and `\\t` are escape sequences. Use a raw string `r\"C:\\new\\test\"` or double backslashes `\\\\`."
    }
  },
  {
    "id": 5,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 1,
    "prompt": "",
    "code": "price = 12.5\nprint(f\"Price: {price:.2}\")",
    "expected": "Price: 12.50",
    "answer": {
      "summary": "Line 2 — Logic error — print(f\"Price: {price:.2f}\")",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "print(f\"Price: {price:.2f}\")"
        }
      ],
      "explanation_ar": "الصيغة `:.2` بدون حرف `f` تطبع رقمين معنويين (مثل `1.2e+01`). لتحديد رقمين بعد العلامة العشرية نستخدم `:.2f`.",
      "explanation_en": "`:.2` uses general precision (`1.2e+01`). Use `:.2f` for 2 decimal places."
    }
  },
  {
    "id": 6,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 2,
    "prompt": "",
    "code": "print(\"A\", end=\"\")\nprint(\"B\", end=\"\")\nprint(\"C\")",
    "expected": "A B C",
    "answer": {
      "summary": "Line 1 & Line 2 — Logic errors — use end=\" \"",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "print(\"A\", end=\" \")"
        },
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "print(\"B\", end=\" \")"
        }
      ],
      "explanation_ar": "استخدام `end=\"\"` يطبع الحروف ملتصقة (`ABC`). لإضافة مسافة بينها نستخدم `end=\" \"` في السطرين 1 و 2.",
      "explanation_en": "`end=\"\"` joins the outputs without spaces. Change both to `end=\" \"`."
    }
  },
  {
    "id": 7,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 1,
    "prompt": "",
    "code": "print(\"He said \"Hello\"\")",
    "expected": "He said \"Hello\"",
    "answer": {
      "summary": "Line 1 — Syntax error — print('He said \"Hello\"')",
      "details": [
        {
          "line": 1,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "print('He said \"Hello\"')"
        }
      ],
      "explanation_ar": "لا يمكن وضع علامتي تنصيص مزدوجتين `\"` داخل نص محاط بـ `\"` بدون تهريب. نستخدم علامات مفردة بالخارج `'...'` أو `\\\"` بالداخل.",
      "explanation_en": "Unescaped double quotes inside double quotes cause a SyntaxError. Use outer single quotes or escape with `\\\"`."
    }
  },
  {
    "id": 8,
    "part": 1,
    "type": "FIX",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "errorsCount": 1,
    "prompt": "",
    "code": "print('It's Python')",
    "expected": "It's Python",
    "answer": {
      "summary": "Line 1 — Syntax error — print(\"It's Python\")",
      "details": [
        {
          "line": 1,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "print(\"It's Python\")"
        }
      ],
      "explanation_ar": "وجود الفاصلة العليا `'` في `It's` يغلق النص مبكراً عند استخدام علامات مفردة. نستخدم علامات مزدوجة `\"It's Python\"` أو `\\'`.",
      "explanation_en": "The apostrophe inside single quotes terminates the string early. Use double quotes `\"It's Python\"` or `\\'`."
    }
  },
  {
    "id": 9,
    "part": 1,
    "type": "COMPLETE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "first = \"Ahmed\"\nlast = \"Ali\"\n__________\nprint(full)",
    "expected": "Ahmed Ali",
    "answer": {
      "summary": "full = first + \" \" + last  (or full = f\"{first} {last}\")",
      "explanation_ar": "نعرّف المتغير `full` بدمج `first` ومسافة `\" \"` و`last`.",
      "explanation_en": "Define `full` by concatenating `first`, a space, and `last`."
    }
  },
  {
    "id": 10,
    "part": 1,
    "type": "COMPLETE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "print(\"Name\", \"Age\", sep=\"__________\")",
    "expected": "Name, Age",
    "answer": {
      "summary": ", ",
      "explanation_ar": "الفاصل بين الكلمتين في الناتج هو فاصلة ثم مسافة `, `، فتصبح `sep=\", \"`.",
      "explanation_en": "The separator between items is a comma followed by a space: `, `."
    }
  },
  {
    "id": 11,
    "part": 1,
    "type": "COMPLETE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "x = 7\ny = 3\nprint(f\"{x} + {y} = __________\")",
    "expected": "7 + 3 = 10",
    "answer": {
      "summary": "{x + y}",
      "explanation_ar": "داخل f-string نضع `{x + y}` ليتم حساب ناتج الجمع `10`.",
      "explanation_en": "Put `{x + y}` inside the f-string to evaluate the sum `10`."
    }
  },
  {
    "id": 12,
    "part": 1,
    "type": "COMPLETE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "title = \"Python\"\nprint(\"=\" * 20)\n__________\nprint(\"=\" * 20)",
    "expected": "====================\n       Python       \n====================",
    "answer": {
      "summary": "print(f\"{title:^20}\")  (or print(title.center(20)))",
      "explanation_ar": "كلمة `Python` متوسطة داخل عرض 20 حرفاً باستخدام `^20` في f-string أو دالة `title.center(20)`.",
      "explanation_en": "`Python` is centered in a width of 20 characters using `print(f\"{title:^20}\")` or `print(title.center(20))`."
    }
  },
  {
    "id": 13,
    "part": 1,
    "type": "COMPLETE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "print(\"Line 1__________Line 2\")",
    "expected": "Line 1\nLine 2",
    "answer": {
      "summary": "\\n",
      "explanation_ar": "الرمز `\\n` ينزل سطراً جديداً بين `Line 1` و `Line 2`.",
      "explanation_en": "The newline escape character `\\n` moves `Line 2` to the next line."
    }
  },
  {
    "id": 14,
    "part": 1,
    "type": "CHANGE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "print(\"Hello\", \"World\")",
    "current": "Hello World",
    "expected": "Hello-World",
    "answer": {
      "summary": "Line 1: print(\"Hello\", \"World\", sep=\"-\")",
      "explanation_ar": "بإضافة `sep=\"-\"` يتغير الفاصل الافتراضي (المسافة) إلى شرطة `-`.",
      "explanation_en": "Pass `sep=\"-\"` to replace the default space separator with a hyphen."
    }
  },
  {
    "id": 15,
    "part": 1,
    "type": "CHANGE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "print(\"Ali\")\nprint(\"Omar\")",
    "current": "Ali\nOmar",
    "expected": "Ali Omar",
    "answer": {
      "summary": "Line 1: print(\"Ali\", end=\" \")",
      "explanation_ar": "بتغيير `end` في السطر الأول إلى مسافة `\" \"` بدلاً من السطر الجديد الافتراضي، يُطبع الاسمان على سطر واحد.",
      "explanation_en": "Setting `end=\" \"` in line 1 keeps the cursor on the same line with a space."
    }
  },
  {
    "id": 16,
    "part": 1,
    "type": "CHANGE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "n = 42\nprint(f\"[{n:>6}]\")",
    "current": "[    42]",
    "expected": "[42    ]",
    "answer": {
      "summary": "Line 2: print(f\"[{n:<6}]\")",
      "explanation_ar": "تغيير علامة المحاذاة من `>` (يمين) إلى `<` (يسار) يجعل الرقم 42 في اليسار متبوعاً بالمسافات.",
      "explanation_en": "Change right-alignment `>` to left-alignment `<`."
    }
  },
  {
    "id": 17,
    "part": 1,
    "type": "CHANGE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "msg = \"ab\"\nprint(msg * 3)",
    "current": "ababab",
    "expected": "ab-ab-ab-",
    "answer": {
      "summary": "Line 2: print((msg + \"-\") * 3)  (or Line 1: msg = \"ab-\")",
      "explanation_ar": "يمكن تعديل السطر 2 ليصبح `print((msg + \"-\") * 3)` أو تعديل السطر 1 ليصبح `msg = \"ab-\"`.",
      "explanation_en": "Either change line 2 to `print((msg + \"-\") * 3)` or line 1 to `msg = \"ab-\"`."
    }
  },
  {
    "id": 18,
    "part": 1,
    "type": "CHANGE",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "code": "pi = 3.14159\nprint(f\"pi = {pi:.2f}\")",
    "current": "pi = 3.14",
    "expected": "pi = 3.142",
    "answer": {
      "summary": "Line 2: print(f\"pi = {pi:.3f}\")",
      "explanation_ar": "تغيير `.2f` إلى `.3f` يقرّب العدد إلى 3 خانات عشرية ليصبح `3.142`.",
      "explanation_en": "Changing `.2f` to `.3f` rounds `3.14159` to 3 decimal places (`3.142`)."
    }
  },
  {
    "id": 19,
    "part": 1,
    "type": "ORDER",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "lines": [
      "a) print(word * 2)",
      "b) b = \"thon\"",
      "c) a = \"Py\"",
      "d) word = a + b"
    ],
    "expected": "PythonPython",
    "answer": {
      "summary": "c, b, d, a  (or b, c, d, a)",
      "assembled": "a = \"Py\"\nb = \"thon\"\nword = a + b\nprint(word * 2)",
      "explanation_ar": "أولاً نعرّف `a` و `b`، ثم ندمجهما في `word`، ثم نطبع `word * 2`.",
      "explanation_en": "Define `a` and `b` first, concatenate into `word`, then print `word * 2`."
    }
  },
  {
    "id": 20,
    "part": 1,
    "type": "ORDER",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "prompt": "",
    "lines": [
      "a) print(\"Middle\", end=\" -> \")",
      "b) print(\"Start\", end=\" -> \")",
      "c) print(\"End\")"
    ],
    "expected": "Start -> Middle -> End",
    "answer": {
      "summary": "b, a, c",
      "assembled": "print(\"Start\", end=\" -> \")\nprint(\"Middle\", end=\" -> \")\nprint(\"End\")",
      "explanation_ar": "نطبع Start ثم Middle ثم End بالترتيب.",
      "explanation_en": "Print Start, then Middle, then End."
    }
  },
  {
    "id": 21,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 2,
    "prompt": "The user enters 5 and then 7.",
    "code": "a = input(\"a: \")\nb = input(\"b: \")\nprint(\"Sum =\", a + b)",
    "expected": "Sum = 12",
    "answer": {
      "summary": "Line 1 & Line 2 — Logic errors — wrap input() with int()",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "a = int(input(\"a: \"))"
        },
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "b = int(input(\"b: \"))"
        }
      ],
      "explanation_ar": "دالة `input()` ترجع نصاً دائماً، لذا `a + b` تدمج `\"5\" + \"7\"` لتصبح `57`. يجب تحويلهما إلى `int` في السطرين 1 و 2.",
      "explanation_en": "`input()` returns a string (`\"57\"`). Wrap both inputs with `int()` to add them numerically."
    }
  },
  {
    "id": 22,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 2,
    "prompt": "",
    "code": "2nd_value = 10\nprint(2nd_value * 2)",
    "expected": "20",
    "answer": {
      "summary": "Line 1 & Line 2 — Syntax errors — variable name cannot start with a digit (e.g. second_value)",
      "details": [
        {
          "line": 1,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "second_value = 10"
        },
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "print(second_value * 2)"
        }
      ],
      "explanation_ar": "اسم المتغير لا يمكن أن يبدأ برقم (`2nd_value`). نغيره إلى `second_value` أو `_2nd_value` في السطرين.",
      "explanation_en": "Variable names cannot start with a digit (`2nd_value`). Rename it in both lines (e.g. `second_value`)."
    }
  },
  {
    "id": 23,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 1,
    "prompt": "",
    "code": "Price = 50\nprint(price * 2)",
    "expected": "100",
    "answer": {
      "summary": "Line 2 — Runtime error (NameError) — print(Price * 2)",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(Price * 2)"
        }
      ],
      "explanation_ar": "بايثون حساسة لحالة الأحرف (case-sensitive): المتغير معرّف بحرف كبير `Price` وليس `price`. (أو نغيّر السطر 1 إلى `price = 50`).",
      "explanation_en": "Python is case-sensitive: `Price` and `price` are different names."
    }
  },
  {
    "id": 24,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 1,
    "prompt": "",
    "code": "x = \"10\"\ny = 2.5\nprint(x * y)",
    "expected": "25.0",
    "answer": {
      "summary": "Line 1 — Runtime error (TypeError) — x = 10 (or Line 3: print(int(x) * y))",
      "details": [
        {
          "line": 1,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "x = 10"
        }
      ],
      "explanation_ar": "لا يمكن ضرب نص `\"10\"` في عدد عشري `2.5`. نجعل `x = 10` (أو نحولها في السطر 3 باستخدام `int(x)`).",
      "explanation_en": "Cannot multiply a string by a float. Change `x = 10` (or convert with `int(x)` in line 3)."
    }
  },
  {
    "id": 25,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 1,
    "prompt": "",
    "code": "age = int(\"19.5\")\nprint(age)",
    "expected": "19",
    "answer": {
      "summary": "Line 1 — Runtime error (ValueError) — age = int(float(\"19.5\"))",
      "details": [
        {
          "line": 1,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "age = int(float(\"19.5\"))"
        }
      ],
      "explanation_ar": "الدالة `int()` لا تحول نصاً يحتوي على نقطة عشرية مباشرة (`ValueError`). نحوله أولاً إلى `float` ثم إلى `int`.",
      "explanation_en": "`int(\"19.5\")` raises ValueError. Convert to `float` first: `int(float(\"19.5\"))`."
    }
  },
  {
    "id": 26,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 1,
    "prompt": "",
    "code": "total = 0\ntotal = total + \"5\"\nprint(total)",
    "expected": "5",
    "answer": {
      "summary": "Line 2 — Runtime error (TypeError) — total = total + 5  (or int(\"5\"))",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "total = total + 5"
        }
      ],
      "explanation_ar": "لا يمكن جمع رقم `0` مع نص `\"5\"`. نستخدم الرقم `5` أو `int(\"5\")`.",
      "explanation_en": "Cannot add `int` and `str`. Use `5` or `int(\"5\")`."
    }
  },
  {
    "id": 27,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 1,
    "prompt": "",
    "code": "name = \"Mona\"\nprint(\"Length:\" + len(name))",
    "expected": "Length: 4",
    "answer": {
      "summary": "Line 2 — Runtime error (TypeError) — print(\"Length:\", len(name))  or  print(\"Length: \" + str(len(name)))",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(\"Length:\", len(name))"
        }
      ],
      "explanation_ar": "`len(name)` يعيد رقماً (`int`)، ولا يمكن جمعه مع نص بعلامة `+` (بالإضافة لوجود مسافة بعد النقطتين في الناتج المتوقع). نستخدم فاصلة `,` أو `+ \" \" + str(len(name))`.",
      "explanation_en": "`len(name)` returns an `int` which cannot be concatenated with `+`, and a space is needed after `:`."
    }
  },
  {
    "id": 28,
    "part": 1,
    "type": "FIX",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "errorsCount": 1,
    "prompt": "",
    "code": "x = 10\nx =+ 5\nprint(x)",
    "expected": "15",
    "answer": {
      "summary": "Line 2 — Logic error — x += 5",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "x += 5"
        }
      ],
      "explanation_ar": "العامل `=+` يعني إسناد قيمة موجبة (`x = +5` فتصبح `5`) وليس جمعاً مركباً! الصحيح هو `x += 5`.",
      "explanation_en": "`x =+ 5` assigns `+5` to `x`. The compound addition operator is `x += 5`."
    }
  },
  {
    "id": 29,
    "part": 1,
    "type": "COMPLETE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "x = 5\ny = 9\n__________\nprint(x, y)",
    "expected": "9 5",
    "answer": {
      "summary": "x, y = y, x",
      "explanation_ar": "تبديل قيم المتغيرين (swapping) في بايثون يتم بسطر واحد: `x, y = y, x`.",
      "explanation_en": "Swap `x` and `y` in one line using tuple unpacking: `x, y = y, x`."
    }
  },
  {
    "id": 30,
    "part": 1,
    "type": "COMPLETE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "text = \"25\"\nnum = __________\nprint(num + 5)",
    "expected": "30",
    "answer": {
      "summary": "int(text)",
      "explanation_ar": "تحويل النص `\"25\"` إلى عدد صحيح باستخدام `int(text)` حتى نتمكن من جمع `5` عليه.",
      "explanation_en": "Convert `text` to an integer using `int(text)`."
    }
  },
  {
    "id": 31,
    "part": 1,
    "type": "COMPLETE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "a = 7\nb = 2\nprint(type(__________))",
    "expected": "<class 'float'>",
    "answer": {
      "summary": "a / b",
      "explanation_ar": "القسمة العادية `/` في بايثون ترجع دائماً نوع `float` (بينما `a // b` ترجع `int`).",
      "explanation_en": "True division `a / b` always produces a `float`."
    }
  },
  {
    "id": 32,
    "part": 1,
    "type": "COMPLETE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "value = 3.99\n__________\nprint(value)",
    "expected": "3",
    "answer": {
      "summary": "value = int(value)",
      "explanation_ar": "دالة `int()` تحذف الجزء العشري (تقتطع الكسر) فتتحول `3.99` إلى `3`.",
      "explanation_en": "`int(value)` truncates the decimal part of `3.99` to `3`."
    }
  },
  {
    "id": 33,
    "part": 1,
    "type": "COMPLETE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "flag = __________(\"\")\nprint(flag)",
    "expected": "False",
    "answer": {
      "summary": "bool",
      "explanation_ar": "تحويل النص الفارغ `\"\"` إلى قيمة منطقية باستخدام `bool(\"\")` يعطي `False`.",
      "explanation_en": "`bool(\"\")` converts an empty string to `False`."
    }
  },
  {
    "id": 34,
    "part": 1,
    "type": "CHANGE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "x = 17\ny = 5\nprint(x / y)",
    "current": "3.4",
    "expected": "3",
    "answer": {
      "summary": "Line 3: print(x // y)",
      "explanation_ar": "تغيير القسمة العادية `/` إلى القسمة الصحيحة `//` يعطي الجزء الصحيح فقط (`3`).",
      "explanation_en": "Replace `/` with floor division `//` to get `3`."
    }
  },
  {
    "id": 35,
    "part": 1,
    "type": "CHANGE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "n = \"4\"\nprint(n * 3)",
    "current": "444",
    "expected": "12",
    "answer": {
      "summary": "Line 1: n = 4  (or Line 2: print(int(n) * 3))",
      "explanation_ar": "إزالة علامات التنصيص في السطر 1 لتصبح `n = 4` (أو تحويلها في السطر 2 `int(n) * 3`) يجري الضرب الحسابي بدل تكرار النص.",
      "explanation_en": "Change `n = 4` in line 1 (or `int(n) * 3` in line 2) to perform numeric multiplication."
    }
  },
  {
    "id": 36,
    "part": 1,
    "type": "CHANGE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "a = 2.75\nprint(round(a))",
    "current": "3",
    "expected": "2.8",
    "answer": {
      "summary": "Line 2: print(round(a, 1))",
      "explanation_ar": "إضافة المعامل الثاني `1` لدالة `round(a, 1)` تقرب لأقرب رقم عشري واحد (`2.8`).",
      "explanation_en": "Pass `1` as the second argument: `round(a, 1)`."
    }
  },
  {
    "id": 37,
    "part": 1,
    "type": "CHANGE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "x = 5\nx = x + 1\nprint(type(x))",
    "current": "<class 'int'>",
    "expected": "<class 'float'>",
    "answer": {
      "summary": "Line 1: x = 5.0  (or Line 2: x = x + 1.0  or Line 3: print(type(float(x))))",
      "explanation_ar": "جعل أحد الأرقام عشرياً (مثل `x = 5.0` أو `x = x + 1.0`) يجعل نوع `x` يتحول إلى `float`.",
      "explanation_en": "Make a literal a float (`x = 5.0` or `x = x + 1.0`) or convert with `float(x)` in line 3."
    }
  },
  {
    "id": 38,
    "part": 1,
    "type": "CHANGE",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "code": "s = str(12) + str(3)\nprint(s)",
    "current": "123",
    "expected": "15",
    "answer": {
      "summary": "Line 1: s = 12 + 3",
      "explanation_ar": "إزالة `str()` في السطر الأول تجعل العملية جمعاً حسابياً (`12 + 3 = 15`) بدلاً من دمج نصي.",
      "explanation_en": "Remove `str()` in line 1 so `12 + 3` adds numbers instead of concatenating strings."
    }
  },
  {
    "id": 39,
    "part": 1,
    "type": "ORDER",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "lines": [
      "a) b = 4",
      "b) print(a - b)",
      "c) a, b = b, a",
      "d) a = 9"
    ],
    "expected": "-5",
    "answer": {
      "summary": "d, a, c, b  (or a, d, c, b)",
      "assembled": "a = 9\nb = 4\na, b = b, a\nprint(a - b)",
      "explanation_ar": "نعرّف `a = 9` و `b = 4`، ثم نبدل القيمتين فتصبح `a = 4` و `b = 9`، ثم نطبع `4 - 9 = -5`.",
      "explanation_en": "Assign `a = 9` and `b = 4`, swap them so `a=4, b=9`, then print `a - b` (`-5`)."
    }
  },
  {
    "id": 40,
    "part": 1,
    "type": "ORDER",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "prompt": "",
    "lines": [
      "a) n = int(text)",
      "b) text = \"7\"",
      "c) print(n)",
      "d) n = n * 2"
    ],
    "expected": "14",
    "answer": {
      "summary": "b, a, d, c",
      "assembled": "text = \"7\"\nn = int(text)\nn = n * 2\nprint(n)",
      "explanation_ar": "نعرّف `text = \"7\"`، نحولها إلى عدد صحيح `n`، نضربها في 2 فتصبح 14، ثم نطبعها.",
      "explanation_en": "Set `text`, convert to `int` in `n`, multiply by 2, then print `n`."
    }
  },
  {
    "id": 41,
    "part": 1,
    "type": "FIX",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "errorsCount": 1,
    "prompt": "",
    "code": "a, b, c = 70, 80, 90\navg = a + b + c / 3\nprint(avg)",
    "expected": "80.0",
    "answer": {
      "summary": "Line 2 — Logic error — avg = (a + b + c) / 3",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "avg = (a + b + c) / 3"
        }
      ],
      "explanation_ar": "القسمة `/` لها أولوية أعلى من الجمع `+`، لذا سيقسم `c / 3` فقط. يجب وضع أقواس `(a + b + c) / 3`.",
      "explanation_en": "Division has higher precedence than addition. Use parentheses: `(a + b + c) / 3`."
    }
  },
  {
    "id": 42,
    "part": 1,
    "type": "FIX",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "errorsCount": 1,
    "prompt": "The program should print the remainder of 17 divided by 3.",
    "code": "print(17 // 3)",
    "expected": "2",
    "answer": {
      "summary": "Line 1 — Logic error — print(17 % 3)",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "print(17 % 3)"
        }
      ],
      "explanation_ar": "العامل `//` يحسب ناتج القسمة الصحيح (`5`)، أما باقي القسمة (remainder) فنحسبه بعامل `%`.",
      "explanation_en": "`//` gives the quotient (`5`). Use modulo `%` for the remainder (`2`)."
    }
  },
  {
    "id": 43,
    "part": 1,
    "type": "FIX",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "errorsCount": 1,
    "prompt": "The program should print 9 squared.",
    "code": "print(9 ^ 2)",
    "expected": "81",
    "answer": {
      "summary": "Line 1 — Logic error — print(9 ** 2)",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "print(9 ** 2)"
        }
      ],
      "explanation_ar": "في بايثون، الرمز `^` هو عامل Bitwise XOR وليس الأس! عامل الأس هو `**`.",
      "explanation_en": "In Python, `^` is bitwise XOR, not exponentiation. Use `**` for power."
    }
  },
  {
    "id": 44,
    "part": 1,
    "type": "FIX",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "errorsCount": 1,
    "prompt": "",
    "code": "x = 10\nx =* 2\nprint(x)",
    "expected": "20",
    "answer": {
      "summary": "Line 2 — Syntax error — x *= 2",
      "details": [
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "x *= 2"
        }
      ],
      "explanation_ar": "لا يوجد عامل اسمه `=*` في بايثون؛ عامل الضرب المركب هو `*=`.",
      "explanation_en": "`=*` is invalid syntax. The compound multiplication operator is `x *= 2`."
    }
  },
  {
    "id": 45,
    "part": 1,
    "type": "FIX",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "errorsCount": 1,
    "prompt": "",
    "code": "r = 2\narea = 3.14 * r ** 2\nprint(\"Area = \" + area)",
    "expected": "Area = 12.56",
    "answer": {
      "summary": "Line 3 — Runtime error (TypeError) — print(\"Area = \" + str(area))  or  print(\"Area =\", area)",
      "details": [
        {
          "line": 3,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(\"Area = \" + str(area))"
        }
      ],
      "explanation_ar": "`area` قيمتها `float` ولا يمكن دمجها مع نص بعلامة `+` بدون `str(area)` (أو نستخدم الفاصلة `print(\"Area =\", area)`).",
      "explanation_en": "`area` is a `float` and cannot be concatenated with a `str` using `+`. Use `str(area)` or a comma."
    }
  },
  {
    "id": 46,
    "part": 1,
    "type": "FIX",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "errorsCount": 1,
    "prompt": "Convert 130 minutes to whole hours and remaining minutes.",
    "code": "m = 130\nh = m / 60\nr = m % 60\nprint(h, r)",
    "expected": "2 10",
    "answer": {
      "summary": "Line 2 — Logic error — h = m // 60",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "h = m // 60"
        }
      ],
      "explanation_ar": "نريد عدد الساعات الصحيحة (`2`) وليس العشرية (`2.166...`)، لذا نستخدم القسمة الصحيحة `//`.",
      "explanation_en": "Use floor division `m // 60` to get whole hours (`2`)."
    }
  },
  {
    "id": 47,
    "part": 1,
    "type": "FIX",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "errorsCount": 1,
    "prompt": "The resistor value is 4 ohm.",
    "code": "V = 12\nR = 0\nI = V / R\nprint(I)",
    "expected": "3.0",
    "answer": {
      "summary": "Line 2 — Runtime error (ZeroDivisionError) — R = 4",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "R = 4"
        }
      ],
      "explanation_ar": "القسمة على `R = 0` تسبب `ZeroDivisionError`. وصف السؤال يذكر أن قيمة المقاومة 4 أوم (`R = 4`).",
      "explanation_en": "`R = 0` causes a ZeroDivisionError. Set `R = 4` as stated in the prompt."
    }
  },
  {
    "id": 48,
    "part": 1,
    "type": "COMPLETE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "code": "seconds = 3725\nh = seconds // 3600\n__________\nprint(h, m)",
    "expected": "1 2",
    "answer": {
      "summary": "m = (seconds % 3600) // 60",
      "explanation_ar": "نأخذ باقي قسمة الثواني على 3600 (`125` ثانية)، ثم نقسمها قسمة صحيحة على 60 لنحصل على الدقائق (`2`).",
      "explanation_en": "Get remaining seconds after hours (`seconds % 3600`), then floor-divide by `60`."
    }
  },
  {
    "id": 49,
    "part": 1,
    "type": "COMPLETE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "code": "n = 2\nprint(n __________ 10)",
    "expected": "1024",
    "answer": {
      "summary": "**",
      "explanation_ar": "2 أس 10 يساوي 1024، وعامل الأس هو `**`.",
      "explanation_en": "2 to the power of 10 is 1024, using `**`."
    }
  },
  {
    "id": 50,
    "part": 1,
    "type": "COMPLETE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "code": "total = 100\ntotal __________ 15\nprint(total)",
    "expected": "85",
    "answer": {
      "summary": "-=",
      "explanation_ar": "لطرح 15 من `total` وحفظ الناتج فيها نستخدم `-=`.",
      "explanation_en": "Subtract 15 from `total` in-place using `-=`."
    }
  },
  {
    "id": 51,
    "part": 1,
    "type": "COMPLETE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "Convert Celsius to Fahrenheit.",
    "code": "c = 25\nf = __________\nprint(f)",
    "expected": "77.0",
    "answer": {
      "summary": "c * 9 / 5 + 32  (or c * 1.8 + 32)",
      "explanation_ar": "معادلة التحويل من مئوي إلى فهرنهايت هي `c * 9 / 5 + 32`.",
      "explanation_en": "Celsius to Fahrenheit formula: `c * 9 / 5 + 32`."
    }
  },
  {
    "id": 52,
    "part": 1,
    "type": "COMPLETE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "Check whether x is odd.",
    "code": "x = 7\nprint(x % 2 == __________)",
    "expected": "True",
    "answer": {
      "summary": "1",
      "explanation_ar": "العدد الفردي باقي قسمته على 2 يساوي `1` (`7 % 2 == 1` تعطي `True`).",
      "explanation_en": "An odd integer has remainder `1` when divided by 2."
    }
  },
  {
    "id": 53,
    "part": 1,
    "type": "CHANGE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "code": "print(10 - 4 - 2)",
    "current": "4",
    "expected": "8",
    "answer": {
      "summary": "Line 1: print(10 - (4 - 2))",
      "explanation_ar": "الطرح يُنفذ من اليسار لليمين `(10 - 4) - 2 = 4`. بإضافة أقواس حول `4 - 2` تصبح `10 - 2 = 8`.",
      "explanation_en": "Adding parentheses `10 - (4 - 2)` evaluates `4 - 2` first, giving `8`."
    }
  },
  {
    "id": 54,
    "part": 1,
    "type": "CHANGE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "code": "print(2 + 3 * 4)",
    "current": "14",
    "expected": "20",
    "answer": {
      "summary": "Line 1: print((2 + 3) * 4)",
      "explanation_ar": "وضع الأقواس `(2 + 3)` يجعل الجمع يُنفذ قبل الضرب: `5 * 4 = 20`.",
      "explanation_en": "Parentheses around `(2 + 3)` force addition first: `5 * 4 = 20`."
    }
  },
  {
    "id": 55,
    "part": 1,
    "type": "CHANGE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "code": "a = 7\nb = 2\nprint(a / b)",
    "current": "3.5",
    "expected": "1",
    "answer": {
      "summary": "Line 3: print(a % b)",
      "explanation_ar": "باقي قسمة 7 على 2 هو 1، لذا نغير `/` إلى `%`.",
      "explanation_en": "Change `/` to modulo `%` (`7 % 2 == 1`)."
    }
  },
  {
    "id": 56,
    "part": 1,
    "type": "CHANGE",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "code": "print(2 ** 3 ** 2)",
    "current": "512",
    "expected": "64",
    "answer": {
      "summary": "Line 1: print((2 ** 3) ** 2)",
      "explanation_ar": "عامل الأس `**` يتجمع من اليمين (`2 ** (3 ** 2) = 2 ** 9 = 512`). بوضع أقواس `(2 ** 3) ** 2` يصبح `8 ** 2 = 64`.",
      "explanation_en": "Exponentiation is right-associative. Parenthesizing `(2 ** 3) ** 2` gives `8 ** 2 = 64`."
    }
  },
  {
    "id": 57,
    "part": 1,
    "type": "ORDER",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "lines": [
      "a) print(price)",
      "b) price -= discount",
      "c) price = 200",
      "d) discount = price * 0.1"
    ],
    "expected": "180.0",
    "answer": {
      "summary": "c, d, b, a",
      "assembled": "price = 200\ndiscount = price * 0.1\nprice -= discount\nprint(price)",
      "explanation_ar": "نحدد السعر `200`، نحسب الخصم `20.0`، نخصمه من السعر ليصبح `180.0`، ثم نطبع.",
      "explanation_en": "Set `price`, compute `discount`, subtract `discount`, and print `price`."
    }
  },
  {
    "id": 58,
    "part": 1,
    "type": "ORDER",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "prompt": "",
    "lines": [
      "a) x *= 2",
      "b) x = 5",
      "c) x += 3",
      "d) print(x)"
    ],
    "expected": "16",
    "answer": {
      "summary": "b, c, a, d",
      "assembled": "x = 5\nx += 3\nx *= 2\nprint(x)",
      "explanation_ar": "نبدأ بـ `x = 5`، نضيف 3 فتصبح `8`، ثم نضرب في 2 فتصبح `16` (لو ضربنا قبل الجمع كان الناتج 13).",
      "explanation_en": "Start with `x = 5`, add 3 (`8`), then multiply by 2 (`16`)."
    }
  },
  {
    "id": 59,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "x = 7\nif x % 2 = 0:\n    print(\"Even\")\nelse:\n    print(\"Odd\")",
    "expected": "Odd",
    "answer": {
      "summary": "Line 2 — Syntax error — if x % 2 == 0:",
      "details": [
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "if x % 2 == 0:"
        }
      ],
      "explanation_ar": "للمقارنة بالتساوي نستخدم `==` وليس علامة الإسناد `=`.",
      "explanation_en": "Equality comparison uses `==`, not assignment `=`."
    }
  },
  {
    "id": 60,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "n = -3\nif n > 0:\n    print(\"Positive\")\nelif n < 0:\nprint(\"Negative\")",
    "expected": "Negative",
    "answer": {
      "summary": "Line 5 — Syntax error (IndentationError) —     print(\"Negative\")",
      "details": [
        {
          "line": 5,
          "errorType": "Syntax error (خطأ نحوي - إزاحة)",
          "fixed": "    print(\"Negative\")"
        }
      ],
      "explanation_ar": "السطر التابع لـ `elif` يجب أن تكون له إزاحة (indentation) للداخل مثل السطر 3.",
      "explanation_en": "Line 5 must be indented inside the `elif` block."
    }
  },
  {
    "id": 61,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "t = 30\nif t > 25:\n    print(\"Hot\")\nif t > 15:\n    print(\"Warm\")\nelse:\n    print(\"Cold\")",
    "expected": "Hot",
    "answer": {
      "summary": "Line 4 — Logic error — elif t > 15:",
      "details": [
        {
          "line": 4,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "elif t > 15:"
        }
      ],
      "explanation_ar": "استخدام `if` ثانية منفصلة يطبع `Hot` و `Warm` معاً لأن 30 أكبر من 25 وأكبر من 15. بتحويلها إلى `elif` يطبع حالة واحدة فقط.",
      "explanation_en": "A separate `if` executes both branches for `t = 30`. Change line 4 to `elif t > 15:`."
    }
  },
  {
    "id": 62,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "age = 20\nif age >= 18\n    print(\"Adult\")",
    "expected": "Adult",
    "answer": {
      "summary": "Line 2 — Syntax error — if age >= 18:",
      "details": [
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "if age >= 18:"
        }
      ],
      "explanation_ar": "نقص النقطتين `:` في نهاية جملة `if`.",
      "explanation_en": "Missing colon `:` at the end of the `if` header."
    }
  },
  {
    "id": 63,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "x = 15\nif x > 10 and < 20:\n    print(\"In range\")",
    "expected": "In range",
    "answer": {
      "summary": "Line 2 — Syntax error — if x > 10 and x < 20:  (or if 10 < x < 20:)",
      "details": [
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "if x > 10 and x < 20:"
        }
      ],
      "explanation_ar": "بعد `and` يجب كتابة شرط كامل بذكر المتغير `x < 20` (أو استخدام سلسلة المقارنة `10 < x < 20`).",
      "explanation_en": "Repeat the variable after `and`: `x > 10 and x < 20` (or `10 < x < 20`)."
    }
  },
  {
    "id": 64,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "user = \"admin\"\nif user == admin:\n    print(\"Welcome\")",
    "expected": "Welcome",
    "answer": {
      "summary": "Line 2 — Runtime error (NameError) — if user == \"admin\":",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "if user == \"admin\":"
        }
      ],
      "explanation_ar": "`admin` بدون علامات تنصيص يظنه بايثون اسم متغير غير معرّف (`NameError`). يجب كتابة `\"admin\"`.",
      "explanation_en": "`admin` without quotes is treated as an undefined variable. Quote it: `\"admin\"`."
    }
  },
  {
    "id": 65,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "n = 0\nif n > 0:\n    print(\"Positive\")\nelif n < 0:\n    print(\"Negative\")\nelse n == 0:\n    print(\"Zero\")",
    "expected": "Zero",
    "answer": {
      "summary": "Line 6 — Syntax error — else:  (or elif n == 0:)",
      "details": [
        {
          "line": 6,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "else:"
        }
      ],
      "explanation_ar": "`else` لا تأخذ شرطاً بعدها! نكتب `else:` فقط (أو `elif n == 0:`).",
      "explanation_en": "`else` cannot have a condition. Write `else:` (or `elif n == 0:`)."
    }
  },
  {
    "id": 66,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 2,
    "prompt": "",
    "code": "a, b = 8, 12\nif a > b:\n    print(\"Max =\", b)\nelse:\n    print(\"Max =\", a)",
    "expected": "Max = 12",
    "answer": {
      "summary": "Line 3 & Line 5 — Logic errors — print a in line 3 and b in line 5",
      "details": [
        {
          "line": 3,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "    print(\"Max =\", a)"
        },
        {
          "line": 5,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "    print(\"Max =\", b)"
        }
      ],
      "explanation_ar": "إذا كان `a > b` فالأكبر هو `a` وليس `b`، والعكس في `else`، لذلك المتغيران معكوسان في السطرين 3 و 5.",
      "explanation_en": "If `a > b`, `a` is the max, not `b`; swap `b` and `a` in lines 3 and 5."
    }
  },
  {
    "id": 67,
    "part": 1,
    "type": "FIX",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "errorsCount": 1,
    "prompt": "",
    "code": "balance = 500\namount = 700\nif amount > balance:\n    print(\"Insufficient\")\nelse:\n    balance -= amount\nprint(Balance)",
    "expected": "Insufficient\n500",
    "answer": {
      "summary": "Line 7 — Runtime error (NameError) — print(balance)",
      "details": [
        {
          "line": 7,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(balance)"
        }
      ],
      "explanation_ar": "المتغير اسمه `balance` بحرف صغير `b` وليس `Balance`.",
      "explanation_en": "Case-sensitive variable name: `balance` (lowercase `b`), not `Balance`."
    }
  },
  {
    "id": 68,
    "part": 1,
    "type": "COMPLETE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "code": "n = 9\n__________\n    print(\"Divisible by 3\")\nelse:\n    print(\"Not divisible by 3\")",
    "expected": "Divisible by 3",
    "answer": {
      "summary": "if n % 3 == 0:",
      "explanation_ar": "العدد يقبل القسمة على 3 إذا كان باقي قسمته على 3 يساوي صفراً.",
      "explanation_en": "Check divisibility by 3 using `if n % 3 == 0:`."
    }
  },
  {
    "id": 69,
    "part": 1,
    "type": "COMPLETE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "OK means v is between 4.9 and 5.1.",
    "code": "v = 4.95\nif __________:\n    print(\"OK\")\nelse:\n    print(\"Out of range\")",
    "expected": "OK",
    "answer": {
      "summary": "4.9 <= v <= 5.1  (or v >= 4.9 and v <= 5.1)",
      "explanation_ar": "للتحقق أن `v` بين 4.9 و 5.1 نكتب `4.9 <= v <= 5.1` (أو `4.9 < v < 5.1`).",
      "explanation_en": "Use `4.9 <= v <= 5.1` (or `v >= 4.9 and v <= 5.1`)."
    }
  },
  {
    "id": 70,
    "part": 1,
    "type": "COMPLETE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "code": "year = 2024\nif year % 4 == 0 and year % 100 != 0 __________ year % 400 == 0:\n    print(\"Leap\")\nelse:\n    print(\"Not leap\")",
    "expected": "Leap",
    "answer": {
      "summary": "or",
      "explanation_ar": "السنة الكبيسة تقبل القسمة على 4 ولا تقبل على 100، أو (`or`) تقبل القسمة على 400.",
      "explanation_en": "A leap year is divisible by 4 and not 100, `or` divisible by 400."
    }
  },
  {
    "id": 71,
    "part": 1,
    "type": "COMPLETE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "code": "x = 5\ny = 5\nif x > y:\n    print(\"x\")\n__________\n    print(\"equal\")\nelse:\n    print(\"y\")",
    "expected": "equal",
    "answer": {
      "summary": "elif x == y:",
      "explanation_ar": "الشرط الوسطي بين `if` و `else` للتحقق من التساوي هو `elif x == y:`.",
      "explanation_en": "Add `elif x == y:` to handle the equality case."
    }
  },
  {
    "id": 72,
    "part": 1,
    "type": "COMPLETE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "code": "temp = 38.5\nif temp >= 38:\n    __________\nelse:\n    print(\"Normal\")",
    "expected": "Fever",
    "answer": {
      "summary": "print(\"Fever\")",
      "explanation_ar": "بما أن `temp >= 38` متحقق، فالمطلوب طباعة `\"Fever\"`.",
      "explanation_en": "Since `temp >= 38` is True, print `\"Fever\"`."
    }
  },
  {
    "id": 73,
    "part": 1,
    "type": "COMPLETE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "The program prints the largest of the three numbers.",
    "code": "a = 3\nb = 7\nc = 5\nif a > b and a > c:\n    print(a)\nelif __________:\n    print(b)\nelse:\n    print(c)",
    "expected": "7",
    "answer": {
      "summary": "b > c  (or b >= a and b >= c)",
      "explanation_ar": "إذا لم يكن `a` هو الأكبر، نتحقق إن كان `b > c` (أو `b >= c`) لنطبع `b`.",
      "explanation_en": "Since `a` isn't the largest, check `b > c` (or `b > a and b > c`)."
    }
  },
  {
    "id": 74,
    "part": 1,
    "type": "CHANGE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "code": "x = 10\nif x > 10:\n    print(\"Big\")\nelse:\n    print(\"Small\")",
    "current": "Small",
    "expected": "Big",
    "answer": {
      "summary": "Line 2: if x >= 10:  (or Line 1: x = 11)",
      "explanation_ar": "لأن `x = 10` ليست أكبر تماماً من 10، بتغيير `>` إلى `>=` في السطر 2 يصبح الشرط صحيحاً ويطبع `Big`.",
      "explanation_en": "Change line 2 to `if x >= 10:` (or increase `x` in line 1)."
    }
  },
  {
    "id": 75,
    "part": 1,
    "type": "CHANGE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "Do not change the value of age.",
    "code": "age = 15\nif age >= 18:\n    print(\"Adult\")\nelif age >= 13:\n    print(\"Teen\")\nelse:\n    print(\"Child\")",
    "current": "Teen",
    "expected": "Child",
    "answer": {
      "summary": "Line 4: elif age >= 16:  (any number > 15 and <= 18, or Line 5: print(\"Child\"))",
      "explanation_ar": "شرط عدم تغيير `age` (15). يمكن جعل السطر 4 مثلاً `elif age >= 16:` (أو `elif age < 13:`) لينتقل لفرع `else` ويطبع `Child`.",
      "explanation_en": "Change line 4 (e.g. `elif age >= 16:`) so `15` falls through to `else` and prints `Child`."
    }
  },
  {
    "id": 76,
    "part": 1,
    "type": "CHANGE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "Do not change the values of a and b.",
    "code": "a = 5\nb = 3\nif a > b or b > 10:\n    print(\"yes\")\nelse:\n    print(\"no\")",
    "current": "yes",
    "expected": "no",
    "answer": {
      "summary": "Line 3: if a > b and b > 10:",
      "explanation_ar": "تغيير `or` إلى `and` يجعل الشرط الثاني (`3 > 10` وهو خطأ) يُفشل الشرط كله فيطبع `no`.",
      "explanation_en": "Replace `or` with `and` in line 3; since `b > 10` is False, it prints `no`."
    }
  },
  {
    "id": 77,
    "part": 1,
    "type": "CHANGE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "code": "n = 4\nif n % 2 == 0:\n    print(\"Even\")\nif n > 3:\n    print(\"Big\")",
    "current": "Even\nBig",
    "expected": "Even",
    "answer": {
      "summary": "Line 4: elif n > 3:",
      "explanation_ar": "تحويل `if` الثانية في السطر 4 إلى `elif` يمنع تنفيذها بعد تحقق الشرط الأول.",
      "explanation_en": "Change line 4 from `if` to `elif` so only the first matching branch runs."
    }
  },
  {
    "id": 78,
    "part": 1,
    "type": "CHANGE",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "Do not change the value of speed.",
    "code": "speed = 70\nif speed > 80:\n    print(\"Too fast\")\nelse:\n    print(\"OK\")",
    "current": "OK",
    "expected": "Too fast",
    "answer": {
      "summary": "Line 2: if speed > 60:  (or if speed >= 70:)",
      "explanation_ar": "بتغيير الحد في السطر 2 مثلاً إلى `if speed > 60:` (أو `if speed < 80:`) يتحقق الشرط عند `70` ويطبع `Too fast`.",
      "explanation_en": "Change the threshold in line 2, e.g. `if speed > 60:` (or `if speed >= 70:`)."
    }
  },
  {
    "id": 79,
    "part": 1,
    "type": "ORDER",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "lines": [
      "a) else:",
      "b)     print(\"Low\")",
      "c)     print(\"High\")",
      "d) x = int(\"8\")",
      "e) if x > 5:"
    ],
    "expected": "High",
    "answer": {
      "summary": "d, e, c, a, b",
      "assembled": "x = int(\"8\")\nif x > 5:\n    print(\"High\")\nelse:\n    print(\"Low\")",
      "explanation_ar": "نعرف `x` أولاً (`8`)، ثم شرط `if x > 5:` ويطبع `High`، ثم `else:` ويطبع `Low`.",
      "explanation_en": "Define `x`, then `if x > 5:` with `print(\"High\")`, followed by `else:` and `print(\"Low\")`."
    }
  },
  {
    "id": 80,
    "part": 1,
    "type": "ORDER",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "prompt": "",
    "lines": [
      "a) grade = \"F\"",
      "b) if score >= 50:",
      "c)     grade = \"P\"",
      "d) print(grade)",
      "e) score = 72"
    ],
    "expected": "P",
    "answer": {
      "summary": "e, a, b, c, d  (or a, e, b, c, d)",
      "assembled": "score = 72\ngrade = \"F\"\nif score >= 50:\n    grade = \"P\"\nprint(grade)",
      "explanation_ar": "نعطي قيمة ابتدائية للدرجة `\"F\"` و`score = 72`، ثم إذا كانت الدرجة `>= 50` تصبح `\"P\"`، وأخيراً نطبع `grade`.",
      "explanation_en": "Initialize `score = 72` and default `grade = \"F\"`, update `grade = \"P\"` if `score >= 50`, then print `grade`."
    }
  },
  {
    "id": 81,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "",
    "code": "i = 1\nwhile i <= 5:\n    print(i, end=\" \")\n    i - 1",
    "expected": "1 2 3 4 5 ",
    "answer": {
      "summary": "Line 4 — Logic error — i += 1",
      "details": [
        {
          "line": 4,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "    i += 1"
        }
      ],
      "explanation_ar": "السطر 4 مكتوب `i - 1` ولا يغيّر قيمة `i` فتحدث حلقة لا نهائية! يجب زيادتها بمقدار 1 باستخدام `i += 1`.",
      "explanation_en": "`i - 1` doesn't update `i` (infinite loop) and subtracts instead of adding. Use `i += 1`."
    }
  },
  {
    "id": 82,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "",
    "code": "n = 10\nwhile n > 0\n    print(n)\n    n -= 3",
    "expected": "10\n7\n4\n1",
    "answer": {
      "summary": "Line 2 — Syntax error — while n > 0:",
      "details": [
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "while n > 0:"
        }
      ],
      "explanation_ar": "نقص النقطتين `:` في نهاية سطر `while`.",
      "explanation_en": "Missing colon `:` at the end of the `while` statement."
    }
  },
  {
    "id": 83,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "Add the numbers from 1 to 10.",
    "code": "total = 0\nk = 1\nwhile k < 10:\n    total += k\n    k += 1\nprint(total)",
    "expected": "55",
    "answer": {
      "summary": "Line 3 — Logic error — while k <= 10:",
      "details": [
        {
          "line": 3,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "while k <= 10:"
        }
      ],
      "explanation_ar": "الشرط `k < 10` يتوقف عند 9 (المجموع 45). لجمع الأرقام حتى 10 نستخدم `while k <= 10:`.",
      "explanation_en": "`k < 10` stops at 9 (sum 45). Change to `while k <= 10:` to include 10."
    }
  },
  {
    "id": 84,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "",
    "code": "n = 5\nwhile n >= 1:\n    print(n, end=\" \")\nn -= 1",
    "expected": "5 4 3 2 1 ",
    "answer": {
      "summary": "Line 4 — Logic error (Indentation) —     n -= 1",
      "details": [
        {
          "line": 4,
          "errorType": "Logic error (خطأ منطقي - إزاحة)",
          "fixed": "    n -= 1"
        }
      ],
      "explanation_ar": "`n -= 1` خارج الحلقة (بدون إزاحة)، فتعمل الحلقة للأبد على `n = 5`. يجب إدخالها داخل الحلقة.",
      "explanation_en": "`n -= 1` is outside the loop (infinite loop). Indent line 4 inside the `while` body."
    }
  },
  {
    "id": 85,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "Count the digits of x.",
    "code": "x = 4567\ncount = 0\nwhile x > 0:\n    x = x / 10\n    count += 1\nprint(count)",
    "expected": "4",
    "answer": {
      "summary": "Line 4 — Logic error — x = x // 10",
      "details": [
        {
          "line": 4,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "    x = x // 10"
        }
      ],
      "explanation_ar": "القسمة العادية `/` تعطي كسوراً عشرية صغيرة جداً ولا تصل للصفر بسرعة (تعد حوالي 328 خانة!). يجب استخدام القسمة الصحيحة `//`.",
      "explanation_en": "Float division `/` shrinks `x` toward 0 over ~328 steps instead of stripping digits. Use integer division `//`."
    }
  },
  {
    "id": 86,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "",
    "code": "password = \"1234\"\ntries = 0\nwhile tries < 3:\n    tries += 1\nprint(\"Tries:\", Tries)",
    "expected": "Tries: 3",
    "answer": {
      "summary": "Line 5 — Runtime error (NameError) — print(\"Tries:\", tries)",
      "details": [
        {
          "line": 5,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(\"Tries:\", tries)"
        }
      ],
      "explanation_ar": "المتغير اسمه `tries` بحرف `t` صغير، وليس `Tries`.",
      "explanation_en": "Variable name is lowercase `tries`, not `Tries`."
    }
  },
  {
    "id": 87,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "Compute 5! = 1 × 2 × 3 × 4 × 5.",
    "code": "p = 0\ni = 1\nwhile i <= 5:\n    p = p * i\n    i += 1\nprint(p)",
    "expected": "120",
    "answer": {
      "summary": "Line 1 — Logic error — p = 1",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "p = 1"
        }
      ],
      "explanation_ar": "المحايد الضربي هو `1` وليس `0`! البدء بـ `p = 0` يجعل حاصل الضرب دائماً `0`.",
      "explanation_en": "Initialize product accumulator `p = 1`, otherwise `0 * i` stays `0`."
    }
  },
  {
    "id": 88,
    "part": 1,
    "type": "FIX",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "errorsCount": 1,
    "prompt": "",
    "code": "x = 10\nwhile x > 0:\n    x -= 4\n    print(x, end=\" \")\nprint(\"End\"",
    "expected": "6 2 -2 End",
    "answer": {
      "summary": "Line 5 — Syntax error — print(\"End\")",
      "details": [
        {
          "line": 5,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "print(\"End\")"
        }
      ],
      "explanation_ar": "القوس في السطر الأخير غير مغلق (`print(\"End\"`).",
      "explanation_en": "Missing closing parenthesis `)` in line 5."
    }
  },
  {
    "id": 89,
    "part": 1,
    "type": "COMPLETE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "n = 1\nwhile n <= 20:\n    print(n, end=\" \")\n    __________",
    "expected": "1 4 7 10 13 16 19 ",
    "answer": {
      "summary": "n += 3",
      "explanation_ar": "الأرقام تزيد بمقدار 3 في كل مرة (`1, 4, 7, ...`)، لذا نكتب `n += 3`.",
      "explanation_en": "The sequence increases by 3 each step: `n += 3`."
    }
  },
  {
    "id": 90,
    "part": 1,
    "type": "COMPLETE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "x = 1234\ns = 0\nwhile x > 0:\n    s += x % 10\n    __________\nprint(s)",
    "expected": "10",
    "answer": {
      "summary": "x //= 10  (or x = x // 10)",
      "explanation_ar": "لجمع خانات الرقم (1+2+3+4=10)، بعد أخذ آخر خانة بـ `% 10` نحذفها بالقسمة الصحيحة على 10: `x //= 10`.",
      "explanation_en": "Remove the last digit in each iteration using `x //= 10`."
    }
  },
  {
    "id": 91,
    "part": 1,
    "type": "COMPLETE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "n = 50\nsteps = 0\nwhile __________:\n    n = n // 2\n    steps += 1\nprint(steps)",
    "expected": "5",
    "answer": {
      "summary": "n > 1",
      "explanation_ar": "50 -> 25 (1) -> 12 (2) -> 6 (3) -> 3 (4) -> 1 (5)، وتتوقف عند 1، إذاً الشرط هو `n > 1` (لو كانت `n > 0` لكانت 6 خطوات).",
      "explanation_en": "50→25→12→6→3→1 takes 5 steps and stops at 1, so the condition is `n > 1`."
    }
  },
  {
    "id": 92,
    "part": 1,
    "type": "COMPLETE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "total = 0\nn = 1\nwhile True:\n    total += n\n    if total > 20:\n        __________\n    n += 1\nprint(n, total)",
    "expected": "6 21",
    "answer": {
      "summary": "break",
      "explanation_ar": "عندما يتجاوز المجموع 20 (1+2+3+4+5+6 = 21) نخرج من الحلقة فوراً بـ `break` لتبقى `n = 6`.",
      "explanation_en": "Use `break` to exit the infinite `while True` loop once `total > 20`."
    }
  },
  {
    "id": 93,
    "part": 1,
    "type": "COMPLETE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "i = 0\nwhile i < 10:\n    i += 1\n    if i % 2 == 0:\n        __________\n    print(i, end=\" \")",
    "expected": "1 3 5 7 9 ",
    "answer": {
      "summary": "continue",
      "explanation_ar": "عندما يكون `i` زوجياً نتخطى الطباعة وننتقل للتكرار التالي باستخدام `continue` فتُطبع الأعداد الفردية فقط.",
      "explanation_en": "Use `continue` to skip printing even numbers."
    }
  },
  {
    "id": 94,
    "part": 1,
    "type": "CHANGE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "i = 1\nwhile i <= 10:\n    print(i, end=\" \")\n    i += 2",
    "current": "1 3 5 7 9 ",
    "expected": "1 4 7 10 ",
    "answer": {
      "summary": "Line 4:     i += 3",
      "explanation_ar": "الزيادة بمقدار 3 بدلاً من 2 تعطي `1 4 7 10`.",
      "explanation_en": "Change step in line 4 from `i += 2` to `i += 3`."
    }
  },
  {
    "id": 95,
    "part": 1,
    "type": "CHANGE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "n = 5\nwhile n > 0:\n    print(n, end=\" \")\n    n -= 1",
    "current": "5 4 3 2 1 ",
    "expected": "5 4 3 2 1 0 ",
    "answer": {
      "summary": "Line 2: while n >= 0:",
      "explanation_ar": "لتضمين الصفر في العد التنازلي نغيّر `n > 0` إلى `n >= 0`.",
      "explanation_en": "Change `n > 0` to `n >= 0` in line 2 to include `0`."
    }
  },
  {
    "id": 96,
    "part": 1,
    "type": "CHANGE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "x = 1\nwhile x < 50:\n    x = x * 2\nprint(x)",
    "current": "64",
    "expected": "128",
    "answer": {
      "summary": "Line 2: while x < 100:  (or any bound between 65 and 128, e.g. while x <= 64:)",
      "explanation_ar": "للمضاعفة مرة أخرى بعد 64 لتصل إلى 128، نغير شرط التوقف في السطر 2 إلى `while x < 100:` (أو `while x <= 64:`).",
      "explanation_en": "Increase the loop bound in line 2 (e.g. `while x < 100:` or `while x <= 64:`) so `64` doubles once more to `128`."
    }
  },
  {
    "id": 97,
    "part": 1,
    "type": "CHANGE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "count = 0\nn = 100\nwhile n > 10:\n    n = n - 15\n    count += 1\nprint(count)",
    "current": "6",
    "expected": "9",
    "answer": {
      "summary": "Line 4:     n = n - 10",
      "explanation_ar": "بطرح 10 في كل مرة بدلاً من 15: `100→90→80→70→60→50→40→30→20→10`، أي 9 خطوات!",
      "explanation_en": "Change line 4 to `n = n - 10` (takes 9 steps from 100 down to 10)."
    }
  },
  {
    "id": 98,
    "part": 1,
    "type": "CHANGE",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "code": "i = 1\ntotal = 0\nwhile i <= 4:\n    total += i\n    i += 1\nprint(total)",
    "current": "10",
    "expected": "30",
    "answer": {
      "summary": "Line 4:     total += i ** 2  (or Line 3: while i <= 7: -> 28, so i**2 gives 1+4+9+16=30! Also Line 4: total += i * 3)",
      "explanation_ar": "مجموع مربعات 1 إلى 4 (`1 + 4 + 9 + 16 = 30`) بتغيير السطر 4 إلى `total += i ** 2`، أو بضرب المجموع في 3 (`total += i * 3`).",
      "explanation_en": "Change line 4 to `total += i ** 2` (`1+4+9+16 = 30`) or `total += i * 3` (`3+6+9+12 = 30`)."
    }
  },
  {
    "id": 99,
    "part": 1,
    "type": "ORDER",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "lines": [
      "a) while n > 0:",
      "b)     print(n, end=\" \")",
      "c) n = 3",
      "d)     n -= 1",
      "e) print(\"Go\")"
    ],
    "expected": "3 2 1 Go",
    "answer": {
      "summary": "c, a, b, d, e",
      "assembled": "n = 3\nwhile n > 0:\n    print(n, end=\" \")\n    n -= 1\nprint(\"Go\")",
      "explanation_ar": "نبدأ بـ `n = 3`، ثم حلقة `while` وبداخلها الطباعة ثم النقصان، وبعد انتهاء الحلقة نطبع `Go`.",
      "explanation_en": "Initialize `n = 3`, start `while`, print then decrement inside loop, then `print(\"Go\")`."
    }
  },
  {
    "id": 100,
    "part": 1,
    "type": "ORDER",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "prompt": "",
    "lines": [
      "a) print(s)",
      "b) while i <= 3:",
      "c)     s += i",
      "d) i = 1",
      "e)     i += 1",
      "f) s = 0"
    ],
    "expected": "6",
    "answer": {
      "summary": "f, d, b, c, e, a  (or d, f, b, c, e, a)",
      "assembled": "s = 0\ni = 1\nwhile i <= 3:\n    s += i\n    i += 1\nprint(s)",
      "explanation_ar": "نهيئ `s = 0` و `i = 1`، ثم حلقة `while` نضيف فيها `i` إلى `s` ونزيد `i` (مجموع 1+2+3=6)، ثم نطبع `s`.",
      "explanation_en": "Initialize `s = 0` and `i = 1`, accumulate `s += i` and increment `i += 1` inside loop, then print `s`."
    }
  },
  {
    "id": 101,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "Print the numbers from 1 to 5.",
    "code": "for i in range(1, 5):\n    print(i, end=\" \")",
    "expected": "1 2 3 4 5 ",
    "answer": {
      "summary": "Line 1 — Logic error — for i in range(1, 6):",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "for i in range(1, 6):"
        }
      ],
      "explanation_ar": "قيمة النهاية في `range(start, stop)` غير داخلة في النطاق؛ لطباعة حتى 5 يجب كتابة `range(1, 6)`.",
      "explanation_en": "`range(1, 5)` stops at 4. Use `range(1, 6)` to include 5."
    }
  },
  {
    "id": 102,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "",
    "code": "for i in range(5)\n    print(i)",
    "expected": "0\n1\n2\n3\n4",
    "answer": {
      "summary": "Line 1 — Syntax error — for i in range(5):",
      "details": [
        {
          "line": 1,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "for i in range(5):"
        }
      ],
      "explanation_ar": "نقص النقطتين `:` في نهاية سطر `for`.",
      "explanation_en": "Missing colon `:` at the end of the `for` header."
    }
  },
  {
    "id": 103,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "",
    "code": "total = 0\nfor k in range(1, 11):\n    total += k\n    print(total)",
    "expected": "55",
    "answer": {
      "summary": "Line 4 — Logic error (Indentation) — print(total)",
      "details": [
        {
          "line": 4,
          "errorType": "Logic error (خطأ منطقي - إزاحة)",
          "fixed": "print(total)"
        }
      ],
      "explanation_ar": "`print(total)` داخل الحلقة ستطبع المجموع التراكمي 10 مرات! يجب إزالة الإزاحة في السطر 4 لتُطبع النتيجة النهائية فقط.",
      "explanation_en": "Unindent line 4 so `print(total)` runs once after the loop finishes."
    }
  },
  {
    "id": 104,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "Print the even numbers from 2 to 10.",
    "code": "for n in range(2, 11):\n    print(n, end=\" \")",
    "expected": "2 4 6 8 10 ",
    "answer": {
      "summary": "Line 1 — Logic error — for n in range(2, 11, 2):",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "for n in range(2, 11, 2):"
        }
      ],
      "explanation_ar": "يجب إضافة خطوة `2` كمعامل ثالث لدالة `range(2, 11, 2)` لطباعة الأعداد الزوجية فقط.",
      "explanation_en": "Add step `2`: `range(2, 11, 2)`."
    }
  },
  {
    "id": 105,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "",
    "code": "for i in range(5, 0):\n    print(i, end=\" \")",
    "expected": "5 4 3 2 1 ",
    "answer": {
      "summary": "Line 1 — Logic error — for i in range(5, 0, -1):",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "for i in range(5, 0, -1):"
        }
      ],
      "explanation_ar": "العد التنازلي يتطلب خطوة سالبة `-1` في `range(5, 0, -1)`، وإلا تكون الحلقة فارغة.",
      "explanation_en": "Counting down requires a negative step `-1`: `range(5, 0, -1)`."
    }
  },
  {
    "id": 106,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "Count the letter a in the word.",
    "code": "count = 0\nfor ch in \"banana\":\n    if ch == \"a\":\n        count + 1\nprint(count)",
    "expected": "3",
    "answer": {
      "summary": "Line 4 — Logic error — count += 1",
      "details": [
        {
          "line": 4,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "        count += 1"
        }
      ],
      "explanation_ar": "`count + 1` لا تحفظ القيمة الجديدة في `count`؛ يجب كتابة `count += 1`.",
      "explanation_en": "`count + 1` does not update `count`. Use `count += 1`."
    }
  },
  {
    "id": 107,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "",
    "code": "for i in range(1, 6):\n    print(\"3 x\", i, \"=\", 3 * I)",
    "expected": "3 x 1 = 3\n3 x 2 = 6\n3 x 3 = 9\n3 x 4 = 12\n3 x 5 = 15",
    "answer": {
      "summary": "Line 2 — Runtime error (NameError) — print(\"3 x\", i, \"=\", 3 * i)",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "    print(\"3 x\", i, \"=\", 3 * i)"
        }
      ],
      "explanation_ar": "المتغير هو `i` الصغير وليس `I` الكبير (`NameError`).",
      "explanation_en": "Loop variable is lowercase `i`, not uppercase `I`."
    }
  },
  {
    "id": 108,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "",
    "code": "fact = 0\nfor i in range(1, 6):\n    fact *= i\nprint(fact)",
    "expected": "120",
    "answer": {
      "summary": "Line 1 — Logic error — fact = 1",
      "details": [
        {
          "line": 1,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "fact = 1"
        }
      ],
      "explanation_ar": "لحساب المضروب يجب البدء بالمحايد الضربي `fact = 1` وليس `0`.",
      "explanation_en": "Initialize `fact = 1` for multiplication accumulation."
    }
  },
  {
    "id": 109,
    "part": 1,
    "type": "FIX",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "errorsCount": 1,
    "prompt": "",
    "code": "for i in range(1, 4):\n    for j in range(1, 4)\n        print(i * j, end=\" \")\n    print()",
    "expected": "1 2 3 \n2 4 6 \n3 6 9 ",
    "answer": {
      "summary": "Line 2 — Syntax error — for j in range(1, 4):",
      "details": [
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "    for j in range(1, 4):"
        }
      ],
      "explanation_ar": "نقص النقطتين `:` في نهاية سطر `for` الداخلي.",
      "explanation_en": "Missing colon `:` at the end of line 2."
    }
  },
  {
    "id": 110,
    "part": 1,
    "type": "COMPLETE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "__________\n    print(i, end=\" \")",
    "expected": "10 8 6 4 2 ",
    "answer": {
      "summary": "for i in range(10, 0, -2):  (or range(10, 1, -2))",
      "explanation_ar": "حلقة تبدأ من 10 وتنقص بمقدار 2 وتتوقف قبل 0 أو 1: `for i in range(10, 0, -2):`.",
      "explanation_en": "Loop from 10 down to 2 with step -2: `for i in range(10, 0, -2):`."
    }
  },
  {
    "id": 111,
    "part": 1,
    "type": "COMPLETE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "total = 0\nfor i in range(1, 6):\n    __________\nprint(total)",
    "expected": "55",
    "answer": {
      "summary": "total += i * i  (or total += i ** 2)",
      "explanation_ar": "لاحظ أن `1 + 2 + 3 + 4 + 5 = 15` وليس 55! أما مجموع المربعات `1² + 2² + 3² + 4² + 5² = 1 + 4 + 9 + 16 + 25 = 55`! لذا المطلوب `total += i ** 2` (أو `total += i * i`).",
      "explanation_en": "Since `1+2+3+4+5 = 15`, getting `55` from `range(1, 6)` means summing squares: `1+4+9+16+25 = 55`, so `total += i ** 2`."
    }
  },
  {
    "id": 112,
    "part": 1,
    "type": "COMPLETE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "for i in range(1, 4):\n    for j in range(1, 4):\n        print(i * j, end=\" \")\n    __________",
    "expected": "1 2 3 \n2 4 6 \n3 6 9 ",
    "answer": {
      "summary": "print()",
      "explanation_ar": "بعد انتهاء كل صف (الحلقة الداخلية) نحتاج `print()` للنزول لسطر جديد.",
      "explanation_en": "Call `print()` after the inner loop to start a new line per row."
    }
  },
  {
    "id": 113,
    "part": 1,
    "type": "COMPLETE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "for i in range(1, 11):\n    if i == 6:\n        __________\n    print(i, end=\" \")",
    "expected": "1 2 3 4 5 ",
    "answer": {
      "summary": "break",
      "explanation_ar": "إيقاف الحلقة عند `i == 6` باستخدام `break` يطبع من 1 إلى 5 فقط.",
      "explanation_en": "Use `break` to stop the loop as soon as `i == 6`."
    }
  },
  {
    "id": 114,
    "part": 1,
    "type": "COMPLETE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "for i in range(1, 5):\n    print(\"*\" * __________)",
    "expected": "*\n**\n***\n****",
    "answer": {
      "summary": "i",
      "explanation_ar": "في كل سطر نطبع النجمة `*` مكررة بعدد `i` (`1, 2, 3, 4`).",
      "explanation_en": "Repeat `\"*\"` `i` times on each iteration."
    }
  },
  {
    "id": 115,
    "part": 1,
    "type": "COMPLETE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "n = 5\nfor i in range(__________):\n    print(i, end=\" \")",
    "expected": "1 2 3 4 5 ",
    "answer": {
      "summary": "1, n + 1",
      "explanation_ar": "لنبدأ من 1 ونصل إلى `n` (5) شاملةً لها، نكتب `1, n + 1`.",
      "explanation_en": "Pass `1, n + 1` to `range()` to iterate from `1` through `n`."
    }
  },
  {
    "id": 116,
    "part": 1,
    "type": "CHANGE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "for i in range(1, 6):\n    print(i, end=\" \")",
    "current": "1 2 3 4 5 ",
    "expected": "1 3 5 ",
    "answer": {
      "summary": "Line 1: for i in range(1, 6, 2):",
      "explanation_ar": "بإضافة خطوة `2` في `range(1, 6, 2)` نطبع الأعداد الفردية `1 3 5`.",
      "explanation_en": "Add step `2` in line 1: `range(1, 6, 2)`."
    }
  },
  {
    "id": 117,
    "part": 1,
    "type": "CHANGE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "for i in range(3):\n    print(\"Hi\")",
    "current": "Hi\nHi\nHi",
    "expected": "Hi\nHi\nHi\nHi\nHi",
    "answer": {
      "summary": "Line 1: for i in range(5):",
      "explanation_ar": "تغيير `range(3)` إلى `range(5)` يكرر الطباعة 5 مرات بدلاً من 3.",
      "explanation_en": "Change `range(3)` to `range(5)`."
    }
  },
  {
    "id": 118,
    "part": 1,
    "type": "CHANGE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "total = 0\nfor i in range(1, 6):\n    total += i\nprint(total)",
    "current": "15",
    "expected": "9",
    "answer": {
      "summary": "Line 2: for i in range(1, 6, 2):  (1+3+5=9)",
      "explanation_ar": "مجموع الأعداد الفردية من 1 إلى 5 (`1 + 3 + 5 = 9`) بتعديل السطر 2 إلى `for i in range(1, 6, 2):`.",
      "explanation_en": "Change line 2 to `for i in range(1, 6, 2):` (`1 + 3 + 5 = 9`)."
    }
  },
  {
    "id": 119,
    "part": 1,
    "type": "CHANGE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "for i in range(1, 4):\n    print(\"#\" * i)",
    "current": "#\n##\n###",
    "expected": "###\n##\n#",
    "answer": {
      "summary": "Line 1: for i in range(3, 0, -1):  (or Line 2: print(\"#\" * (4 - i)))",
      "explanation_ar": "لعكس المثلث نعد تنازلياً في السطر 1: `for i in range(3, 0, -1):` أو نستخدم `4 - i` في السطر 2.",
      "explanation_en": "Reverse the loop `range(3, 0, -1)` in line 1, or `4 - i` in line 2."
    }
  },
  {
    "id": 120,
    "part": 1,
    "type": "CHANGE",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "code": "for i in range(1, 8):\n    if i % 2 == 0:\n        continue\n    print(i, end=\" \")",
    "current": "1 3 5 7 ",
    "expected": "2 4 6 ",
    "answer": {
      "summary": "Line 2:     if i % 2 != 0:  (or if i % 2 == 1:)",
      "explanation_ar": "بتغيير الشرط في السطر 2 إلى `if i % 2 != 0:` يتخطى الأعداد الفردية ويطبع الزوجية `2 4 6`.",
      "explanation_en": "Change line 2 to `if i % 2 != 0:` (or `== 1`) to skip odd numbers instead."
    }
  },
  {
    "id": 121,
    "part": 1,
    "type": "ORDER",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "lines": [
      "a)     print(total, end=\" \")",
      "b) total = 0",
      "c)     total += i",
      "d) for i in range(1, 4):"
    ],
    "expected": "1 3 6 ",
    "answer": {
      "summary": "b, d, c, a",
      "assembled": "total = 0\nfor i in range(1, 4):\n    total += i\n    print(total, end=\" \")",
      "explanation_ar": "نهيئ `total = 0`، نبدأ `for`، نجمع `i` ثم نطبع المجموع التراكمي في كل دورة (`1 3 6`).",
      "explanation_en": "Initialize `total = 0`, loop `i`, add `i`, and print the running total each iteration."
    }
  },
  {
    "id": 122,
    "part": 1,
    "type": "ORDER",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "prompt": "",
    "lines": [
      "a)     for j in range(1, 3):",
      "b) for i in range(1, 3):",
      "c)         print(i, j)"
    ],
    "expected": "1 1\n1 2\n2 1\n2 2",
    "answer": {
      "summary": "b, a, c",
      "assembled": "for i in range(1, 3):\n    for j in range(1, 3):\n        print(i, j)",
      "explanation_ar": "الحلقة الخارجية `i` أولاً، ثم الداخلية `j` (لأن `i` يثبت عند `1` بينما `j` يتغير `1, 2`)، ثم الطباعة.",
      "explanation_en": "Outer loop `i`, then inner loop `j`, then `print(i, j)`."
    }
  },
  {
    "id": 123,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "Print the last element.",
    "code": "v = [10, 20, 30]\nprint(v[3])",
    "expected": "30",
    "answer": {
      "summary": "Line 2 — Runtime error (IndexError) — print(v[-1])  or  print(v[2])",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "print(v[-1])"
        }
      ],
      "explanation_ar": "القائمة فيها 3 عناصر فهارسها `0, 1, 2`، لذا `v[3]` تسبب `IndexError`. آخر عنصر هو `v[-1]` أو `v[2]`.",
      "explanation_en": "Indices for a 3-element list are `0, 1, 2`. Use `v[-1]` or `v[2]`."
    }
  },
  {
    "id": 124,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "",
    "code": "nums = [3, 1, 2]\nnums.add(4)\nprint(nums)",
    "expected": "[3, 1, 2, 4]",
    "answer": {
      "summary": "Line 2 — Runtime error (AttributeError) — nums.append(4)",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "nums.append(4)"
        }
      ],
      "explanation_ar": "القوائم (`list`) لا تحتوي على دالة `.add()`؛ الدالة الصحيحة لإضافة عنصر في النهاية هي `.append(4)`.",
      "explanation_en": "Lists use `.append(4)`, not `.add(4)`."
    }
  },
  {
    "id": 125,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "",
    "code": "v = [5, 8, 2]\nv = v.sort()\nprint(v)",
    "expected": "[2, 5, 8]",
    "answer": {
      "summary": "Line 2 — Logic error — v.sort()  (or v = sorted(v))",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "v.sort()"
        }
      ],
      "explanation_ar": "دالة `v.sort()` ترتب القائمة في مكانها وتُرجع `None`! لذا إسنادها لـ `v` يمسح القائمة ويجعلها `None`. نكتب `v.sort()` فقط أو `v = sorted(v)`.",
      "explanation_en": "`v.sort()` sorts in-place and returns `None`. Call `v.sort()` without reassignment (or use `v = sorted(v)`)."
    }
  },
  {
    "id": 126,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "",
    "code": "names = [\"Ali\", \"Mona\", \"Omar\"]\nprint(names[1:2])",
    "expected": "['Mona', 'Omar']",
    "answer": {
      "summary": "Line 2 — Logic error — print(names[1:])  (or print(names[1:3]))",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "print(names[1:])"
        }
      ],
      "explanation_ar": "التقطيع `names[1:2]` يتوقف قبل الفهرس 2 فيأخذ `'Mona'` فقط. لتضمين `'Omar'` نستخدم `names[1:]` أو `names[1:3]`.",
      "explanation_en": "`names[1:2]` stops before index 2. Use `names[1:]` or `names[1:3]`."
    }
  },
  {
    "id": 127,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "The list a must not change.",
    "code": "a = [1, 2, 3]\nb = a\nb.append(4)\nprint(a)",
    "expected": "[1, 2, 3]",
    "answer": {
      "summary": "Line 2 — Logic error — b = a.copy()  (or b = a[:])",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "b = a.copy()"
        }
      ],
      "explanation_ar": "`b = a` يجعل المتغيرين يشيران لنفس القائمة في الذاكرة، فأي تعديل على `b` يغير `a`. نستخدم `b = a.copy()` لعمل نسخة مستقلة.",
      "explanation_en": "`b = a` creates an alias to the same list. Use `b = a.copy()` (or `a[:]`)."
    }
  },
  {
    "id": 128,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "",
    "code": "v = [4, 7, 9\nprint(len(v))",
    "expected": "3",
    "answer": {
      "summary": "Line 1 — Syntax error — v = [4, 7, 9]",
      "details": [
        {
          "line": 1,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "v = [4, 7, 9]"
        }
      ],
      "explanation_ar": "القوس المربع `]` في السطر الأول غير مغلق.",
      "explanation_en": "Missing closing bracket `]` in line 1."
    }
  },
  {
    "id": 129,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "Remove the element at index 1.",
    "code": "v = [10, 20, 30, 40]\nv.remove(1)\nprint(v)",
    "expected": "[10, 30, 40]",
    "answer": {
      "summary": "Line 2 — Runtime error (ValueError) — v.pop(1)  (or del v[1])",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "v.pop(1)"
        }
      ],
      "explanation_ar": "دالة `remove(1)` تبحث عن القيمة `1` وليس الفهرس 1 (وترفع `ValueError`). للحذف بالفهرس نستخدم `v.pop(1)` أو `del v[1]`.",
      "explanation_en": "`remove()` deletes by value (`1` is not in `v`, raising ValueError). Use `v.pop(1)` or `del v[1]` to remove by index."
    }
  },
  {
    "id": 130,
    "part": 1,
    "type": "FIX",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "errorsCount": 1,
    "prompt": "Insert 10 at the start of the list.",
    "code": "v = [3, 6, 9]\nv.insert(10, 0)\nprint(v)",
    "expected": "[10, 3, 6, 9]",
    "answer": {
      "summary": "Line 2 — Logic error — v.insert(0, 10)",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "v.insert(0, 10)"
        }
      ],
      "explanation_ar": "دالة `insert(index, value)` تأخذ الفهرس أولاً ثم القيمة؛ `v.insert(10, 0)` تضيف الصفر في النهاية! الصحيح `v.insert(0, 10)`.",
      "explanation_en": "`insert()` takes `(index, value)`. Swap arguments to `v.insert(0, 10)`."
    }
  },
  {
    "id": 131,
    "part": 1,
    "type": "COMPLETE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [2, 4, 6]\n__________\nprint(v)",
    "expected": "[2, 4, 6, 8]",
    "answer": {
      "summary": "v.append(8)",
      "explanation_ar": "لإضافة `8` في نهاية القائمة نستخدم `v.append(8)`.",
      "explanation_en": "Add `8` to the end using `v.append(8)`."
    }
  },
  {
    "id": 132,
    "part": 1,
    "type": "COMPLETE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [5, 3, 8, 1]\n__________\nprint(v)",
    "expected": "[8, 5, 3, 1]",
    "answer": {
      "summary": "v.sort(reverse=True)",
      "explanation_ar": "لترتيب القائمة تنازلياً نستخدم `v.sort(reverse=True)`.",
      "explanation_en": "Sort in descending order with `v.sort(reverse=True)`."
    }
  },
  {
    "id": 133,
    "part": 1,
    "type": "COMPLETE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [10, 20, 30, 40, 50]\nprint(v[__________])",
    "expected": "[50, 40, 30, 20, 10]",
    "answer": {
      "summary": "::-1",
      "explanation_ar": "شريحة العكس في بايثون هي `[::-1]`.",
      "explanation_en": "Reverse slice step is `::-1`."
    }
  },
  {
    "id": 134,
    "part": 1,
    "type": "COMPLETE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [7, 2, 7, 5, 7]\nprint(v.__________(7))",
    "expected": "3",
    "answer": {
      "summary": "count",
      "explanation_ar": "دالة `count(7)` تعد مرات ظهور الرقم `7` في القائمة (3 مرات).",
      "explanation_en": "`v.count(7)` returns how many times `7` appears in `v`."
    }
  },
  {
    "id": 135,
    "part": 1,
    "type": "COMPLETE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "colors = [\"red\", \"green\", \"blue\"]\n__________\nprint(colors)",
    "expected": "['red', 'yellow', 'blue']",
    "answer": {
      "summary": "colors[1] = \"yellow\"",
      "explanation_ar": "نغيّر العنصر عند الفهرس `1` ليصبح `\"yellow\"`.",
      "explanation_en": "Update index 1: `colors[1] = \"yellow\"`."
    }
  },
  {
    "id": 136,
    "part": 1,
    "type": "COMPLETE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [1, 2, 3]\nw = [4, 5]\n__________\nprint(v)",
    "expected": "[1, 2, 3, 4, 5]",
    "answer": {
      "summary": "v.extend(w)  (or v += w)",
      "explanation_ar": "لضم عناصر القائمة `w` إلى نهاية `v` نستخدم `v.extend(w)` أو `v += w`.",
      "explanation_en": "Extend `v` with elements of `w` using `v.extend(w)` (or `v += w`)."
    }
  },
  {
    "id": 137,
    "part": 1,
    "type": "CHANGE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [10, 20, 30, 40, 50]\nprint(v[1:3])",
    "current": "[20, 30]",
    "expected": "[20, 30, 40]",
    "answer": {
      "summary": "Line 2: print(v[1:4])",
      "explanation_ar": "تعديل نهاية الشريحة من 3 إلى 4 يشمل العنصر عند الفهرس 3 (`40`).",
      "explanation_en": "Change slice end to `4`: `print(v[1:4])`."
    }
  },
  {
    "id": 138,
    "part": 1,
    "type": "CHANGE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [4, 1, 3]\nv.sort()\nprint(v)",
    "current": "[1, 3, 4]",
    "expected": "[4, 3, 1]",
    "answer": {
      "summary": "Line 2: v.sort(reverse=True)",
      "explanation_ar": "إضافة `reverse=True` داخل `sort()` ترتب القائمة تنازلياً.",
      "explanation_en": "Pass `reverse=True` to `v.sort(reverse=True)`."
    }
  },
  {
    "id": 139,
    "part": 1,
    "type": "CHANGE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [1, 2, 3, 4, 5, 6]\nprint(v[::2])",
    "current": "[1, 3, 5]",
    "expected": "[2, 4, 6]",
    "answer": {
      "summary": "Line 2: print(v[1::2])",
      "explanation_ar": "البدء من الفهرس `1` بدلاً من `0` بخطوة 2 يعطي العناصر الزوجية `[2, 4, 6]`.",
      "explanation_en": "Start the slice at index `1`: `v[1::2]`."
    }
  },
  {
    "id": 140,
    "part": 1,
    "type": "CHANGE",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "code": "v = [5, 6, 7]\nx = v.pop()\nprint(x, v)",
    "current": "7 [5, 6]",
    "expected": "5 [6, 7]",
    "answer": {
      "summary": "Line 2: x = v.pop(0)",
      "explanation_ar": "`v.pop()` تحذف آخر عنصر؛ بتمرير الفهرس `0` (`v.pop(0)`) تحذف أول عنصر (`5`).",
      "explanation_en": "Pass index `0` to `v.pop(0)` to remove and return the first item."
    }
  },
  {
    "id": 141,
    "part": 1,
    "type": "ORDER",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "lines": [
      "a) v.append(6)",
      "b) print(v[-1])",
      "c) v.sort()",
      "d) v = [9, 4]"
    ],
    "expected": "9",
    "answer": {
      "summary": "d, a, c, b  (or d, c, a, b)",
      "assembled": "v = [9, 4]\nv.append(6)\nv.sort()\nprint(v[-1])",
      "explanation_ar": "ننشئ القائمة `[9, 4]`، نضيف `6`، نرتبها `[4, 6, 9]`، ثم نطبع آخر عنصر `9`.",
      "explanation_en": "Create `v`, append `6`, sort, and print `v[-1]` (`9`)."
    }
  },
  {
    "id": 142,
    "part": 1,
    "type": "ORDER",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "prompt": "",
    "lines": [
      "a) w = v.copy()",
      "b) print(v, w)",
      "c) v = [2, 5]",
      "d) w.append(8)"
    ],
    "expected": "[2, 5] [2, 5, 8]",
    "answer": {
      "summary": "c, a, d, b",
      "assembled": "v = [2, 5]\nw = v.copy()\nw.append(8)\nprint(v, w)",
      "explanation_ar": "نعرّف `v`، ننسخها إلى `w`، نضيف `8` إلى `w` فقط، ثم نطبع الاثنتين.",
      "explanation_en": "Create `v`, copy to `w`, append `8` to `w`, then print both."
    }
  },
  {
    "id": 143,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "",
    "code": "v = [4, 8, 6]\ntotal = 0\nfor x in v:\n    total += v\nprint(total)",
    "expected": "18",
    "answer": {
      "summary": "Line 4 — Runtime error (TypeError) — total += x",
      "details": [
        {
          "line": 4,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "    total += x"
        }
      ],
      "explanation_ar": "لا يمكن جمع قائمة `v` مع رقم `0`؛ يجب جمع العنصر `x` (`total += x`).",
      "explanation_en": "Add the loop item `x`, not the list `v`: `total += x`."
    }
  },
  {
    "id": 144,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "",
    "code": "marks = [70, 80, 90]\navg = sum(marks) / 2\nprint(avg)",
    "expected": "80.0",
    "answer": {
      "summary": "Line 2 — Logic error — avg = sum(marks) / len(marks)  (or / 3)",
      "details": [
        {
          "line": 2,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "avg = sum(marks) / len(marks)"
        }
      ],
      "explanation_ar": "عدد الدرجات 3 وليس 2؛ نستخدم `len(marks)` (أو `3`) لحساب المتوسط الصحيح.",
      "explanation_en": "Divide by `len(marks)` (3), not 2."
    }
  },
  {
    "id": 145,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "",
    "code": "v = [3, 9, 2, 7]\nbig = [x for x in v if x > 5\nprint(big)",
    "expected": "[9, 7]",
    "answer": {
      "summary": "Line 2 — Syntax error — big = [x for x in v if x > 5]",
      "details": [
        {
          "line": 2,
          "errorType": "Syntax error (خطأ نحوي)",
          "fixed": "big = [x for x in v if x > 5]"
        }
      ],
      "explanation_ar": "قوس القائمة `]` في نهاية السطر 2 غير مغلق.",
      "explanation_en": "Missing closing bracket `]` in line 2."
    }
  },
  {
    "id": 146,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "",
    "code": "names = [\"Ali\", \"Sara\"]\nages = [20, 22]\nfor n, a in zip(names):\n    print(n, a)",
    "expected": "Ali 20\nSara 22",
    "answer": {
      "summary": "Line 3 — Runtime error (ValueError) — for n, a in zip(names, ages):",
      "details": [
        {
          "line": 3,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "for n, a in zip(names, ages):"
        }
      ],
      "explanation_ar": "`zip` استقبلت قائمة واحدة فقط (`names`) بينما نفك ثنائيات `n, a`. يجب تمرير القائمتين: `zip(names, ages)`.",
      "explanation_en": "Pass both lists to `zip(names, ages)`."
    }
  },
  {
    "id": 147,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "",
    "code": "v = [5, 3, 8]\nfor i in range(len(v)):\n    print(i, v[i + 1])",
    "expected": "0 5\n1 3\n2 8",
    "answer": {
      "summary": "Line 3 — Runtime error (IndexError) — print(i, v[i])",
      "details": [
        {
          "line": 3,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "    print(i, v[i])"
        }
      ],
      "explanation_ar": "استخدام `v[i + 1]` يتخطى العنصر الأول ويرفع `IndexError` عند آخر فهرس. الصحيح `v[i]`.",
      "explanation_en": "`v[i + 1]` skips index 0 and raises `IndexError` at the end. Use `v[i]`."
    }
  },
  {
    "id": 148,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "Find the largest value without using max().",
    "code": "v = [4, 9, 2, 7]\nm = 0\nfor x in v:\n    if x < m:\n        m = x\nprint(m)",
    "expected": "9",
    "answer": {
      "summary": "Line 4 — Logic error — if x > m:",
      "details": [
        {
          "line": 4,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "    if x > m:"
        }
      ],
      "explanation_ar": "الشرط `x < m` يبحث عن الأصغر وليس الأكبر (ويبقي `m = 0`). الصحيح `if x > m:` (والأفضل تهيئة `m = v[0]` عموماً).",
      "explanation_en": "Change `if x < m:` to `if x > m:` to find the maximum."
    }
  },
  {
    "id": 149,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "",
    "code": "v = [1, 2, 3, 4]\nsq = [x ** 2 for v in v]\nprint(sq)",
    "expected": "[1, 4, 9, 16]",
    "answer": {
      "summary": "Line 2 — Runtime error (NameError) — sq = [x ** 2 for x in v]",
      "details": [
        {
          "line": 2,
          "errorType": "Runtime error (خطأ وقت التشغيل)",
          "fixed": "sq = [x ** 2 for x in v]"
        }
      ],
      "explanation_ar": "متغير الحلقة في list comprehension كُتب `v` بدلاً من `x`، فيعطي `NameError: name 'x' is not defined`. الصحيح `for x in v`.",
      "explanation_en": "The comprehension loop variable should be `x`, not `v`: `[x ** 2 for x in v]`."
    }
  },
  {
    "id": 150,
    "part": 1,
    "type": "FIX",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "errorsCount": 1,
    "prompt": "Count the even numbers.",
    "code": "v = [2, 7, 4, 9, 6]\ncount = 0\nfor x in v:\n    if x % 2 == 0:\n        count = 1\nprint(count)",
    "expected": "3",
    "answer": {
      "summary": "Line 5 — Logic error — count += 1",
      "details": [
        {
          "line": 5,
          "errorType": "Logic error (خطأ منطقي)",
          "fixed": "        count += 1"
        }
      ],
      "explanation_ar": "`count = 1` تعيد ضبط العداد على 1 في كل مرة! يجب الزيادة بمقدار 1 باستخدام `count += 1`.",
      "explanation_en": "`count = 1` resets `count` instead of incrementing it. Use `count += 1`."
    }
  },
  {
    "id": 151,
    "part": 1,
    "type": "COMPLETE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "v = [3, 8, 5]\ntotal = 0\nfor x in v:\n    __________\nprint(total)",
    "expected": "16",
    "answer": {
      "summary": "total += x",
      "explanation_ar": "نجمع كل عنصر `x` في `total` باستخدام `total += x`.",
      "explanation_en": "Accumulate each element using `total += x`."
    }
  },
  {
    "id": 152,
    "part": 1,
    "type": "COMPLETE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "v = [1, 2, 3, 4, 5]\nevens = __________\nprint(evens)",
    "expected": "[2, 4]",
    "answer": {
      "summary": "[x for x in v if x % 2 == 0]",
      "explanation_ar": "نستخدم list comprehension لتصفية الأعداد الزوجية من `v`.",
      "explanation_en": "Use a list comprehension filtering even numbers: `[x for x in v if x % 2 == 0]`."
    }
  },
  {
    "id": 153,
    "part": 1,
    "type": "COMPLETE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "temps = [21, 25, 19]\nfor i, t in __________:\n    print(i, t)",
    "expected": "0 21\n1 25\n2 19",
    "answer": {
      "summary": "enumerate(temps)",
      "explanation_ar": "دالة `enumerate(temps)` تعطينا الفهرس `i` مع القيمة `t` في كل دورة.",
      "explanation_en": "`enumerate(temps)` yields `(index, value)` pairs."
    }
  },
  {
    "id": 154,
    "part": 1,
    "type": "COMPLETE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "prices = [10, 20, 30]\nnew = [p * __________ for p in prices]\nprint(new)",
    "expected": "[20, 40, 60]",
    "answer": {
      "summary": "2",
      "explanation_ar": "كل عنصر تضاعف (ضُرب في `2`).",
      "explanation_en": "Each price is multiplied by `2`."
    }
  },
  {
    "id": 155,
    "part": 1,
    "type": "COMPLETE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "v = [4, 2, 6]\nprint(sum(v) / __________)",
    "expected": "4.0",
    "answer": {
      "summary": "len(v)",
      "explanation_ar": "لحساب المتوسط نقسم المجموع `sum(v)` على عدد العناصر `len(v)`.",
      "explanation_en": "Divide `sum(v)` by `len(v)` to compute the average."
    }
  },
  {
    "id": 156,
    "part": 1,
    "type": "COMPLETE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "a = [1, 2, 3]\nb = [10, 20, 30]\nc = [x + y for x, y in __________]\nprint(c)",
    "expected": "[11, 22, 33]",
    "answer": {
      "summary": "zip(a, b)",
      "explanation_ar": "نستخدم `zip(a, b)` للجمع المتناظر لعناصر القائمتين معاً.",
      "explanation_en": "Pair corresponding elements from `a` and `b` using `zip(a, b)`."
    }
  },
  {
    "id": 157,
    "part": 1,
    "type": "CHANGE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "v = [3, 6, 9, 12]\nprint([x // 3 for x in v])",
    "current": "[1, 2, 3, 4]",
    "expected": "[6, 12, 18, 24]",
    "answer": {
      "summary": "Line 2: print([x * 2 for x in v])",
      "explanation_ar": "تغيير `x // 3` إلى `x * 2` يضاعف كل عنصر في القائمة `[3, 6, 9, 12]` لتصبح `[6, 12, 18, 24]`.",
      "explanation_en": "Replace `x // 3` with `x * 2` in line 2."
    }
  },
  {
    "id": 158,
    "part": 1,
    "type": "CHANGE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "v = [5, 12, 7, 20]\nprint([x for x in v if x > 10])",
    "current": "[12, 20]",
    "expected": "[5, 7]",
    "answer": {
      "summary": "Line 2: print([x for x in v if x < 10])  (or <= 10)",
      "explanation_ar": "بتغيير `x > 10` إلى `x < 10` نختار الأعداد الأصغر من 10 وهي `[5, 7]`.",
      "explanation_en": "Change `x > 10` to `x < 10` in line 2."
    }
  },
  {
    "id": 159,
    "part": 1,
    "type": "CHANGE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "v = [8, 3, 5]\nprint(max(v))",
    "current": "8",
    "expected": "3",
    "answer": {
      "summary": "Line 2: print(min(v))",
      "explanation_ar": "تغيير `max(v)` إلى `min(v)` يعطي أصغر قيمة (`3`).",
      "explanation_en": "Replace `max(v)` with `min(v)`."
    }
  },
  {
    "id": 160,
    "part": 1,
    "type": "CHANGE",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "code": "names = [\"A\", \"B\", \"C\"]\nfor i, n in enumerate(names):\n    print(i, n)",
    "current": "0 A\n1 B\n2 C",
    "expected": "1 A\n2 B\n3 C",
    "answer": {
      "summary": "Line 2: for i, n in enumerate(names, 1):  (or Line 3: print(i + 1, n))",
      "explanation_ar": "تمرير `start=1` لدالة `enumerate(names, 1)` يبدأ الترقيم من 1 بدلاً من 0 (أو نطبع `i + 1` في السطر 3).",
      "explanation_en": "Pass `1` as start to `enumerate(names, 1)` in line 2 (or `i + 1` in line 3)."
    }
  },
  {
    "id": 161,
    "part": 1,
    "type": "ORDER",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "lines": [
      "a) total = 0",
      "b)     total += x",
      "c) for x in v:",
      "d) v = [4, 8, 6]",
      "e) print(total / len(v))"
    ],
    "expected": "6.0",
    "answer": {
      "summary": "d, a, c, b, e  (or a, d, c, b, e)",
      "assembled": "v = [4, 8, 6]\ntotal = 0\nfor x in v:\n    total += x\nprint(total / len(v))",
      "explanation_ar": "نعرّف القائمة `v` والمجموع `total = 0`، نجمع العناصر في حلقة `for`، ثم نطبع المتوسط `18 / 3 = 6.0`.",
      "explanation_en": "Define `v` and `total = 0`, sum items with `for`, then print `total / len(v)`."
    }
  },
  {
    "id": 162,
    "part": 1,
    "type": "ORDER",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "prompt": "",
    "lines": [
      "a) v = [5, 1, 4]",
      "b) print(w)",
      "c) w = [x * 10 for x in v]",
      "d) w.sort()"
    ],
    "expected": "[10, 40, 50]",
    "answer": {
      "summary": "a, c, d, b",
      "assembled": "v = [5, 1, 4]\nw = [x * 10 for x in v]\nw.sort()\nprint(w)",
      "explanation_ar": "نعرف `v`، نبني `w` بضرب كل عنصر في 10 (`[50, 10, 40]`)، نرتب `w`، ثم نطبعها.",
      "explanation_en": "Define `v`, build `w` via comprehension, sort `w`, then print `w`."
    }
  },
  {
    "id": 163,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "A program is:",
    "question_ar": "البرنامج هو:",
    "code": "",
    "options": {
      "A": "A type of operating system only",
      "B": "A piece of computer hardware",
      "C": "A file that stores pictures",
      "D": "A set of instructions that tells the computer what to do"
    },
    "correct": "D",
    "explanation_ar": "البرنامج هو مجموعة من التعليمات والأوامر التي تخبر الحاسوب بما يجب فعله.",
    "explanation_en": "A program is a set of instructions telling the computer what tasks to perform."
  },
  {
    "id": 164,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Which part of the computer executes program instructions?",
    "question_ar": "أي جزء في الحاسوب ينفذ تعليمات البرنامج؟",
    "code": "",
    "options": {
      "A": "CPU",
      "B": "Hard disk",
      "C": "Keyboard",
      "D": "Monitor"
    },
    "correct": "A",
    "explanation_ar": "وحدة المعالجة المركزية (CPU) هي الجزء المسؤول عن تنفيذ تعليمات البرامج.",
    "explanation_en": "The Central Processing Unit (CPU) fetches and executes instructions."
  },
  {
    "id": 165,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Machine language is written using:",
    "question_ar": "تُكتب لغة الآلة باستخدام:",
    "code": "",
    "options": {
      "A": "Arabic letters",
      "B": "0s and 1s",
      "C": "English words",
      "D": "Flowchart symbols"
    },
    "correct": "B",
    "explanation_ar": "لغة الآلة (Machine language) تُكتب بالنظام الثنائي: أصفار وآحاد (0s and 1s).",
    "explanation_en": "Machine language consists of binary instructions (0s and 1s)."
  },
  {
    "id": 166,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Which of these is a high-level programming language?",
    "question_ar": "أي مما يلي لغة برمجة عالية المستوى؟",
    "code": "",
    "options": {
      "A": "Python",
      "B": "Machine code",
      "C": "Assembly",
      "D": "Binary"
    },
    "correct": "A",
    "explanation_ar": "بايثون (Python) لغة برمجة عالية المستوى قريبة من لغة البشر.",
    "explanation_en": "Python is a high-level language; Assembly and Machine code/Binary are low-level."
  },
  {
    "id": 167,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Assembly language uses short words such as ADD and MOV called:",
    "question_ar": "تستخدم لغة التجميع كلمات قصيرة مثل ADD و MOV تُسمى:",
    "code": "",
    "options": {
      "A": "Variables",
      "B": "Mnemonics",
      "C": "Comments",
      "D": "Flowcharts"
    },
    "correct": "B",
    "explanation_ar": "تُسمى الاختصارات الرمزية مثل `ADD` و `MOV` في لغة التجميع Mnemonics.",
    "explanation_en": "Short symbolic instruction names in Assembly are called mnemonics."
  },
  {
    "id": 168,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "The program that translates assembly language into machine code is the:",
    "question_ar": "البرنامج الذي يترجم لغة التجميع إلى لغة الآلة هو:",
    "code": "",
    "options": {
      "A": "Interpreter",
      "B": "Editor",
      "C": "Compiler",
      "D": "Assembler"
    },
    "correct": "D",
    "explanation_ar": "المُجمّع (Assembler) هو الذي يترجم لغة التجميع (Assembly) إلى لغة الآلة.",
    "explanation_en": "An Assembler translates assembly language into machine code."
  },
  {
    "id": 169,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "A compiler:",
    "question_ar": "المترجم الكلي (Compiler):",
    "code": "",
    "options": {
      "A": "Translates and runs one line at a time",
      "B": "Only checks spelling in comments",
      "C": "Translates the whole program into an executable file before running",
      "D": "Converts machine code into Python"
    },
    "correct": "C",
    "explanation_ar": "المترجم الكلي (Compiler) يترجم البرنامج بالكامل إلى ملف تنفيذي قبل التشغيل.",
    "explanation_en": "A compiler translates the entire source program into machine code/executable before execution."
  },
  {
    "id": 170,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Python is mainly run by:",
    "question_ar": "تُشغَّل لغة بايثون أساسًا بواسطة:",
    "code": "",
    "options": {
      "A": "A spreadsheet",
      "B": "An assembler",
      "C": "An interpreter",
      "D": "A linker only"
    },
    "correct": "C",
    "explanation_ar": "بايثون لغة مفسَّرة تُشغل أساساً بواسطة المفسّر (Interpreter).",
    "explanation_en": "Python programs are executed by the Python interpreter."
  },
  {
    "id": 171,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "An algorithm is:",
    "question_ar": "الخوارزمية هي:",
    "code": "",
    "options": {
      "A": "A finite, ordered set of clear steps to solve a problem",
      "B": "A hardware device",
      "C": "A type of computer virus",
      "D": "A programming language"
    },
    "correct": "A",
    "explanation_ar": "الخوارزمية هي مجموعة محدودة ومرتبة من الخطوات الواضحة لحل مشكلة.",
    "explanation_en": "An algorithm is a finite, ordered sequence of unambiguous steps to solve a problem."
  },
  {
    "id": 172,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Which is NOT a property of a good algorithm?",
    "question_ar": "أي مما يلي ليس من صفات الخوارزمية الجيدة؟",
    "code": "",
    "options": {
      "A": "Each step is clear",
      "B": "It has a defined order",
      "C": "It produces an output",
      "D": "It may run forever"
    },
    "correct": "D",
    "explanation_ar": "الخوارزمية الجيدة يجب أن تتوقف وتنتهي بعد عدد محدود من الخطوات (لا تعمل للأبد).",
    "explanation_en": "A good algorithm must terminate (finiteness), so running forever is NOT a property of a good algorithm."
  },
  {
    "id": 173,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Pseudocode is:",
    "question_ar": "الكود الزائف (Pseudocode) هو:",
    "code": "",
    "options": {
      "A": "A Python error message",
      "B": "Code that the CPU runs directly",
      "C": "An informal, English-like description of an algorithm",
      "D": "A kind of flowchart symbol"
    },
    "correct": "C",
    "explanation_ar": "الكود الزائف هو وصف غير رسمي للخوارزمية بأسلوب شبيه باللغة الإنجليزية.",
    "explanation_en": "Pseudocode is an informal, human-readable English-like description of an algorithm."
  },
  {
    "id": 174,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "In a flowchart, the oval (terminal) symbol means:",
    "question_ar": "في خريطة التدفق، الشكل البيضاوي يعني:",
    "code": "",
    "options": {
      "A": "Input / Output",
      "B": "Process",
      "C": "Decision",
      "D": "Start or End"
    },
    "correct": "D",
    "explanation_ar": "الشكل البيضاوي (Terminal) يمثل البداية أو النهاية (Start / End).",
    "explanation_en": "The oval (terminal) symbol represents Start or End."
  },
  {
    "id": 175,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "In a flowchart, the diamond symbol means:",
    "question_ar": "في خريطة التدفق، شكل المعيّن يعني:",
    "code": "",
    "options": {
      "A": "Calculation",
      "B": "Decision (Yes / No)",
      "C": "Start or End",
      "D": "Printing"
    },
    "correct": "B",
    "explanation_ar": "شكل المعين (Diamond) يمثل اتخاذ قرار / شرط (نعم / لا).",
    "explanation_en": "The diamond symbol represents a Decision (Yes / No)."
  },
  {
    "id": 176,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "In a flowchart, reading a value from the user is drawn as a:",
    "question_ar": "في خريطة التدفق، قراءة قيمة من المستخدم تُرسم على شكل:",
    "code": "",
    "options": {
      "A": "Diamond",
      "B": "Parallelogram",
      "C": "Oval",
      "D": "Circle"
    },
    "correct": "B",
    "explanation_ar": "عمليات الإدخال والإخراج (Input / Output) تُرسم بشكل متوازي أضلاع (Parallelogram).",
    "explanation_en": "Input/Output operations use a Parallelogram."
  },
  {
    "id": 177,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Flow lines (arrows) in a flowchart show:",
    "question_ar": "خطوط التدفق (الأسهم) في خريطة التدفق توضح:",
    "code": "",
    "options": {
      "A": "The size of the data",
      "B": "Where errors happen",
      "C": "The order in which steps are executed",
      "D": "The type of variables"
    },
    "correct": "C",
    "explanation_ar": "الأسهم تحدد اتجاه سير البرنامج وترتيب تنفيذ الخطوات.",
    "explanation_en": "Arrows show the execution order/flow between steps."
  },
  {
    "id": 178,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "An error that stops Python from running the program at all (e.g. a missing bracket) is a:",
    "question_ar": "الخطأ الذي يمنع بايثون من تشغيل البرنامج أصلاً (مثل قوس ناقص) هو:",
    "code": "",
    "options": {
      "A": "Syntax error",
      "B": "Runtime error",
      "C": "Logic error",
      "D": "Hardware error"
    },
    "correct": "A",
    "explanation_ar": "الأخطاء النحوية (Syntax error) تمنع المفسّر من بدء تشغيل البرنامج أصلاً.",
    "explanation_en": "A syntax error violates language grammar and prevents the program from running."
  },
  {
    "id": 179,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "A program runs to the end but gives a wrong answer. This is a:",
    "question_ar": "برنامج يعمل حتى النهاية لكنه يعطي نتيجة خاطئة. هذا خطأ:",
    "code": "",
    "options": {
      "A": "Runtime error",
      "B": "Syntax error",
      "C": "Logic error",
      "D": "No error"
    },
    "correct": "C",
    "explanation_ar": "الخطأ المنطقي (Logic error) لا يوقف البرنامج لكنه ينتج مخرجات غير صحيحة.",
    "explanation_en": "A logic error causes incorrect results without crashing."
  },
  {
    "id": 180,
    "part": 2,
    "type": "MCQ",
    "topic": "intro_prog",
    "topicLabel": "Introduction to Programming (L1)",
    "question_en": "Dividing a number by zero while the program is running causes a:",
    "question_ar": "القسمة على صفر أثناء تشغيل البرنامج تسبب:",
    "code": "",
    "options": {
      "A": "Logic error",
      "B": "Runtime error",
      "C": "Compiler error",
      "D": "Syntax error"
    },
    "correct": "B",
    "explanation_ar": "القسمة على صفر تحدث أثناء التشغيل وتوقف البرنامج (`ZeroDivisionError`)، أي خطأ وقت التشغيل (Runtime error).",
    "explanation_en": "Division by zero occurs during execution (`ZeroDivisionError`), which is a runtime error."
  },
  {
    "id": 181,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"Hello\", \"Python\")",
    "options": {
      "A": "HelloPython",
      "B": "Hello,Python",
      "C": "Hello\\nPython",
      "D": "Hello Python"
    },
    "correct": "D",
    "explanation_ar": "دالة `print` تضع مسافة كفاصل افتراضي بين الوسائط، فتطبع `Hello Python`.",
    "explanation_en": "`print()` separates multiple arguments with a space by default."
  },
  {
    "id": 182,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"A\", \"B\", \"C\", sep=\"-\")",
    "options": {
      "A": "A-B-C",
      "B": "A B C",
      "C": "-A-B-C-",
      "D": "A-B-C-"
    },
    "correct": "A",
    "explanation_ar": "المعامل `sep=\"-\"` يضع الشرطة بين العناصر فقط (لا يضعها في البداية أو النهاية): `A-B-C`.",
    "explanation_en": "`sep=\"-\"` places `-` only between arguments: `A-B-C`."
  },
  {
    "id": 183,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"Hi\", end=\"!\")\nprint(\"Bye\")",
    "options": {
      "A": "Hi | !Bye",
      "B": "Hi!Bye",
      "C": "Hi! Bye",
      "D": "Hi! | Bye"
    },
    "correct": "B",
    "explanation_ar": "`end=\"!\"` يطبع علامة تعجب بدلاً من سطر جديد، ثم تلتصق بها `Bye` مباشرة: `Hi!Bye`.",
    "explanation_en": "`end=\"!\"` replaces the newline with `!`, so `Bye` prints immediately after: `Hi!Bye`."
  },
  {
    "id": 184,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"ab\" * 3)",
    "options": {
      "A": "TypeError",
      "B": "ab3",
      "C": "ababab",
      "D": "ab ab ab"
    },
    "correct": "C",
    "explanation_ar": "ضرب النص `\"ab\"` في 3 يكرره 3 مرات ملتصقة: `ababab`.",
    "explanation_en": "String repetition `\"ab\" * 3` produces `ababab`."
  },
  {
    "id": 185,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"Py\" + \"thon\")",
    "options": {
      "A": "TypeError",
      "B": "Python",
      "C": "Py+thon",
      "D": "Py thon"
    },
    "correct": "B",
    "explanation_ar": "علامة `+` بين نصين تدمجهما بدون مسافات: `Python`.",
    "explanation_en": "Concatenating two strings with `+` joins them directly: `Python`."
  },
  {
    "id": 186,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"5\" + \"5\")",
    "options": {
      "A": "5 5",
      "B": "TypeError",
      "C": "55",
      "D": "10"
    },
    "correct": "C",
    "explanation_ar": "كلاهما نص (`str`)، لذا `+` تدمجهما كنص لتنتج `55` وليس `10`.",
    "explanation_en": "Both are strings, so `+` concatenates them to `55`."
  },
  {
    "id": 187,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"Age: \" + 20)",
    "options": {
      "A": "TypeError",
      "B": "SyntaxError",
      "C": "Age: 20.0",
      "D": "Age: 20"
    },
    "correct": "A",
    "explanation_ar": "لا يمكن دمج `str` مع `int` باستخدام `+`، فيحدث `TypeError`.",
    "explanation_en": "Cannot concatenate `str` and `int` with `+`; raises `TypeError`."
  },
  {
    "id": 188,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"Line1\\nLine2\")",
    "options": {
      "A": "Line1 Line2",
      "B": "Line1nLine2",
      "C": "Line1\\nLine2",
      "D": "Line1 | Line2"
    },
    "correct": "D",
    "explanation_ar": "`\\n` تعني سطر جديد، والرمز `|` في الاختيارات يمثل سطراً جديداً كما هو موضح في تعليمات الجزء الثاني.",
    "explanation_en": "`\\n` creates a newline; `|` denotes a newline in the options (`Line1 | Line2`)."
  },
  {
    "id": 189,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"Hi\\\\there\")",
    "options": {
      "A": "SyntaxError",
      "B": "Hi\\there",
      "C": "Hi | there",
      "D": "Hi\\\\there"
    },
    "correct": "B",
    "explanation_ar": "`\\\\` تطبع شرطة مائلة واحدة `\\` (تهريب الشرطة المائلة)، فتطبع `Hi\\there`.",
    "explanation_en": "`\\\\` is an escaped backslash, printing a single `\\`: `Hi\\there`."
  },
  {
    "id": 190,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print('She said \"Yes\"')",
    "options": {
      "A": "She said \"Yes\"",
      "B": "SyntaxError",
      "C": "She said Yes",
      "D": "She said 'Yes'"
    },
    "correct": "A",
    "explanation_ar": "النص محاط بعلامات مفردة `'...'`، لذا تطبع العلامات المزدوجة بالداخل كما هي.",
    "explanation_en": "Single-quoted string preserves inner double quotes."
  },
  {
    "id": 191,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 3\nprint(f\"x = {x * 2}\")",
    "options": {
      "A": "x = 3 * 2",
      "B": "x = {x * 2}",
      "C": "x = 6",
      "D": "x = 32"
    },
    "correct": "C",
    "explanation_ar": "في f-string يتم تقييم التعبير داخل `{x * 2}` ليصبح `6`.",
    "explanation_en": "The f-string evaluates `x * 2` to `6`, outputting `x = 6`."
  },
  {
    "id": 192,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = 2.5\nprint(f\"{v:.2f}\")",
    "options": {
      "A": "3",
      "B": "2.5",
      "C": "2.50",
      "D": "2.500"
    },
    "correct": "C",
    "explanation_ar": "`:.2f` تنسق الرقم برقمين عشريين دائماً، فتطبع `2.50`.",
    "explanation_en": "`:.2f` formats to 2 fixed decimal places: `2.50`."
  },
  {
    "id": 193,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(f\"[{7:>3}]\")",
    "options": {
      "A": "[007]",
      "B": "[  7]",
      "C": "[7  ]",
      "D": "[7]"
    },
    "correct": "B",
    "explanation_ar": "`>3` تحاذي لليمين في عرض 3 خانات مع ملء اليسار بمسافتين: `[  7]`.",
    "explanation_en": "`>3` right-aligns `7` in a 3-char field padded with spaces: `[  7]`."
  },
  {
    "id": 194,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(f\"[{'ok':^6}]\")",
    "options": {
      "A": "[   ok]",
      "B": "[  ok  ]",
      "C": "[ok   ]",
      "D": "[ok]"
    },
    "correct": "B",
    "explanation_ar": "`^6` توسط `'ok'` (حرفين) في عرض 6 خانات بمسافتين يميناً ومسافتين يساراً: `[  ok  ]`.",
    "explanation_en": "`^6` centers `'ok'` in 6 characters (2 spaces on each side): `[  ok  ]`."
  },
  {
    "id": 195,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"Total:\", 4 + 5)",
    "options": {
      "A": "Total: 45",
      "B": "Total: 9",
      "C": "Total: 4 + 5",
      "D": "Total:9"
    },
    "correct": "B",
    "explanation_ar": "تحسب `4 + 5` أولاً (`9`) ثم تُطبع بعد `Total:` بمسافة فاصلة: `Total: 9`.",
    "explanation_en": "`4 + 5` evaluates to `9`, printed with a space after `Total:`."
  },
  {
    "id": 196,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(\"=\" * 5)",
    "options": {
      "A": "5",
      "B": "=====",
      "C": "=*5",
      "D": "= 5"
    },
    "correct": "B",
    "explanation_ar": "تكرار علامة `=` 5 مرات يعطي `=====`.",
    "explanation_en": "Repeating `\"=\"` 5 times gives `=====`."
  },
  {
    "id": 197,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "Which line prints the text Hello without moving to a new line after it?",
    "question_ar": "أي سطر يطبع كلمة Hello دون الانتقال إلى سطر جديد بعدها؟",
    "code": "",
    "options": {
      "A": "print(\"Hello\", new=\"\")",
      "B": "print(\"Hello\", end=\"\")",
      "C": "print(\"Hello\", sep=\"\")",
      "D": "print(\"Hello\\n\")"
    },
    "correct": "B",
    "explanation_ar": "المعامل `end=\"\"` يمنع الانتقال لسطر جديد بعد الطباعة.",
    "explanation_en": "Setting `end=\"\"` suppresses the trailing newline."
  },
  {
    "id": 198,
    "part": 2,
    "type": "MCQ",
    "topic": "print_strings",
    "topicLabel": "print() and Strings (L2, Lab 1)",
    "question_en": "Which symbol starts a comment in Python?",
    "question_ar": "أي رمز يبدأ تعليقًا في بايثون؟",
    "code": "",
    "options": {
      "A": "/*",
      "B": "#",
      "C": "//",
      "D": "--"
    },
    "correct": "B",
    "explanation_ar": "التعليقات في بايثون تبدأ برمز `#`.",
    "explanation_en": "Python single-line comments start with `#`."
  },
  {
    "id": 199,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "Which variable name is valid in Python?",
    "question_ar": "أي اسم متغير صحيح في بايثون؟",
    "code": "",
    "options": {
      "A": "class",
      "B": "student_name",
      "C": "2name",
      "D": "student name"
    },
    "correct": "B",
    "explanation_ar": "`class` كلمة محجوزة، `2name` يبدأ برقم، `student name` يحتوي مسافة؛ لذا `student_name` هو الصحيح.",
    "explanation_en": "`class` is a keyword, `2name` starts with a digit, `student name` has a space. `student_name` is valid."
  },
  {
    "id": 200,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "Which variable name is NOT valid?",
    "question_ar": "أي اسم متغير غير صحيح؟",
    "code": "",
    "options": {
      "A": "_age",
      "B": "my_age",
      "C": "my-age",
      "D": "age2"
    },
    "correct": "C",
    "explanation_ar": "علامة الطرح/الشرطة `-` غير مسموح بها في أسماء المتغيرات (`my-age` غير صحيح).",
    "explanation_en": "Hyphens `-` are not allowed in Python identifiers (`my-age` is invalid)."
  },
  {
    "id": 201,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "Python variable names are case-sensitive. This means:",
    "question_ar": "أسماء المتغيرات في بايثون حساسة لحالة الأحرف، أي أن:",
    "code": "",
    "options": {
      "A": "Total and total are two different variables",
      "B": "Capital letters are not allowed",
      "C": "Names must be in capital letters",
      "D": "Total and total are the same variable"
    },
    "correct": "A",
    "explanation_ar": "الحساسية لحالة الأحرف تعني أن `Total` و `total` متغيران مختلفان.",
    "explanation_en": "Case-sensitivity means `Total` and `total` refer to distinct variables."
  },
  {
    "id": 202,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(type(3.0))",
    "options": {
      "A": "<class 'int'>",
      "B": "<class 'float'>",
      "C": "<class 'str'>",
      "D": "<class 'number'>"
    },
    "correct": "B",
    "explanation_ar": "العدد `3.0` يحتوي نقطة عشرية لذا نوعه `float`.",
    "explanation_en": "`3.0` has a decimal point, so its type is `float`."
  },
  {
    "id": 203,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(type(\"12\"))",
    "options": {
      "A": "<class 'str'>",
      "B": "<class 'float'>",
      "C": "<class 'text'>",
      "D": "<class 'int'>"
    },
    "correct": "A",
    "explanation_ar": "أي قيمة داخل علامات تنصيص نوعها `str`.",
    "explanation_en": "Anything enclosed in quotes is of type `str`."
  },
  {
    "id": 204,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(type(True))",
    "options": {
      "A": "<class 'bool'>",
      "B": "<class 'str'>",
      "C": "<class 'true'>",
      "D": "<class 'int'>"
    },
    "correct": "A",
    "explanation_ar": "`True` و `False` نوعهما منطقي `bool`.",
    "explanation_en": "`True` is a boolean (`<class 'bool'>`)."
  },
  {
    "id": 205,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(type(7 / 7))",
    "options": {
      "A": "<class 'str'>",
      "B": "<class 'int'>",
      "C": "<class 'bool'>",
      "D": "<class 'float'>"
    },
    "correct": "D",
    "explanation_ar": "ناتج القسمة العادية `/` هو دائماً `float` (`1.0`).",
    "explanation_en": "`7 / 7` evaluates to `1.0`, which is a `float`."
  },
  {
    "id": 206,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(int(7.9))",
    "options": {
      "A": "7",
      "B": "7.9",
      "C": "8",
      "D": "ValueError"
    },
    "correct": "A",
    "explanation_ar": "`int(7.9)` لا تقرّب، بل تحذف الكسر العشري فتُرجع `7`.",
    "explanation_en": "`int()` truncates toward zero, returning `7`."
  },
  {
    "id": 207,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(int(\"12\") * 2)",
    "options": {
      "A": "TypeError",
      "B": "1212",
      "C": "12 12",
      "D": "24"
    },
    "correct": "D",
    "explanation_ar": "`int(\"12\")` تصبح الرقم `12`، ثم `12 * 2 = 24`.",
    "explanation_en": "`int(\"12\")` converts to `12`, then `12 * 2 == 24`."
  },
  {
    "id": 208,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(float(\"3\"))",
    "options": {
      "A": "3.0",
      "B": "\"3.0\"",
      "C": "3",
      "D": "ValueError"
    },
    "correct": "A",
    "explanation_ar": "تحويل النص `\"3\"` إلى `float` يعطي الرقم العشري `3.0` (وتُطبع بدون علامات تنصيص).",
    "explanation_en": "`float(\"3\")` returns `3.0`."
  },
  {
    "id": 209,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(str(5) + \"0\")",
    "options": {
      "A": "50",
      "B": "TypeError",
      "C": "5",
      "D": "5 0"
    },
    "correct": "A",
    "explanation_ar": "`str(5)` هي `\"5\"`، ودمجها مع `\"0\"` يعطي `50`.",
    "explanation_en": "`str(5)` is `\"5\"`, concatenated with `\"0\"` gives `50`."
  },
  {
    "id": 210,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(int(\"4.5\"))",
    "options": {
      "A": "5",
      "B": "ValueError",
      "C": "4",
      "D": "4.5"
    },
    "correct": "B",
    "explanation_ar": "`int()` لا تقبل نصاً به فاصلة عشرية مباشرة فتُصدر `ValueError`.",
    "explanation_en": "`int(\"4.5\")` raises `ValueError` because the string represents a float, not an integer literal."
  },
  {
    "id": 211,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(bool(0), bool(7))",
    "options": {
      "A": "False False",
      "B": "True False",
      "C": "False True",
      "D": "0 7"
    },
    "correct": "C",
    "explanation_ar": "`0` قيمته المنطقية `False` وأي رقم غير صفري مثل `7` قيمته `True`.",
    "explanation_en": "`bool(0)` is `False` and `bool(7)` is `True`."
  },
  {
    "id": 212,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(round(3.567, 2))",
    "options": {
      "A": "3.56",
      "B": "3.5",
      "C": "4",
      "D": "3.57"
    },
    "correct": "D",
    "explanation_ar": "التقريب لأقرب رقمين عشريين لـ `3.567` يعطي `3.57`.",
    "explanation_en": "Rounding `3.567` to 2 decimal places gives `3.57`."
  },
  {
    "id": 213,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 10\nx = \"ten\"\nprint(x)",
    "options": {
      "A": "10",
      "B": "10ten",
      "C": "TypeError",
      "D": "ten"
    },
    "correct": "D",
    "explanation_ar": "بايثون لغة ديناميكية النوع؛ يمكن إعادة إسناد قيمة نصية لـ `x` فتطبع `ten`.",
    "explanation_en": "Python variables are dynamically typed, so `x` now holds `\"ten\"`."
  },
  {
    "id": 214,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "a, b = 4, 9\nprint(a, b)",
    "options": {
      "A": "4 9",
      "B": "(4, 9)",
      "C": "SyntaxError",
      "D": "4, 9"
    },
    "correct": "A",
    "explanation_ar": "`a` تأخذ 4 و`b` تأخذ 9، و`print(a, b)` تطبعهما مفصولين بمسافة: `4 9`.",
    "explanation_en": "Unpacking assigns `a=4, b=9`; `print(a, b)` prints `4 9`."
  },
  {
    "id": 215,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "a = 1\nb = 2\na, b = b, a\nprint(a, b)",
    "options": {
      "A": "1 1",
      "B": "1 2",
      "C": "2 2",
      "D": "2 1"
    },
    "correct": "D",
    "explanation_ar": "يتم تبديل القيمتين لتصبح `a = 2` و `b = 1`.",
    "explanation_en": "`a, b = b, a` swaps their values to `2 1`."
  },
  {
    "id": 216,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 5\ny = x\nx = 8\nprint(y)",
    "options": {
      "A": "5",
      "B": "13",
      "C": "NameError",
      "D": "8"
    },
    "correct": "A",
    "explanation_ar": "`y` أخذت القيمة `5`؛ تغيير `x` لاحقاً إلى `8` لا يغير `y` (الأعداد غير قابلة للتغيير)، فتطبع `5`.",
    "explanation_en": "`y` still refers to `5`; reassigning `x = 8` does not affect `y`."
  },
  {
    "id": 217,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output? (The user types 6.)",
    "question_ar": "ما ناتج الكود؟ (المستخدم يكتب 6)",
    "code": "n = input()\nprint(n * 2)",
    "options": {
      "A": "6 6",
      "B": "66",
      "C": "12",
      "D": "TypeError"
    },
    "correct": "B",
    "explanation_ar": "`input()` تعيد نصاً `\"6\"`، وضرب النص في 2 يكرره ليصبح `66`.",
    "explanation_en": "`input()` returns the string `\"6\"`, and `\"6\" * 2` is `\"66\"`."
  },
  {
    "id": 218,
    "part": 2,
    "type": "MCQ",
    "topic": "variables_types",
    "topicLabel": "Variables, Data Types & Conversion (L3, L5, Lab 2)",
    "question_en": "What is the output? (The user types 8.)",
    "question_ar": "ما ناتج الكود؟ (المستخدم يكتب 8)",
    "code": "n = int(input())\nprint(n + 1)",
    "options": {
      "A": "8 1",
      "B": "TypeError",
      "C": "9",
      "D": "81"
    },
    "correct": "C",
    "explanation_ar": "تم تحويل المدخل لـ `int` (`8`)، لذا `8 + 1 = 9`.",
    "explanation_en": "`int(input())` converts `\"8\"` to `8`, so `n + 1 == 9`."
  },
  {
    "id": 219,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(7 / 2)",
    "options": {
      "A": "3.5",
      "B": "4",
      "C": "1",
      "D": "3"
    },
    "correct": "A",
    "explanation_ar": "القسمة العادية `/` تعطي `3.5`.",
    "explanation_en": "True division `7 / 2` gives `3.5`."
  },
  {
    "id": 220,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(7 // 2)",
    "options": {
      "A": "4",
      "B": "3",
      "C": "3.5",
      "D": "1"
    },
    "correct": "B",
    "explanation_ar": "القسمة الصحيحة `//` تعطي الجزء الصحيح للأسفل: `3`.",
    "explanation_en": "Floor division `7 // 2` gives `3`."
  },
  {
    "id": 221,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(7 % 2)",
    "options": {
      "A": "3",
      "B": "0",
      "C": "3.5",
      "D": "1"
    },
    "correct": "D",
    "explanation_ar": "باقي قسمة 7 على 2 هو `1`.",
    "explanation_en": "Remainder of 7 divided by 2 is `1`."
  },
  {
    "id": 222,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(2 ** 4)",
    "options": {
      "A": "24",
      "B": "6",
      "C": "8",
      "D": "16"
    },
    "correct": "D",
    "explanation_ar": "2 أس 4 يساوي `16`.",
    "explanation_en": "`2 ** 4` equals `16`."
  },
  {
    "id": 223,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(-7 // 2)",
    "options": {
      "A": "3",
      "B": "-3",
      "C": "-3.5",
      "D": "-4"
    },
    "correct": "D",
    "explanation_ar": "القسمة الصحيحة `//` تقرب نحو اللانهاية السالبة (floor)، لذا `-3.5` تقرب للأسفل إلى `-4`.",
    "explanation_en": "Floor division rounds toward negative infinity: `floor(-3.5) == -4`."
  },
  {
    "id": 224,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(3 + 4 * 2)",
    "options": {
      "A": "24",
      "B": "14",
      "C": "11",
      "D": "10"
    },
    "correct": "C",
    "explanation_ar": "الضرب أولاً: `4 * 2 = 8` ثم `3 + 8 = 11`.",
    "explanation_en": "Multiplication precedes addition: `3 + 8 = 11`."
  },
  {
    "id": 225,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print((3 + 4) * 2)",
    "options": {
      "A": "14",
      "B": "11",
      "C": "24",
      "D": "10"
    },
    "correct": "A",
    "explanation_ar": "الأقواس أولاً: `7 * 2 = 14`.",
    "explanation_en": "Parentheses evaluate first: `7 * 2 = 14`."
  },
  {
    "id": 226,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(10 - 2 - 3)",
    "options": {
      "A": "-5",
      "B": "11",
      "C": "5",
      "D": "9"
    },
    "correct": "C",
    "explanation_ar": "الطرح من اليسار لليمين: `(10 - 2) - 3 = 5`.",
    "explanation_en": "Subtraction is left-associative: `(10 - 2) - 3 = 5`."
  },
  {
    "id": 227,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(20 / 4 * 2)",
    "options": {
      "A": "40.0",
      "B": "10.0",
      "C": "10",
      "D": "2.5"
    },
    "correct": "B",
    "explanation_ar": "القسمة والضرب لهما نفس الأولوية وتُنفذان من اليسار لليمين: `(20 / 4) * 2 = 5.0 * 2 = 10.0`.",
    "explanation_en": "`/` and `*` have equal precedence (left-to-right): `(20 / 4) * 2 = 10.0`."
  },
  {
    "id": 228,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(2 ** 2 ** 3)",
    "options": {
      "A": "64",
      "B": "4096",
      "C": "256",
      "D": "12"
    },
    "correct": "C",
    "explanation_ar": "الأس يتجمع من اليمين لليسار: `2 ** (2 ** 3) = 2 ** 8 = 256`.",
    "explanation_en": "Exponentiation is right-associative: `2 ** (2 ** 3) = 2 ** 8 = 256`."
  },
  {
    "id": 229,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(15 % 4 + 15 // 4)",
    "options": {
      "A": "7",
      "B": "4.75",
      "C": "6",
      "D": "3"
    },
    "correct": "C",
    "explanation_ar": "`15 % 4 = 3` و `15 // 4 = 3`، والمجموع `3 + 3 = 6`.",
    "explanation_en": "`15 % 4` is `3` and `15 // 4` is `3`; `3 + 3 = 6`."
  },
  {
    "id": 230,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 6\nx += 4\nx //= 3\nprint(x)",
    "options": {
      "A": "2",
      "B": "3",
      "C": "10",
      "D": "3.33"
    },
    "correct": "B",
    "explanation_ar": "`x` تصبح 10 ثم `10 // 3 = 3`.",
    "explanation_en": "`x` becomes `10`, then `10 // 3 == 3`."
  },
  {
    "id": 231,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 9\nx %= 4\nprint(x)",
    "options": {
      "A": "2.25",
      "B": "2",
      "C": "0",
      "D": "1"
    },
    "correct": "D",
    "explanation_ar": "باقي قسمة 9 على 4 هو `1`.",
    "explanation_en": "`9 % 4 == 1`."
  },
  {
    "id": 232,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(5 == 5.0)",
    "options": {
      "A": "True",
      "B": "Error",
      "C": "False",
      "D": "5"
    },
    "correct": "A",
    "explanation_ar": "في بايثون تتساوى القيمة العددية لـ `5` (`int`) و `5.0` (`float`) فتعطي `True`.",
    "explanation_en": "`5` and `5.0` are numerically equal, so `5 == 5.0` is `True`."
  },
  {
    "id": 233,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(10 != 10)",
    "options": {
      "A": "False",
      "B": "True",
      "C": "0",
      "D": "10"
    },
    "correct": "A",
    "explanation_ar": "هل 10 لا تساوي 10؟ خطأ (`False`).",
    "explanation_en": "`10 != 10` evaluates to `False`."
  },
  {
    "id": 234,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(3 > 2 > 1)",
    "options": {
      "A": "False",
      "B": "1",
      "C": "True",
      "D": "SyntaxError"
    },
    "correct": "C",
    "explanation_ar": "سلسلة المقارنة تعني `3 > 2 and 2 > 1`، وكلاهما صحيح فتطبع `True`.",
    "explanation_en": "Chained comparison `3 > 2 and 2 > 1` evaluates to `True`."
  },
  {
    "id": 235,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(1 + 2.0)",
    "options": {
      "A": "3",
      "B": "TypeError",
      "C": "12.0",
      "D": "3.0"
    },
    "correct": "D",
    "explanation_ar": "جمع `int` مع `float` يعطي `float`: `3.0`.",
    "explanation_en": "Adding `int` and `float` widens to `float`: `3.0`."
  },
  {
    "id": 236,
    "part": 2,
    "type": "MCQ",
    "topic": "operators",
    "topicLabel": "Operators and Expressions (Lab 3)",
    "question_en": "Which expression gives the last digit of the integer n?",
    "question_ar": "أي تعبير يعطي آخر رقم في العدد الصحيح n؟",
    "code": "",
    "options": {
      "A": "n // 10",
      "B": "n % 10",
      "C": "n ** 10",
      "D": "n / 10"
    },
    "correct": "B",
    "explanation_ar": "باقي القسمة على 10 (`n % 10`) يعطي خانة الآحاد (آخر رقم).",
    "explanation_en": "`n % 10` extracts the last (units) digit of `n`."
  },
  {
    "id": 237,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(4 > 2 and 5 < 3)",
    "options": {
      "A": "False",
      "B": "True",
      "C": "None",
      "D": "SyntaxError"
    },
    "correct": "A",
    "explanation_ar": "`True and False` تعطي `False`.",
    "explanation_en": "`4 > 2` is True, `5 < 3` is False; `True and False` is `False`."
  },
  {
    "id": 238,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(4 > 2 or 5 < 3)",
    "options": {
      "A": "SyntaxError",
      "B": "False",
      "C": "True",
      "D": "None"
    },
    "correct": "C",
    "explanation_ar": "`True or False` تعطي `True`.",
    "explanation_en": "`True or False` is `True`."
  },
  {
    "id": 239,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(not 3 > 1)",
    "options": {
      "A": "False",
      "B": "-3",
      "C": "True",
      "D": "SyntaxError"
    },
    "correct": "A",
    "explanation_ar": "`3 > 1` هي `True`، ونفيها `not True` هو `False`.",
    "explanation_en": "`3 > 1` is True; `not True` is `False`."
  },
  {
    "id": 240,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(True and not False)",
    "options": {
      "A": "None",
      "B": "Error",
      "C": "False",
      "D": "True"
    },
    "correct": "D",
    "explanation_ar": "`not False` هي `True`، و`True and True` تعطي `True`.",
    "explanation_en": "`not False` is `True`, so `True and True` is `True`."
  },
  {
    "id": 241,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 8\nif x > 5:\n    print(\"A\")\nelse:\n    print(\"B\")",
    "options": {
      "A": "Nothing is printed",
      "B": "A | B",
      "C": "B",
      "D": "A"
    },
    "correct": "D",
    "explanation_ar": "8 أكبر من 5، فينفذ فرع `if` ويطبع `A`.",
    "explanation_en": "`8 > 5` is True, so it prints `A`."
  },
  {
    "id": 242,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 3\nif x > 5:\n    print(\"A\")\nprint(\"B\")",
    "options": {
      "A": "Nothing is printed",
      "B": "A | B",
      "C": "B",
      "D": "A"
    },
    "correct": "C",
    "explanation_ar": "`print(\"B\")` بدون إزاحة (خارج `if`) فتُطبع دائماً، و`3 > 5` خطأ فتطبع `B` فقط.",
    "explanation_en": "`print(\"B\")` is outside the `if`, so only `B` is printed."
  },
  {
    "id": 243,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 7\nif x > 5:\n    print(\"A\")\nelif x > 3:\n    print(\"B\")\nelse:\n    print(\"C\")",
    "options": {
      "A": "A",
      "B": "B",
      "C": "A | B",
      "D": "C"
    },
    "correct": "A",
    "explanation_ar": "سلسلة `if/elif/else` تنفذ أول شرط يتحقق فقط (`x > 5`) فتطبع `A`.",
    "explanation_en": "Only the first matching branch (`x > 5`) runs, printing `A`."
  },
  {
    "id": 244,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 7\nif x > 5:\n    print(\"A\")\nif x > 3:\n    print(\"B\")",
    "options": {
      "A": "A",
      "B": "Nothing is printed",
      "C": "B",
      "D": "A | B"
    },
    "correct": "D",
    "explanation_ar": "هنا جملتا `if` مستقلتان، وكلا الشرطين صحيح عند 7، فتطبع `A` ثم `B` (`A | B`).",
    "explanation_en": "Two independent `if` statements both evaluate to True, printing `A` then `B`."
  },
  {
    "id": 245,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "m = 64\nif m >= 85:\n    print(\"Excellent\")\nelif m >= 65:\n    print(\"Good\")\nelif m >= 50:\n    print(\"Pass\")\nelse:\n    print(\"Fail\")",
    "options": {
      "A": "Fail",
      "B": "Good",
      "C": "Pass",
      "D": "Good | Pass"
    },
    "correct": "C",
    "explanation_ar": "`64` أقل من `65` لكنها `>= 50`، فتطبع `Pass`.",
    "explanation_en": "`64 < 65` and `64 >= 50`, so it prints `Pass`."
  },
  {
    "id": 246,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "n = 0\nif n:\n    print(\"non-zero\")\nelse:\n    print(\"zero\")",
    "options": {
      "A": "Error",
      "B": "zero",
      "C": "Nothing is printed",
      "D": "non-zero"
    },
    "correct": "B",
    "explanation_ar": "في بايثون الصفر `0` يعامل كـ `False` في الشروط، فينفذ `else` ويطبع `zero`.",
    "explanation_en": "`0` is falsy in Python, so the `else` branch runs and prints `zero`."
  },
  {
    "id": 247,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "a, b = 4, 4\nif a > b:\n    print(\"a\")\nelif a < b:\n    print(\"b\")\nelse:\n    print(\"same\")",
    "options": {
      "A": "a",
      "B": "same",
      "C": "a | b",
      "D": "b"
    },
    "correct": "B",
    "explanation_ar": "`a == b == 4`، لذا ينفذ `else` ويطبع `same`.",
    "explanation_en": "Since `a == b`, neither `>` nor `<` holds, so `else` prints `same`."
  },
  {
    "id": 248,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 12\nif x % 2 == 0 and x % 3 == 0:\n    print(\"6k\")\nelif x % 2 == 0:\n    print(\"even\")",
    "options": {
      "A": "even",
      "B": "Nothing is printed",
      "C": "6k | even",
      "D": "6k"
    },
    "correct": "D",
    "explanation_ar": "12 يقبل القسمة على 2 و 3 معاً، فيتحقق الشرط الأول ويطبع `6k` فقط.",
    "explanation_en": "12 is divisible by both 2 and 3, so only `6k` is printed."
  },
  {
    "id": 249,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "t = 15\nif t < 10 or t > 30:\n    print(\"alarm\")\nelse:\n    print(\"normal\")",
    "options": {
      "A": "normal",
      "B": "alarm",
      "C": "Error",
      "D": "alarm | normal"
    },
    "correct": "A",
    "explanation_ar": "`15` ليست أصغر من 10 ولا أكبر من 30، فينفذ `else` ويطبع `normal`.",
    "explanation_en": "Both parts of `or` are False for `t = 15`, so `normal` is printed."
  },
  {
    "id": 250,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 5\nif x == 5:\n    if x > 3:\n        print(\"P\")\n    else:\n        print(\"Q\")\nelse:\n    print(\"R\")",
    "options": {
      "A": "P | R",
      "B": "R",
      "C": "P",
      "D": "Q"
    },
    "correct": "C",
    "explanation_ar": "`x == 5` صحيح و `5 > 3` صحيح أيضاً، فتُطبع `P`.",
    "explanation_en": "`x == 5` and `x > 3` are both True, so `P` is printed."
  },
  {
    "id": 251,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 5\nif x = 5:\n    print(\"five\")",
    "options": {
      "A": "five",
      "B": "Nothing is printed",
      "C": "SyntaxError",
      "D": "True"
    },
    "correct": "C",
    "explanation_ar": "استخدام علامة الإسناد `=` بدلاً من `==` داخل شرط `if` يسبب `SyntaxError`.",
    "explanation_en": "Using `=` instead of `==` inside an `if` condition causes a `SyntaxError`."
  },
  {
    "id": 252,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "Which condition is True when x is outside the range 10 to 20?",
    "question_ar": "أي شرط يكون صحيحًا عندما تكون x خارج المدى من 10 إلى 20؟",
    "code": "",
    "options": {
      "A": "x < 10 or x > 20",
      "B": "x < 10 and x > 20",
      "C": "x > 10 or x < 20",
      "D": "10 <= x <= 20"
    },
    "correct": "A",
    "explanation_ar": "خارج المدى [10, 20] يعني أصغر من 10 أو (`or`) أكبر من 20.",
    "explanation_en": "Outside [10, 20] means either `< 10` or `> 20`."
  },
  {
    "id": 253,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "How many elif parts can one if statement have?",
    "question_ar": "كم جزء elif يمكن أن يحتوي عليه أمر if واحد؟",
    "code": "",
    "options": {
      "A": "Exactly one",
      "B": "Exactly the same as else parts",
      "C": "Any number (zero or more)",
      "D": "At most two"
    },
    "correct": "C",
    "explanation_ar": "يمكن كتابة أي عدد من أجزاء `elif` (صفر أو أكثر) في جملة `if`.",
    "explanation_en": "An `if` statement can have zero or more `elif` clauses."
  },
  {
    "id": 254,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "Which keyword is used when no earlier condition is True?",
    "question_ar": "أي كلمة تُستخدم عندما لا يتحقق أي شرط سابق؟",
    "code": "",
    "options": {
      "A": "else",
      "B": "then",
      "C": "default",
      "D": "elif"
    },
    "correct": "A",
    "explanation_ar": "الكلمة المفتاحية `else` تُنفذ عند عدم تحقق أي من الشروط السابقة.",
    "explanation_en": "`else` handles the fallback when all earlier conditions are False."
  },
  {
    "id": 255,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "In Python, the body of an if statement is defined by:",
    "question_ar": "في بايثون، يُحدَّد جسم أمر if بواسطة:",
    "code": "",
    "options": {
      "A": "Indentation",
      "B": "Curly braces { }",
      "C": "Semicolons",
      "D": "The word end"
    },
    "correct": "A",
    "explanation_ar": "بايثون تحدد كتل الكود بالإزاحة (Indentation) وليس بالأقواس `{ }`.",
    "explanation_en": "Python defines code blocks using indentation."
  },
  {
    "id": 256,
    "part": 2,
    "type": "MCQ",
    "topic": "conditionals",
    "topicLabel": "Decision Making: if / elif / else (L6, Lab 4)",
    "question_en": "Which operator checks equality?",
    "question_ar": "أي عامل يُستخدم للمقارنة بالتساوي؟",
    "code": "",
    "options": {
      "A": "=>",
      "B": "=",
      "C": "!=",
      "D": "=="
    },
    "correct": "D",
    "explanation_ar": "عامل المقارنة بالتساوي هو `==`.",
    "explanation_en": "`==` checks equality."
  },
  {
    "id": 257,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "i = 1\nwhile i <= 3:\n    print(i, end=\" \")\n    i += 1",
    "options": {
      "A": "1 2 3",
      "B": "0 1 2",
      "C": "1 2",
      "D": "1 2 3 4"
    },
    "correct": "A",
    "explanation_ar": "يطبع قيم `i` من 1 إلى 3 على سطر واحد: `1 2 3`.",
    "explanation_en": "Loops for `i = 1, 2, 3` and prints `1 2 3`."
  },
  {
    "id": 258,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "i = 0\nwhile i < 3:\n    i += 1\nprint(i)",
    "options": {
      "A": "2",
      "B": "4",
      "C": "3",
      "D": "0"
    },
    "correct": "C",
    "explanation_ar": "`i` تزيد: `0→1→2→3`، ثم يتوقف الشرط `3 < 3` وتطبع `3`.",
    "explanation_en": "`i` increments up to `3`, then exits the loop and prints `3`."
  },
  {
    "id": 259,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "n = 10\nwhile n > 0:\n    n -= 4\nprint(n)",
    "options": {
      "A": "0",
      "B": "-2",
      "C": "-4",
      "D": "2"
    },
    "correct": "B",
    "explanation_ar": "`10 → 6 → 2 → -2`، عندها يصبح `n > 0` خطأ فتُطبع `-2`.",
    "explanation_en": "`n` steps `10 → 6 → 2 → -2`, then stops and prints `-2`."
  },
  {
    "id": 260,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 1\nwhile x < 30:\n    x *= 2\nprint(x)",
    "options": {
      "A": "30",
      "B": "64",
      "C": "16",
      "D": "32"
    },
    "correct": "D",
    "explanation_ar": "`1 → 2 → 4 → 8 → 16 → 32`، ثم تتوقف عند `32` وتطبعها.",
    "explanation_en": "`x` doubles: `1, 2, 4, 8, 16, 32` then exits and prints `32`."
  },
  {
    "id": 261,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "s = 0\ni = 1\nwhile i <= 4:\n    s += i\n    i += 1\nprint(s)",
    "options": {
      "A": "4",
      "B": "6",
      "C": "10",
      "D": "15"
    },
    "correct": "C",
    "explanation_ar": "`1 + 2 + 3 + 4 = 10`.",
    "explanation_en": "Sum of 1 through 4 is `10`."
  },
  {
    "id": 262,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "c = 0\nn = 100\nwhile n >= 1:\n    n //= 10\n    c += 1\nprint(c)",
    "options": {
      "A": "4",
      "B": "100",
      "C": "3",
      "D": "2"
    },
    "correct": "C",
    "explanation_ar": "`100 → 10 (c=1) → 1 (c=2) → 0 (c=3)`، تطبع `3`.",
    "explanation_en": "3 iterations (`100→10→1→0`), printing `3`."
  },
  {
    "id": 263,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "i = 5\nwhile i > 5:\n    print(\"in\")\n    i -= 1\nprint(\"out\")",
    "options": {
      "A": "out",
      "B": "Nothing is printed",
      "C": "in | out",
      "D": "in"
    },
    "correct": "A",
    "explanation_ar": "الشرط `5 > 5` خطأ من البداية فلا تدخل الحلقة وتطبع `out` فقط.",
    "explanation_en": "`5 > 5` is False initially, so only `out` is printed."
  },
  {
    "id": 264,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "i = 0\nwhile True:\n    i += 2\n    if i > 5:\n        break\nprint(i)",
    "options": {
      "A": "8",
      "B": "5",
      "C": "4",
      "D": "6"
    },
    "correct": "D",
    "explanation_ar": "`i` تصبح `2`, `4`, ثم `6` (أكبر من 5) فتخرج بـ `break` وتطبع `6`.",
    "explanation_en": "`i` reaches `6` (`> 5`), breaks out, and prints `6`."
  },
  {
    "id": 265,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "i = 0\nwhile i < 5:\n    i += 1\n    if i == 3:\n        continue\n    print(i, end=\" \")",
    "options": {
      "A": "1 2 4",
      "B": "1 2 4 5",
      "C": "1 2 3 4 5",
      "D": "1 2"
    },
    "correct": "B",
    "explanation_ar": "تتخطى الطباعة عند `i == 3` فقط فتطبع `1 2 4 5`.",
    "explanation_en": "`continue` skips printing `3`, yielding `1 2 4 5`."
  },
  {
    "id": 266,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "n = 6\nf = 1\nwhile n > 3:\n    f *= n\n    n -= 1\nprint(f)",
    "options": {
      "A": "24",
      "B": "720",
      "C": "120",
      "D": "30"
    },
    "correct": "C",
    "explanation_ar": "`6 * 5 * 4 = 120` (يتوقف عند `n = 3`).",
    "explanation_en": "`6 * 5 * 4 == 120`."
  },
  {
    "id": 267,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "x = 345\nr = 0\nwhile x > 0:\n    r = r * 10 + x % 10\n    x //= 10\nprint(r)",
    "options": {
      "A": "543",
      "B": "345",
      "C": "12",
      "D": "5"
    },
    "correct": "A",
    "explanation_ar": "الخوارزمية تعكس أرقام العدد `345` فتصبح `543`.",
    "explanation_en": "This reverses the digits of `345` to `543`."
  },
  {
    "id": 268,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "k = 3\nwhile k:\n    print(k, end=\" \")\n    k -= 1",
    "options": {
      "A": "The loop never stops",
      "B": "2 1 0",
      "C": "3 2 1",
      "D": "3 2 1 0"
    },
    "correct": "C",
    "explanation_ar": "الحلقة تستمر ما دام `k` غير صفري (`3, 2, 1`) وعند `0` تتوقف لأن `0` تعامل كـ `False`.",
    "explanation_en": "`while k:` stops when `k` reaches `0` (falsy), printing `3 2 1`."
  },
  {
    "id": 269,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "What happens if the condition of a while loop never becomes False and there is no break?",
    "question_ar": "ماذا يحدث إذا لم يصبح شرط حلقة while خاطئًا أبدًا ولا يوجد break؟",
    "code": "",
    "options": {
      "A": "Infinite loop",
      "B": "SyntaxError",
      "C": "The loop runs once",
      "D": "The loop is skipped"
    },
    "correct": "A",
    "explanation_ar": "تحدث حلقة لا نهائية (Infinite loop).",
    "explanation_en": "It creates an infinite loop."
  },
  {
    "id": 270,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "The statement break inside a loop:",
    "question_ar": "الأمر break داخل الحلقة:",
    "code": "",
    "options": {
      "A": "Stops the whole computer",
      "B": "Skips to the next iteration",
      "C": "Exits the loop immediately",
      "D": "Restarts the loop"
    },
    "correct": "C",
    "explanation_ar": "`break` يخرج من الحلقة فوراً.",
    "explanation_en": "`break` terminates the enclosing loop immediately."
  },
  {
    "id": 271,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "The statement continue inside a loop:",
    "question_ar": "الأمر continue داخل الحلقة:",
    "code": "",
    "options": {
      "A": "Ends the program",
      "B": "Exits the loop",
      "C": "Skips the rest of the current iteration and goes to the next one",
      "D": "Repeats the same iteration forever"
    },
    "correct": "C",
    "explanation_ar": "`continue` يتخطى باقي جسم الدورة الحالية وينتقل للدورة التالية.",
    "explanation_en": "`continue` jumps to the next iteration of the loop."
  },
  {
    "id": 272,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "A while loop is the best choice when:",
    "question_ar": "تكون حلقة while الاختيار الأفضل عندما:",
    "code": "",
    "options": {
      "A": "We want exactly 10 repetitions only",
      "B": "We want to loop over a list of known items",
      "C": "We never need a condition",
      "D": "The number of repetitions is not known in advance"
    },
    "correct": "D",
    "explanation_ar": "`while` هي الأنسب عندما لا نعرف عدد التكرارات مسبقاً (مرتبط بتحقق شرط).",
    "explanation_en": "`while` is ideal when the repetition count isn't known beforehand."
  },
  {
    "id": 273,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "A variable that adds up values inside a loop (e.g. total += x) is called:",
    "question_ar": "المتغير الذي يجمع القيم داخل الحلقة (مثل total += x) يُسمى:",
    "code": "",
    "options": {
      "A": "Constant",
      "B": "Index",
      "C": "Accumulator",
      "D": "Comment"
    },
    "correct": "C",
    "explanation_ar": "يُسمى المتراكم (Accumulator).",
    "explanation_en": "Such a variable is called an accumulator."
  },
  {
    "id": 274,
    "part": 2,
    "type": "MCQ",
    "topic": "while_loops",
    "topicLabel": "while Loops (L7, Lab 5)",
    "question_en": "Which loop keeps asking the user until a valid value is entered?",
    "question_ar": "أي حلقة تستمر في سؤال المستخدم حتى يُدخل قيمة صحيحة؟",
    "code": "",
    "options": {
      "A": "if value is invalid: read once",
      "B": "for i in range(1): read the value",
      "C": "for value in []: read",
      "D": "while value is invalid: read the value again"
    },
    "correct": "D",
    "explanation_ar": "التحقق من صحة الإدخال (input validation) يستخدم `while` ما دامت القيمة غير صالحة.",
    "explanation_en": "Input validation loops repeatedly while the value is invalid."
  },
  {
    "id": 275,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(4):\n    print(i, end=\" \")",
    "options": {
      "A": "1 2 3",
      "B": "0 1 2 3 4",
      "C": "1 2 3 4",
      "D": "0 1 2 3"
    },
    "correct": "D",
    "explanation_ar": "`range(4)` تبدأ من 0 وتنتهي عند 3: `0 1 2 3`.",
    "explanation_en": "`range(4)` yields `0, 1, 2, 3`."
  },
  {
    "id": 276,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(2, 6):\n    print(i, end=\" \")",
    "options": {
      "A": "2 3 4 5 6",
      "B": "3 4 5",
      "C": "2 3 4 5",
      "D": "2 6"
    },
    "correct": "C",
    "explanation_ar": "`range(2, 6)` تبدأ بـ 2 وتتوقف قبل 6: `2 3 4 5`.",
    "explanation_en": "`range(2, 6)` produces `2, 3, 4, 5`."
  },
  {
    "id": 277,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(1, 10, 3):\n    print(i, end=\" \")",
    "options": {
      "A": "3 6 9",
      "B": "1 4 7",
      "C": "1 4 7 10",
      "D": "1 3 6 9"
    },
    "correct": "B",
    "explanation_ar": "تبدأ بـ 1 وتزيد 3 في كل خطوة: `1, 4, 7` (10 غير داخلة).",
    "explanation_en": "Step 3 starting at 1 before 10: `1 4 7`."
  },
  {
    "id": 278,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(10, 4, -2):\n    print(i, end=\" \")",
    "options": {
      "A": "10 8 6 4",
      "B": "8 6 4",
      "C": "Nothing is printed",
      "D": "10 8 6"
    },
    "correct": "D",
    "explanation_ar": "تبدأ بـ 10 وتنقص 2 وتقف قبل 4: `10 8 6`.",
    "explanation_en": "Counts down by 2 stopping before 4: `10 8 6`."
  },
  {
    "id": 279,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(5, 1):\n    print(i)\nprint(\"end\")",
    "options": {
      "A": "5 | 4 | 3 | 2 | end",
      "B": "Error",
      "C": "end",
      "D": "5 | end"
    },
    "correct": "C",
    "explanation_ar": "الخطوة الافتراضية `+1` و5 أكبر من 1، فالحلقة لا تعمل أصلاً وتطبع `end` فقط.",
    "explanation_en": "`range(5, 1)` with default step +1 is empty, so only `end` prints."
  },
  {
    "id": 280,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print(len(range(3, 15, 3)))",
    "options": {
      "A": "5",
      "B": "3",
      "C": "4",
      "D": "12"
    },
    "correct": "C",
    "explanation_ar": "القيم هي `3, 6, 9, 12`، وعددها `4`.",
    "explanation_en": "Elements are `3, 6, 9, 12`, so `len` is `4`."
  },
  {
    "id": 281,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "t = 0\nfor i in range(1, 6):\n    t += i\nprint(t)",
    "options": {
      "A": "10",
      "B": "5",
      "C": "21",
      "D": "15"
    },
    "correct": "D",
    "explanation_ar": "`1 + 2 + 3 + 4 + 5 = 15`.",
    "explanation_en": "Sum of `1..5` is `15`."
  },
  {
    "id": 282,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "p = 1\nfor i in range(1, 5):\n    p *= i\nprint(p)",
    "options": {
      "A": "10",
      "B": "0",
      "C": "120",
      "D": "24"
    },
    "correct": "D",
    "explanation_ar": "`1 * 2 * 3 * 4 = 24`.",
    "explanation_en": "`4! = 1 * 2 * 3 * 4 = 24`."
  },
  {
    "id": 283,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "c = 0\nfor ch in \"hello\":\n    c += 1\nprint(c)",
    "options": {
      "A": "5",
      "B": "1",
      "C": "hello",
      "D": "4"
    },
    "correct": "A",
    "explanation_ar": "كلمة `hello` تتكون من 5 أحرف، فتطبع `5`.",
    "explanation_en": "`\"hello\"` has 5 characters, so `c == 5`."
  },
  {
    "id": 284,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for ch in \"abc\":\n    print(ch * 2, end=\"\")",
    "options": {
      "A": "abcabc",
      "B": "a2b2c2",
      "C": "aa bb cc",
      "D": "aabbcc"
    },
    "correct": "D",
    "explanation_ar": "تضاعف كل حرف وتطبعه بدون مسافات (`end=\"\"`): `aabbcc`.",
    "explanation_en": "Each letter is doubled without separator: `aabbcc`."
  },
  {
    "id": 285,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(3):\n    for j in range(2):\n        print(\"*\", end=\"\")\nprint()",
    "options": {
      "A": "***",
      "B": "******",
      "C": "*****",
      "D": "**"
    },
    "correct": "B",
    "explanation_ar": "لاحظ أن `print()` خارج الحلقة الخارجية! لذا تُطبع `3 * 2 = 6` نجمات على سطر واحد: `******`.",
    "explanation_en": "`print()` is outside both loops, so all `3 * 2 = 6` stars print on one line."
  },
  {
    "id": 286,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(1, 4):\n    print(i * \"#\")",
    "options": {
      "A": "#",
      "B": "# | ## | ###",
      "C": "###",
      "D": "### | ## | #"
    },
    "correct": "B",
    "explanation_ar": "تطبع `#` ثم `##` ثم `###` في 3 أسطر متتالية.",
    "explanation_en": "Prints `#`, `##`, and `###` on separate lines."
  },
  {
    "id": 287,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(1, 10):\n    if i % 4 == 0:\n        break\n    print(i, end=\" \")",
    "options": {
      "A": "1 2 3 4",
      "B": "1 2 3 5 6 7 9",
      "C": "4 8",
      "D": "1 2 3"
    },
    "correct": "D",
    "explanation_ar": "عند `i == 4` يتوقف الكود بـ `break` قبل الطباعة، فيطبع `1 2 3`.",
    "explanation_en": "Breaks when `i == 4`, leaving `1 2 3`."
  },
  {
    "id": 288,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(1, 7):\n    if i % 3 == 0:\n        continue\n    print(i, end=\" \")",
    "options": {
      "A": "1 2 4 5",
      "B": "3 6",
      "C": "1 2 3 4 5 6",
      "D": "1 2"
    },
    "correct": "A",
    "explanation_ar": "يتخطى مضاعفات 3 (`3` و `6`)، فيطبع `1 2 4 5`.",
    "explanation_en": "Skips multiples of 3 (`3` and `6`), printing `1 2 4 5`."
  },
  {
    "id": 289,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "n = 0\nfor i in range(3):\n    for j in range(4):\n        n += 1\nprint(n)",
    "options": {
      "A": "3",
      "B": "7",
      "C": "4",
      "D": "12"
    },
    "correct": "D",
    "explanation_ar": "حلقتان متداخلتان `3 × 4 = 12` مرة.",
    "explanation_en": "`3 * 4 = 12` total increments."
  },
  {
    "id": 290,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "for i in range(3):\n    pass\nprint(i)",
    "options": {
      "A": "0",
      "B": "3",
      "C": "2",
      "D": "NameError"
    },
    "correct": "C",
    "explanation_ar": "متغير الحلقة `i` يحتفظ بآخر قيمة له بعد انتهاء `for` في بايثون وهي `2`.",
    "explanation_en": "After the loop finishes, `i` retains its last assigned value: `2`."
  },
  {
    "id": 291,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "s = 0\nfor k in range(2, 11, 2):\n    s += k\nprint(s)",
    "options": {
      "A": "25",
      "B": "30",
      "C": "20",
      "D": "55"
    },
    "correct": "B",
    "explanation_ar": "`2 + 4 + 6 + 8 + 10 = 30`.",
    "explanation_en": "`2 + 4 + 6 + 8 + 10 = 30`."
  },
  {
    "id": 292,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "How many times does for i in range(5, 50, 5): repeat?",
    "question_ar": "كم مرة تتكرر الحلقة `for i in range(5, 50, 5):`؟",
    "code": "",
    "options": {
      "A": "45",
      "B": "10",
      "C": "50",
      "D": "9"
    },
    "correct": "D",
    "explanation_ar": "الأرقام هي `5, 10, 15, 20, 25, 30, 35, 40, 45` (50 غير داخلة)، وعددها `9` مرات.",
    "explanation_en": "Values are `5, 10, ..., 45` (`50` excluded), which is `9` iterations."
  },
  {
    "id": 293,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "Which range() gives the numbers 10, 9, 8, 7, 6?",
    "question_ar": "أي `range()` تعطي الأعداد 10, 9, 8, 7, 6؟",
    "code": "",
    "options": {
      "A": "range(6, 11)",
      "B": "range(10, 6, -1)",
      "C": "range(10, 5)",
      "D": "range(10, 5, -1)"
    },
    "correct": "D",
    "explanation_ar": "للتوقف عند 6 نزولاً نضع النهاية `5` والخطوة `-1`: `range(10, 5, -1)`.",
    "explanation_en": "Stop value `5` is excluded, so `range(10, 5, -1)` stops at `6`."
  },
  {
    "id": 294,
    "part": 2,
    "type": "MCQ",
    "topic": "for_loops",
    "topicLabel": "for Loops and range() (L8, Lab 6)",
    "question_en": "The stop value in range(start, stop, step) is:",
    "question_ar": "قيمة النهاية stop في range(start, stop, step):",
    "code": "",
    "options": {
      "A": "The number of repetitions",
      "B": "Not included in the result",
      "C": "Always included",
      "D": "Included only if step is 1"
    },
    "correct": "B",
    "explanation_ar": "قيمة `stop` في `range()` غير مشمولة أبداً في النتيجة.",
    "explanation_en": "The `stop` value is exclusive (never included)."
  },
  {
    "id": 295,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [5, 10, 15, 20]\nprint(v[0], v[-1])",
    "options": {
      "A": "5 15",
      "B": "10 20",
      "C": "0 3",
      "D": "5 20"
    },
    "correct": "D",
    "explanation_ar": "`v[0]` هو أول عنصر `5`، و`v[-1]` هو آخر عنصر `20`.",
    "explanation_en": "`v[0]` is `5` and `v[-1]` is `20`."
  },
  {
    "id": 296,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [5, 10, 15, 20]\nprint(v[1:3])",
    "options": {
      "A": "[10, 15]",
      "B": "[15, 20]",
      "C": "[10, 15, 20]",
      "D": "[5, 10, 15]"
    },
    "correct": "A",
    "explanation_ar": "الشريحة `[1:3]` تشمل الفهرسين 1 و 2 فقط: `[10, 15]`.",
    "explanation_en": "Slice `[1:3]` includes indices 1 and 2: `[10, 15]`."
  },
  {
    "id": 297,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [5, 10, 15, 20]\nprint(v[:2])",
    "options": {
      "A": "[10]",
      "B": "[5, 10, 15]",
      "C": "[15, 20]",
      "D": "[5, 10]"
    },
    "correct": "D",
    "explanation_ar": "`[:2]` تأخذ أول عنصرين (فهرس 0 و 1): `[5, 10]`.",
    "explanation_en": "`[:2]` takes indices 0 and 1: `[5, 10]`."
  },
  {
    "id": 298,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [5, 10, 15, 20]\nprint(v[::-1])",
    "options": {
      "A": "[5]",
      "B": "[5, 10, 15, 20]",
      "C": "[20]",
      "D": "[20, 15, 10, 5]"
    },
    "correct": "D",
    "explanation_ar": "`[::-1]` تعكس ترتيب القائمة.",
    "explanation_en": "`[::-1]` returns the reversed list."
  },
  {
    "id": 299,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [1, 2, 3]\nv.append([4, 5])\nprint(len(v))",
    "options": {
      "A": "2",
      "B": "4",
      "C": "3",
      "D": "5"
    },
    "correct": "B",
    "explanation_ar": "`append([4, 5])` تضيف القائمة كعنصر واحد فتصبح `[1, 2, 3, [4, 5]]` وطولها `4`.",
    "explanation_en": "`append` adds `[4, 5]` as a single nested item, so length is `4`."
  },
  {
    "id": 300,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [1, 2, 3]\nv.extend([4, 5])\nprint(len(v))",
    "options": {
      "A": "2",
      "B": "5",
      "C": "4",
      "D": "3"
    },
    "correct": "B",
    "explanation_ar": "`extend([4, 5])` تضيف كل عنصر على حدة فتصبح `[1, 2, 3, 4, 5]` وطولها `5`.",
    "explanation_en": "`extend` unpacks the items into `v`, making its length `5`."
  },
  {
    "id": 301,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [3, 7, 3, 9]\nv.remove(3)\nprint(v)",
    "options": {
      "A": "[7, 3, 9]",
      "B": "[3, 7, 3]",
      "C": "[3, 7, 9]",
      "D": "[7, 9]"
    },
    "correct": "A",
    "explanation_ar": "`remove(3)` تحذف أول ظهور للقيمة `3` فقط، فتبقى `[7, 3, 9]`.",
    "explanation_en": "`remove(3)` deletes only the first occurrence of `3`."
  },
  {
    "id": 302,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [3, 7, 9]\nx = v.pop(1)\nprint(x, v)",
    "options": {
      "A": "9 [3, 7]",
      "B": "7 [3, 9]",
      "C": "1 [3, 9]",
      "D": "3 [7, 9]"
    },
    "correct": "B",
    "explanation_ar": "`pop(1)` تحذف العنصر عند الفهرس 1 (`7`) وتعيده في `x`، وتبقى القائمة `[3, 9]`.",
    "explanation_en": "`pop(1)` removes and returns `7`, leaving `[3, 9]`."
  },
  {
    "id": 303,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [8, 2, 5]\nprint(sorted(v), v)",
    "options": {
      "A": "[2, 5, 8] [8, 2, 5]",
      "B": "[2, 5, 8] [2, 5, 8]",
      "C": "None [8, 2, 5]",
      "D": "[8, 2, 5] [2, 5, 8]"
    },
    "correct": "A",
    "explanation_ar": "`sorted(v)` تعيد قائمة جديدة مرتبة دون أن تعدل الأصل `v`.",
    "explanation_en": "`sorted(v)` returns a new sorted list and leaves `v` unchanged."
  },
  {
    "id": 304,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [4, 1, 3]\nv.reverse()\nprint(v)",
    "options": {
      "A": "[3, 1, 4]",
      "B": "None",
      "C": "[4, 3, 1]",
      "D": "[1, 3, 4]"
    },
    "correct": "A",
    "explanation_ar": "`v.reverse()` تعكس ترتيب القائمة نفسها (وليس ترتيبها تصاعدياً أو تنازلياً!): `[3, 1, 4]`.",
    "explanation_en": "`v.reverse()` reverses `v` in place: `[3, 1, 4]`."
  },
  {
    "id": 305,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [6, 2, 9]\nprint(v.index(9))",
    "options": {
      "A": "3",
      "B": "1",
      "C": "2",
      "D": "9"
    },
    "correct": "C",
    "explanation_ar": "الرقم `9` يقع في الفهرس `2`.",
    "explanation_en": "`9` is at index `2`."
  },
  {
    "id": 306,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [6, 2, 9]\nprint(5 in v, 2 in v)",
    "options": {
      "A": "False True",
      "B": "True False",
      "C": "True True",
      "D": "False False"
    },
    "correct": "A",
    "explanation_ar": "5 ليست في القائمة (`False`) و2 في القائمة (`True`).",
    "explanation_en": "`5 in v` is `False`, `2 in v` is `True`."
  },
  {
    "id": 307,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [1, 2, 3]\nv[1] = 20\nprint(v)",
    "options": {
      "A": "[20, 2, 3]",
      "B": "[1, 2, 20]",
      "C": "[1, 20, 3]",
      "D": "TypeError"
    },
    "correct": "C",
    "explanation_ar": "القوائم قابلة للتعديل (mutable)؛ يتغير العنصر في الفهرس 1 من 2 إلى 20.",
    "explanation_en": "Lists are mutable; index 1 updates to `20`."
  },
  {
    "id": 308,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [1, 2, 3]\nprint(v[5])",
    "options": {
      "A": "None",
      "B": "IndexError",
      "C": "[]",
      "D": "3"
    },
    "correct": "B",
    "explanation_ar": "الفهرس `5` خارج حدود القائمة ذات 3 عناصر، فيُصدر `IndexError`.",
    "explanation_en": "Accessing out-of-range index `5` raises `IndexError`."
  },
  {
    "id": 309,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "a = [1, 2]\nb = a\nb[0] = 9\nprint(a)",
    "options": {
      "A": "[9, 2]",
      "B": "[9]",
      "C": "[1, 2]",
      "D": "[1, 9]"
    },
    "correct": "A",
    "explanation_ar": "`b = a` تشير لنفس القائمة، لذا التعديل في `b` يظهر في `a`: `[9, 2]`.",
    "explanation_en": "`b` aliases `a`, so mutating `b[0]` also mutates `a`."
  },
  {
    "id": 310,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "a = [1, 2]\nb = a.copy()\nb[0] = 9\nprint(a)",
    "options": {
      "A": "[1, 2]",
      "B": "[9, 2]",
      "C": "[9]",
      "D": "None"
    },
    "correct": "A",
    "explanation_ar": "`a.copy()` تنشئ نسخة مستقلة، لذا تبقى `a` كما هي `[1, 2]`.",
    "explanation_en": "`a.copy()` makes a shallow copy, leaving `a` as `[1, 2]`."
  },
  {
    "id": 311,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [2, 4] * 2\nprint(v)",
    "options": {
      "A": "[4, 8]",
      "B": "[2, 4, 2, 4]",
      "C": "[2, 4, 2]",
      "D": "[[2, 4], [2, 4]]"
    },
    "correct": "B",
    "explanation_ar": "ضرب قائمة في 2 يكرر عناصرها: `[2, 4, 2, 4]`.",
    "explanation_en": "List repetition `* 2` repeats elements: `[2, 4, 2, 4]`."
  },
  {
    "id": 312,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [10, 20, 30]\nv.insert(1, 15)\nprint(v)",
    "options": {
      "A": "[15, 10, 20, 30]",
      "B": "[10, 15, 20, 30]",
      "C": "[10, 20, 15, 30]",
      "D": "[10, 1, 20, 30]"
    },
    "correct": "B",
    "explanation_ar": "إدراج `15` في الفهرس `1` يزيح `20` و `30` لليمين: `[10, 15, 20, 30]`.",
    "explanation_en": "Inserting `15` at index `1` yields `[10, 15, 20, 30]`."
  },
  {
    "id": 313,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "Which method adds one element to the END of a list?",
    "question_ar": "أي دالة تضيف عنصرًا واحدًا إلى نهاية القائمة؟",
    "code": "",
    "options": {
      "A": "insert()",
      "B": "append()",
      "C": "extend()",
      "D": "add()"
    },
    "correct": "B",
    "explanation_ar": "`append()` تضيف عنصراً واحداً في نهاية القائمة.",
    "explanation_en": "`append()` adds a single element to the end of a list."
  },
  {
    "id": 314,
    "part": 2,
    "type": "MCQ",
    "topic": "lists_basics",
    "topicLabel": "Lists: Indexing, Slicing & Methods (L9)",
    "question_en": "The index of the first element of a list is:",
    "question_ar": "فهرس أول عنصر في القائمة هو:",
    "code": "",
    "options": {
      "A": "It depends on the list",
      "B": "-1",
      "C": "1",
      "D": "0"
    },
    "correct": "D",
    "explanation_ar": "الترقيم في قوائم بايثون يبدأ من الفهرس `0`.",
    "explanation_en": "Python uses zero-based indexing (`0`)."
  },
  {
    "id": 315,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [3, 5, 7]\nprint(sum(v), len(v))",
    "options": {
      "A": "3 15",
      "B": "15 7",
      "C": "7 3",
      "D": "15 3"
    },
    "correct": "D",
    "explanation_ar": "المجموع `3+5+7 = 15` والطول `3`: `15 3`.",
    "explanation_en": "`sum(v)` is `15` and `len(v)` is `3`."
  },
  {
    "id": 316,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [4, 9, 1]\nprint(max(v) - min(v))",
    "options": {
      "A": "3",
      "B": "8",
      "C": "5",
      "D": "9"
    },
    "correct": "B",
    "explanation_ar": "`max(v) = 9` و `min(v) = 1`، والفرق `9 - 1 = 8`.",
    "explanation_en": "`9 - 1 == 8`."
  },
  {
    "id": 317,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [2, 4, 6]\nprint(sum(v) / len(v))",
    "options": {
      "A": "12",
      "B": "4",
      "C": "4.0",
      "D": "3.0"
    },
    "correct": "C",
    "explanation_ar": "`12 / 3` بالقسمة العادية `/` تعطي `float` أي `4.0`.",
    "explanation_en": "`12 / 3` yields `4.0`."
  },
  {
    "id": 318,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [1, 2, 3]\nprint([x * 3 for x in v])",
    "options": {
      "A": "[1, 2, 3]",
      "B": "[3, 6, 9]",
      "C": "[3]",
      "D": "[1, 2, 3, 1, 2, 3, 1, 2, 3]"
    },
    "correct": "B",
    "explanation_ar": "تضرب كل عنصر على حدة في 3: `[3, 6, 9]`.",
    "explanation_en": "List comprehension multiplies each item by 3: `[3, 6, 9]`."
  },
  {
    "id": 319,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [5, 12, 8, 20]\nprint([x for x in v if x >= 10])",
    "options": {
      "A": "[12, 20]",
      "B": "[True, False]",
      "C": "[5, 8]",
      "D": "[12, 8, 20]"
    },
    "correct": "A",
    "explanation_ar": "العناصر التي قيمتها `>= 10` هي `[12, 20]`.",
    "explanation_en": "Filters elements `>= 10`: `[12, 20]`."
  },
  {
    "id": 320,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "print([i * i for i in range(4)])",
    "options": {
      "A": "[0, 2, 4, 6]",
      "B": "[0, 1, 4, 9]",
      "C": "[0, 1, 2, 3]",
      "D": "[1, 4, 9, 16]"
    },
    "correct": "B",
    "explanation_ar": "مربعات `0, 1, 2, 3` هي `[0, 1, 4, 9]`.",
    "explanation_en": "Squares of `0, 1, 2, 3` are `[0, 1, 4, 9]`."
  },
  {
    "id": 321,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [3, 8, 2, 7]\nc = 0\nfor x in v:\n    if x > 5:\n        c += 1\nprint(c)",
    "options": {
      "A": "3",
      "B": "2",
      "C": "1",
      "D": "15"
    },
    "correct": "B",
    "explanation_ar": "العناصر الأكبر من 5 هما `8` و `7` (عنصران)، فتطبع `2`.",
    "explanation_en": "Two elements (`8` and `7`) are `> 5`."
  },
  {
    "id": 322,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [10, 20, 30]\nfor i, x in enumerate(v):\n    print(i, x, end=\" \")",
    "options": {
      "A": "0 1 2",
      "B": "1 10 2 20 3 30",
      "C": "0 10 1 20 2 30",
      "D": "10 20 30"
    },
    "correct": "C",
    "explanation_ar": "`enumerate` تبدأ الفهرس من `0` افتراضياً: `0 10 1 20 2 30`.",
    "explanation_en": "`enumerate` defaults to start=0: `0 10 1 20 2 30`."
  },
  {
    "id": 323,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "a = [\"x\", \"y\"]\nb = [1, 2]\nfor p, q in zip(a, b):\n    print(p + str(q), end=\" \")",
    "options": {
      "A": "xy 12",
      "B": "TypeError",
      "C": "x1 y2",
      "D": "x1 x2 y1 y2"
    },
    "correct": "C",
    "explanation_ar": "`zip` تدمج العناصر المتناظرة: `(\"x\", 1)` ثم `(\"y\", 2)`، فتطبع `x1 y2`.",
    "explanation_en": "`zip` pairs corresponding items: `x1 y2`."
  },
  {
    "id": 324,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "a = [1, 2, 3]\nb = [10, 20]\nprint(len(list(zip(a, b))))",
    "options": {
      "A": "2",
      "B": "5",
      "C": "Error",
      "D": "3"
    },
    "correct": "A",
    "explanation_ar": "`zip` تتوقف عند طول القائمة الأقصر (`b` طولها 2)، لذا الناتج `2`.",
    "explanation_en": "`zip` stops at the shortest iterable (`len(b) == 2`)."
  },
  {
    "id": 325,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [4, 7, 1]\nbest = v[0]\nfor x in v:\n    if x > best:\n        best = x\nprint(best)",
    "options": {
      "A": "12",
      "B": "4",
      "C": "1",
      "D": "7"
    },
    "correct": "D",
    "explanation_ar": "الحلقة تجد أكبر عنصر في القائمة وهو `7`.",
    "explanation_en": "Finds the maximum value in `v`, which is `7`."
  },
  {
    "id": 326,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [2, 3, 4]\np = 1\nfor x in v:\n    p *= x\nprint(p)",
    "options": {
      "A": "234",
      "B": "0",
      "C": "24",
      "D": "9"
    },
    "correct": "C",
    "explanation_ar": "حاصل ضرب العناصر: `2 * 3 * 4 = 24`.",
    "explanation_en": "Product of elements: `2 * 3 * 4 = 24`."
  },
  {
    "id": 327,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "w = [\"hi\", \"Python\", \"ok\"]\nprint([len(s) for s in w])",
    "options": {
      "A": "[hi, Python, ok]",
      "B": "10",
      "C": "[3]",
      "D": "[2, 6, 2]"
    },
    "correct": "D",
    "explanation_ar": "أطوال الكلمات `\"hi\"` (2) و `\"Python\"` (6) و `\"ok\"` (2): `[2, 6, 2]`.",
    "explanation_en": "Lengths of each string: `[2, 6, 2]`."
  },
  {
    "id": 328,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "What is the output?",
    "question_ar": "ما ناتج الكود؟",
    "code": "v = [1, 2, 3, 4]\nv2 = []\nfor x in v:\n    if x % 2:\n        v2.append(x)\nprint(v2)",
    "options": {
      "A": "[1, 3]",
      "B": "[1, 2, 3, 4]",
      "C": "[2, 4]",
      "D": "[]"
    },
    "correct": "A",
    "explanation_ar": "`x % 2` يكون `1` (أي `True`) للأعداد الفردية و `0` (`False`) للزوجية، فتُجمع الفردية `[1, 3]`.",
    "explanation_en": "`x % 2` is truthy (`1`) for odd numbers, producing `[1, 3]`."
  },
  {
    "id": 329,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "Which line builds a NEW list with the even numbers of v?",
    "question_ar": "أي سطر ينشئ قائمة جديدة بالأعداد الزوجية من v؟",
    "code": "",
    "options": {
      "A": "[x % 2 == 0 for x in v]",
      "B": "v.even()",
      "C": "[x for x in v if x % 2 == 0]",
      "D": "[for x in v if x % 2 == 0]"
    },
    "correct": "C",
    "explanation_ar": "الصيغة الصحيحة لـ list comprehension مع شرط تصفية هي `[x for x in v if x % 2 == 0]`.",
    "explanation_en": "Correct comprehension syntax with filter is `[x for x in v if x % 2 == 0]`."
  },
  {
    "id": 330,
    "part": 2,
    "type": "MCQ",
    "topic": "processing_lists",
    "topicLabel": "Processing Lists (L10)",
    "question_en": "zip(a, b) is used to:",
    "question_ar": "تُستخدم zip(a, b) من أجل:",
    "code": "",
    "options": {
      "A": "Compress a file",
      "B": "Join two lists into one longer list",
      "C": "Sort two lists",
      "D": "Loop over two lists together, item by item"
    },
    "correct": "D",
    "explanation_ar": "دالة `zip(a, b)` تُستخدم للمرور على قائمتين (أو أكثر) معاً عنصراً بعنصر في نفس الوقت.",
    "explanation_en": "`zip(a, b)` pairs elements from two lists so you can iterate over them together."
  }
];
