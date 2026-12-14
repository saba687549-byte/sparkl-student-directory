// SIMULATED data only: rebuilt from SIMULATED_sparkl_students.xlsx. No real child is represented.
// skill_grade uses a placeholder 1-5 scale until SparkL confirms its definitions.
const STUDENTS = [
 {
  "uid": "SIM-0001",
  "name": "Sim Learner 01",
  "centre": "Sim Centre North",
  "status": "active",
  "grades": {
   "Kannada": 4,
   "English": 3,
   "Mathematics": 4
  },
  "yearOfBirth": 2016,
  "enrolled": "2024-06-10",
  "language": "Kannada",
  "schoolGrade": {
   "2026-27": 4
  },
  "learning": [
   {
    "academic_year": "2025-26",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "English",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "English",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2025-26",
    "sessions_held": 150,
    "sessions_attended": 138
   },
   {
    "academic_year": "2026-27",
    "sessions_held": 62,
    "sessions_attended": 58
   }
  ],
  "entries": [
   {
    "date": "2026-10-14",
    "type": "Observation",
    "text": "Read a short sentence aloud without prompting."
   },
   {
    "date": "2026-06-20",
    "type": "Journey",
    "text": "Moved up to the afternoon reading group."
   }
  ]
 },
 {
  "uid": "SIM-0002",
  "name": "Sim Learner 02",
  "centre": "Sim Centre North",
  "status": "active",
  "grades": {
   "Kannada": 3,
   "English": 2,
   "Mathematics": 4
  },
  "yearOfBirth": 2015,
  "enrolled": "2024-06-10",
  "language": "Kannada",
  "schoolGrade": {
   "2026-27": 5
  },
  "learning": [
   {
    "academic_year": "2025-26",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "English",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "English",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2025-26",
    "sessions_held": 150,
    "sessions_attended": 121
   },
   {
    "academic_year": "2026-27",
    "sessions_held": 62,
    "sessions_attended": 52
   }
  ],
  "entries": [
   {
    "date": "2026-11-05",
    "type": "Observation",
    "text": "Stays on familiar words; avoids new Kannada passages."
   }
  ]
 },
 {
  "uid": "SIM-0003",
  "name": "Sim Learner 03",
  "centre": "Sim Centre East",
  "status": "active",
  "grades": {
   "Kannada": 3,
   "English": 2,
   "Mathematics": 2
  },
  "yearOfBirth": 2017,
  "enrolled": "2025-06-09",
  "language": "Kannada",
  "schoolGrade": {
   "2026-27": 3
  },
  "learning": [
   {
    "academic_year": "2025-26",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "English",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "English",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2025-26",
    "sessions_held": 120,
    "sessions_attended": 104
   },
   {
    "academic_year": "2026-27",
    "sessions_held": 62,
    "sessions_attended": 55
   }
  ],
  "entries": [
   {
    "date": "2025-08-20",
    "type": "Journey",
    "text": "Joined the centre."
   }
  ]
 },
 {
  "uid": "SIM-0004",
  "name": "Sim Learner 04",
  "centre": "Sim Centre East",
  "status": "active",
  "grades": {
   "Kannada": 5,
   "English": 4,
   "Mathematics": 4
  },
  "yearOfBirth": 2014,
  "enrolled": "2024-06-10",
  "language": "Kannada",
  "schoolGrade": {
   "2026-27": 6
  },
  "learning": [
   {
    "academic_year": "2025-26",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 5,
      "note": "Reads a story fluently / divides"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "English",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "English",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2025-26",
    "sessions_held": 150,
    "sessions_attended": 143
   },
   {
    "academic_year": "2026-27",
    "sessions_held": 62,
    "sessions_attended": 60
   }
  ],
  "entries": [
   {
    "date": "2026-10-30",
    "type": "Observation",
    "text": "Helps younger children with letters."
   },
   {
    "date": "2026-04-15",
    "type": "Journey",
    "text": "Took part in centre storytelling day."
   }
  ]
 },
 {
  "uid": "SIM-0005",
  "name": "Sim Learner 05",
  "centre": "Sim Centre South",
  "status": "active",
  "grades": {
   "Kannada": 2,
   "English": 1,
   "Mathematics": 3
  },
  "yearOfBirth": 2016,
  "enrolled": "2026-06-08",
  "language": "Telugu",
  "schoolGrade": {
   "2026-27": 4
  },
  "learning": [
   {
    "academic_year": "2026-27",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "English",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2026-27",
    "sessions_held": 55,
    "sessions_attended": 47
   }
  ],
  "entries": [
   {
    "date": "2026-06-08",
    "type": "Journey",
    "text": "Joined the centre; speaks Telugu at home."
   },
   {
    "date": "2026-11-12",
    "type": "Observation",
    "text": "Understands Kannada instructions better than she can read them."
   }
  ]
 },
 {
  "uid": "SIM-0006",
  "name": "Sim Learner 06",
  "centre": "Sim Centre South",
  "status": "active",
  "grades": {
   "Kannada": 3,
   "English": 2,
   "Mathematics": 3
  },
  "yearOfBirth": 2015,
  "enrolled": "2024-06-10",
  "language": "Kannada",
  "schoolGrade": {
   "2026-27": 5
  },
  "learning": [
   {
    "academic_year": "2025-26",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "English",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "English",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2025-26",
    "sessions_held": 150,
    "sessions_attended": 119
   },
   {
    "academic_year": "2026-27",
    "sessions_held": 62,
    "sessions_attended": 36
   }
  ],
  "entries": [
   {
    "date": "2026-11-18",
    "type": "Observation",
    "text": "Missed many sessions this term; engaged when present."
   }
  ]
 },
 {
  "uid": "SIM-0007",
  "name": "Sim Learner 07",
  "centre": "Sim Centre North",
  "status": "exited",
  "grades": {
   "Kannada": 2,
   "English": 1,
   "Mathematics": 2
  },
  "yearOfBirth": 2017,
  "enrolled": "2025-06-09",
  "language": "Kannada",
  "schoolGrade": {
   "2026-27": null
  },
  "learning": [
   {
    "academic_year": "2025-26",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "English",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 1,
      "note": "Recognises letters / numbers 1-9 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2025-26",
    "sessions_held": 110,
    "sessions_attended": 81
   }
  ],
  "entries": [
   {
    "date": "2026-03-10",
    "type": "Journey",
    "text": "Left the programme (simulated reason: relocation)."
   }
  ]
 },
 {
  "uid": "SIM-0008",
  "name": "Sim Learner 08",
  "centre": "Sim Centre East",
  "status": "active",
  "grades": {
   "Kannada": 4,
   "English": 3,
   "Mathematics": 3
  },
  "yearOfBirth": 2016,
  "enrolled": "2024-06-10",
  "language": "Kannada",
  "schoolGrade": {
   "2026-27": 4
  },
  "learning": [
   {
    "academic_year": "2025-26",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Kannada",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 4,
      "note": "Reads a paragraph / multiplies"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "English",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 2,
      "note": "Reads words / numbers to 99 with support"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "English",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2025-26",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2025-09-12",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-02-20",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   },
   {
    "academic_year": "2026-27",
    "subject": "Mathematics",
    "assessments": [
     {
      "date": "2026-09-11",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     },
     {
      "date": "2026-11-27",
      "skill_grade": 3,
      "note": "Reads short sentences / adds and subtracts"
     }
    ]
   }
  ],
  "attendance": [
   {
    "academic_year": "2025-26",
    "sessions_held": 150,
    "sessions_attended": 132
   },
   {
    "academic_year": "2026-27",
    "sessions_held": 62,
    "sessions_attended": 54
   }
  ],
  "entries": [
   {
    "date": "2026-11-20",
    "type": "Observation",
    "text": "Struggles to carry over in subtraction."
   }
  ]
 }
];
