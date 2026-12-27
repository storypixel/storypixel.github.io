/* GOLDEN FIXTURE (8-a-side) — snapshot of the parser output for the example
 * plays. Regenerated intentionally; the parity test compares parser output to
 * this so behavioral regressions are caught. Regenerate with tests/gen-golden.js. */
(function(g){ g.DB_PLAYS = {
  "away": {
    "id": "away",
    "name": "Away",
    "badge": "3-ball defense",
    "call": "\"Away, Maya\"",
    "desc": "We hold three balls. The call names our thrower, here Maya (our 6), because numbers count THEIR line, not ours. Only their loaded attackers take the line. When they throw and fall back, our three holders press up about halfway and Maya throws cross-court from the wing. She picks her own target, usually whoever just threw. In Mirror, position picks our thrower; in Away, the call does.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Their loaded attackers take the line",
        "summary": "to the line · 1 pump fake",
        "dur": 1,
        "moves": [
          {
            "team": "them",
            "n": 2,
            "to": [
              25,
              42
            ]
          },
          {
            "team": "them",
            "n": 4,
            "to": [
              50,
              42
            ]
          },
          {
            "team": "them",
            "n": 6,
            "to": [
              75,
              42
            ]
          }
        ],
        "fakes": [
          {
            "team": "them",
            "n": 4,
            "reps": 1
          }
        ]
      },
      {
        "label": "They throw",
        "summary": "throw at 2",
        "dur": 0.9,
        "throws": [
          {
            "from": {
              "team": "them",
              "n": 4
            },
            "to": {
              "team": "us",
              "n": 2
            },
            "outcome": "dodged",
            "curve": 14
          }
        ],
        "dodges": [
          {
            "team": "us",
            "n": 2
          }
        ]
      },
      {
        "label": "We press up halfway as their attackers fall back — the called wing counters",
        "summary": "to halfway · to deep · throw at 4",
        "dur": 1.2,
        "moves": [
          {
            "team": "us",
            "n": 4,
            "to": [
              10,
              75
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              50,
              75
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              90,
              75
            ]
          },
          {
            "team": "them",
            "n": 2,
            "to": [
              25,
              25
            ]
          },
          {
            "team": "them",
            "n": 4,
            "to": [
              50,
              25
            ]
          },
          {
            "team": "them",
            "n": 6,
            "to": [
              75,
              25
            ]
          }
        ],
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 6
            },
            "to": {
              "team": "them",
              "n": 4
            }
          }
        ]
      }
    ]
  },
  "crash": {
    "id": "crash",
    "name": "Crash",
    "badge": "majority press",
    "call": "\"Crash\"",
    "desc": "For when we have more players than they do. Every ball-holder charges the line together and all throw at ONE called target. Balls arriving together from different angles are nearly impossible to dodge or catch. We start it; we don't wait on the other team.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Crash — every holder charges the line together",
        "summary": "to the line",
        "dur": 1,
        "moves": [
          {
            "team": "us",
            "n": 3,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              50,
              58
            ]
          },
          {
            "team": "us",
            "n": 7,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "All balls on the called target",
        "summary": "throw at 5",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 3
            },
            "to": {
              "team": "them",
              "n": 5
            },
            "curve": -24
          },
          {
            "from": {
              "team": "us",
              "n": 5
            },
            "to": {
              "team": "them",
              "n": 5
            }
          },
          {
            "from": {
              "team": "us",
              "n": 7
            },
            "to": {
              "team": "them",
              "n": 5
            },
            "curve": 24
          }
        ]
      }
    ]
  },
  "green-light": {
    "id": "green-light",
    "name": "Green Light",
    "badge": "designated thrower",
    "call": "\"Green Light, Jordan\"",
    "desc": "Every ball-holder parleys and takes the line together, but only the player named in the call throws. The rest hold their balls as cover. Here 2, 4 and 6 hold, and Jordan (our 4) has the green light.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Ball-holders parley",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 2,
            "to": [
              43.5,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              87
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              56.5,
              87
            ]
          }
        ]
      },
      {
        "label": "All ball-holders take the line together",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 2,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              58
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Only the green-lit player throws, the rest hold",
        "summary": "throw at 4",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 4
            },
            "to": {
              "team": "them",
              "n": 4
            }
          }
        ]
      }
    ]
  },
  "home": {
    "id": "home",
    "name": "Home",
    "badge": "3-ball defense",
    "call": "\"Home, Dana\"",
    "desc": "We hold three balls. The call names our thrower, here Dana (our 5), because numbers count THEIR line, not ours. As their attack takes the line, Dana reads the throw and pre-counters from where she stands, hitting the thrower before their ball lands. She picks her own target.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "They bring it up to the line",
        "summary": "to the line · 1 pump fake",
        "dur": 1,
        "moves": [
          {
            "team": "them",
            "n": 2,
            "to": [
              25,
              42
            ]
          },
          {
            "team": "them",
            "n": 4,
            "to": [
              50,
              42
            ]
          },
          {
            "team": "them",
            "n": 6,
            "to": [
              75,
              42
            ]
          }
        ],
        "fakes": [
          {
            "team": "them",
            "n": 4,
            "reps": 1
          }
        ]
      },
      {
        "label": "Home — pre-counter beats their throw",
        "summary": "throw at 5 & 4",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "them",
              "n": 4
            },
            "to": {
              "team": "us",
              "n": 5
            },
            "outcome": "dodged",
            "curve": 14
          },
          {
            "from": {
              "team": "us",
              "n": 5
            },
            "to": {
              "team": "them",
              "n": 4
            }
          }
        ],
        "dodges": [
          {
            "team": "us",
            "n": 5
          }
        ]
      }
    ]
  },
  "insides": {
    "id": "insides",
    "name": "Inside",
    "badge": "4-ball",
    "call": "\"Inside 5, 1\"",
    "desc": "Four balls. The call gives the target, then the pump fakes: 5, 1 means the 5th from the left, one fake. All four ball-holders parley and take the line. They fake together to pull the block, then the two middle holders throw at the target.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": true
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": true
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              40.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              46.75,
              87
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              53.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              59.75,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              41.666666666666664,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              58.333333333333336,
              58
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — one pump fake in unison to pull the block",
        "summary": "1 pump fake",
        "dur": 1.1,
        "fakes": [
          {
            "team": "us",
            "n": 1,
            "reps": 1
          },
          {
            "team": "us",
            "n": 4,
            "reps": 1
          },
          {
            "team": "us",
            "n": 5,
            "reps": 1
          },
          {
            "team": "us",
            "n": 8,
            "reps": 1
          }
        ]
      },
      {
        "label": "Step 4 — inside 5, 1: the two middles release",
        "summary": "throw at 5",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 4
            },
            "to": {
              "team": "them",
              "n": 5
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 5
            },
            "to": {
              "team": "them",
              "n": 5
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "insides-3": {
    "id": "insides-3",
    "name": "Inside — 3 balls",
    "badge": "3-ball",
    "call": "\"Inside 5, 1\"",
    "desc": "Inside with three balls. 5, 1 means the 5th from the left, one fake. All three ball-holders parley, take the line and fake together. Then the two middle holders throw at the target.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": true
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": true
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              43.5,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              87
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              56.5,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — one pump fake in unison to pull the block",
        "summary": "1 pump fake",
        "dur": 1.1,
        "fakes": [
          {
            "team": "us",
            "n": 1,
            "reps": 1
          },
          {
            "team": "us",
            "n": 4,
            "reps": 1
          },
          {
            "team": "us",
            "n": 5,
            "reps": 1
          }
        ]
      },
      {
        "label": "Step 4 — inside 5, 1: the two middles release",
        "summary": "throw at 5",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 4
            },
            "to": {
              "team": "them",
              "n": 5
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 5
            },
            "to": {
              "team": "them",
              "n": 5
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "kill-left": {
    "id": "kill-left",
    "name": "Kill Left",
    "badge": "left kill",
    "call": "\"Kill left 2, 2\"",
    "desc": "The call gives the target, then the pump fakes: 2, 2 means the 2nd from the left, two fakes. All four ball-holders parley and take the line. They fake twice together to freeze the defense, then the two left holders throw at the target.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 3,
            "to": [
              40.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              46.75,
              87
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              53.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              59.75,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 3,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              41.666666666666664,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              58.333333333333336,
              58
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — two pump fakes in unison (freeze the defense)",
        "summary": "2 pump fakes",
        "dur": 1.2,
        "fakes": [
          {
            "team": "us",
            "n": 3,
            "reps": 2
          },
          {
            "team": "us",
            "n": 4,
            "reps": 2
          },
          {
            "team": "us",
            "n": 5,
            "reps": 2
          },
          {
            "team": "us",
            "n": 6,
            "reps": 2
          }
        ]
      },
      {
        "label": "Step 4 — kill left on 2: the two left holders release",
        "summary": "throw at 2",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 3
            },
            "to": {
              "team": "them",
              "n": 2
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 4
            },
            "to": {
              "team": "them",
              "n": 2
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "kill-left-3": {
    "id": "kill-left-3",
    "name": "Kill Left — 3 balls",
    "badge": "left kill",
    "call": "\"Kill left 2, 2\"",
    "desc": "Kill Left with three balls. 2, 2 means the 2nd from the left, two fakes. All three ball-holders parley, take the line and fake twice together. Then the two leftmost throw at the target.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": true
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 3,
            "to": [
              43.5,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              87
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              56.5,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 3,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — two pump fakes in unison (freeze the defense)",
        "summary": "2 pump fakes",
        "dur": 1.2,
        "fakes": [
          {
            "team": "us",
            "n": 3,
            "reps": 2
          },
          {
            "team": "us",
            "n": 4,
            "reps": 2
          },
          {
            "team": "us",
            "n": 5,
            "reps": 2
          }
        ]
      },
      {
        "label": "Step 4 — kill left on 2: the two left holders release",
        "summary": "throw at 2",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 3
            },
            "to": {
              "team": "them",
              "n": 2
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 4
            },
            "to": {
              "team": "them",
              "n": 2
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "kill-right": {
    "id": "kill-right",
    "name": "Kill Right",
    "badge": "right kill",
    "call": "\"Kill right 7, 2\"",
    "desc": "Kill Left from the other side. 7, 2 means the 7th from the left, two fakes. All four ball-holders parley and take the line. They fake twice together to freeze the defense, then the two right holders throw at the target.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 3,
            "to": [
              40.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              46.75,
              87
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              53.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              59.75,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 3,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              41.666666666666664,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              58.333333333333336,
              58
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — two pump fakes in unison (freeze the defense)",
        "summary": "2 pump fakes",
        "dur": 1.2,
        "fakes": [
          {
            "team": "us",
            "n": 3,
            "reps": 2
          },
          {
            "team": "us",
            "n": 4,
            "reps": 2
          },
          {
            "team": "us",
            "n": 5,
            "reps": 2
          },
          {
            "team": "us",
            "n": 6,
            "reps": 2
          }
        ]
      },
      {
        "label": "Step 4 — kill right on 7: the two right holders release",
        "summary": "throw at 7",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 5
            },
            "to": {
              "team": "them",
              "n": 7
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 6
            },
            "to": {
              "team": "them",
              "n": 7
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "kill-right-3": {
    "id": "kill-right-3",
    "name": "Kill Right — 3 balls",
    "badge": "right kill",
    "call": "\"Kill right 7, 2\"",
    "desc": "Kill Right with three balls. 7, 2 means the 7th from the left, two fakes. All three ball-holders parley, take the line and fake twice together. Then the two rightmost throw at the target.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": true
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 4,
            "to": [
              43.5,
              87
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              50,
              87
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              56.5,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 4,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              50,
              58
            ]
          },
          {
            "team": "us",
            "n": 6,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — two pump fakes in unison (freeze the defense)",
        "summary": "2 pump fakes",
        "dur": 1.2,
        "fakes": [
          {
            "team": "us",
            "n": 4,
            "reps": 2
          },
          {
            "team": "us",
            "n": 5,
            "reps": 2
          },
          {
            "team": "us",
            "n": 6,
            "reps": 2
          }
        ]
      },
      {
        "label": "Step 4 — kill right on 7: the two right holders release",
        "summary": "throw at 7",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 5
            },
            "to": {
              "team": "them",
              "n": 7
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 6
            },
            "to": {
              "team": "them",
              "n": 7
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "middle": {
    "id": "middle",
    "name": "Middle",
    "badge": "1-ball defense",
    "call": "\"Middle\"",
    "desc": "Down to one ball: it goes to a player in the middle, who takes an offensive position to bait throws and win the ball back. They almost never throw that last ball.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": true
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": true
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "They bring it up; we pass to the middle",
        "summary": "to the middle · to the line · pass",
        "dur": 1,
        "moves": [
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              87
            ]
          },
          {
            "team": "them",
            "n": 2,
            "to": [
              25,
              42
            ]
          },
          {
            "team": "them",
            "n": 3,
            "to": [
              37.5,
              42
            ]
          },
          {
            "team": "them",
            "n": 6,
            "to": [
              50,
              42
            ]
          },
          {
            "team": "them",
            "n": 7,
            "to": [
              62.5,
              42
            ]
          },
          {
            "team": "them",
            "n": 8,
            "to": [
              75,
              42
            ]
          }
        ],
        "passes": [
          {
            "from": {
              "team": "us",
              "n": 1
            },
            "to": {
              "team": "us",
              "n": 4
            }
          }
        ]
      },
      {
        "label": "Bait — two of them bite, he dodges both",
        "summary": "throw at 4",
        "dur": 1.1,
        "throws": [
          {
            "from": {
              "team": "them",
              "n": 3
            },
            "to": {
              "team": "us",
              "n": 4
            },
            "outcome": "dodged",
            "curve": -12
          },
          {
            "from": {
              "team": "them",
              "n": 6
            },
            "to": {
              "team": "us",
              "n": 4
            },
            "outcome": "dodged",
            "curve": 12
          }
        ],
        "dodges": [
          {
            "team": "us",
            "n": 4
          },
          {
            "team": "us",
            "n": 4
          }
        ]
      }
    ]
  },
  "mirror": {
    "id": "mirror",
    "name": "Mirror",
    "badge": "3-ball defense",
    "call": "\"Mirror\"",
    "desc": "We hold three balls: left, middle and right. They throw one ball. As they fall back, our three holders step up about halfway, and whoever matches the thrower's spot throws back: left answers left, middle answers middle, right answers right. Everyone else holds. If they throw several at once, reset. No one is named in the call; position decides.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": true
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": true
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Their loaded attackers take the line; middle shows",
        "summary": "to the line · 1 pump fake",
        "dur": 1,
        "moves": [
          {
            "team": "them",
            "n": 2,
            "to": [
              25,
              42
            ]
          },
          {
            "team": "them",
            "n": 4,
            "to": [
              50,
              42
            ]
          },
          {
            "team": "them",
            "n": 6,
            "to": [
              75,
              42
            ]
          }
        ],
        "fakes": [
          {
            "team": "them",
            "n": 4,
            "reps": 1
          }
        ]
      },
      {
        "label": "Their middle throws",
        "summary": "throw at 4",
        "dur": 0.9,
        "throws": [
          {
            "from": {
              "team": "them",
              "n": 4
            },
            "to": {
              "team": "us",
              "n": 4
            },
            "outcome": "dodged",
            "curve": 14
          }
        ],
        "dodges": [
          {
            "team": "us",
            "n": 4
          }
        ]
      },
      {
        "label": "Their attackers fall back — we step up about halfway, middle answers middle",
        "summary": "to deep · to halfway · throw at 4",
        "dur": 1.1,
        "moves": [
          {
            "team": "them",
            "n": 2,
            "to": [
              25,
              25
            ]
          },
          {
            "team": "them",
            "n": 4,
            "to": [
              50,
              25
            ]
          },
          {
            "team": "them",
            "n": 6,
            "to": [
              75,
              25
            ]
          },
          {
            "team": "us",
            "n": 1,
            "to": [
              10,
              75
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              75
            ]
          },
          {
            "team": "us",
            "n": 7,
            "to": [
              90,
              75
            ]
          }
        ],
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 4
            },
            "to": {
              "team": "them",
              "n": 4
            }
          }
        ]
      }
    ]
  },
  "outsides": {
    "id": "outsides",
    "name": "Outsides",
    "badge": "4-ball",
    "call": "\"Outsides 4, 1\"",
    "desc": "Four balls. The call gives the target, then the pump fakes: 4, 1 means the 4th from the left, one fake. All four ball-holders parley and take the line. They fake together to pull the block, then both corners throw at the target from opposite angles.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": true
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": true
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": true
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              40.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              46.75,
              87
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              53.25,
              87
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              59.75,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              41.666666666666664,
              58
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              58.333333333333336,
              58
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — one pump fake in unison to pull the block",
        "summary": "1 pump fake",
        "dur": 1.1,
        "fakes": [
          {
            "team": "us",
            "n": 1,
            "reps": 1
          },
          {
            "team": "us",
            "n": 4,
            "reps": 1
          },
          {
            "team": "us",
            "n": 5,
            "reps": 1
          },
          {
            "team": "us",
            "n": 8,
            "reps": 1
          }
        ]
      },
      {
        "label": "Step 4 — outsides 4, 1: the two corners release",
        "summary": "throw at 4",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 1
            },
            "to": {
              "team": "them",
              "n": 4
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 8
            },
            "to": {
              "team": "them",
              "n": 4
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "outsides-3": {
    "id": "outsides-3",
    "name": "Outsides — 3 balls",
    "badge": "3-ball",
    "call": "\"Outsides 4, 1\"",
    "desc": "Outsides with three balls. 4, 1 means the 4th from the left, one fake. All three ball-holders parley, take the line and fake together. Then both corners throw at the target from opposite angles.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": true
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": true
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": true
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": true
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": true
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": true
        }
      ],
      "balls": []
    },
    "steps": [
      {
        "label": "Step 1 — ball-holders parley tightly in the middle",
        "summary": "parley: call play and choose target",
        "dur": 0.8,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              43.5,
              87
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              87
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              56.5,
              87
            ]
          }
        ]
      },
      {
        "label": "Step 2 — ball-holders fan to the front line",
        "summary": "to the line",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 1,
            "to": [
              25,
              58
            ]
          },
          {
            "team": "us",
            "n": 4,
            "to": [
              50,
              58
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              75,
              58
            ]
          }
        ]
      },
      {
        "label": "Step 3 — one pump fake in unison to pull the block",
        "summary": "1 pump fake",
        "dur": 1.1,
        "fakes": [
          {
            "team": "us",
            "n": 1,
            "reps": 1
          },
          {
            "team": "us",
            "n": 4,
            "reps": 1
          },
          {
            "team": "us",
            "n": 8,
            "reps": 1
          }
        ]
      },
      {
        "label": "Step 4 — outsides 4, 1: the two corners release",
        "summary": "throw at 4",
        "dur": 1,
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 1
            },
            "to": {
              "team": "them",
              "n": 4
            },
            "curve": -12
          },
          {
            "from": {
              "team": "us",
              "n": 8
            },
            "to": {
              "team": "them",
              "n": 4
            },
            "curve": 12
          }
        ]
      }
    ]
  },
  "pitch-back": {
    "id": "pitch-back",
    "name": "Pitch Back",
    "badge": "opening rush",
    "call": "\"Pitch back\"",
    "desc": "Opening rush. Our two players on the right grab our three center-line balls (one grabs two, one grabs one). As they fall back, one pitches a ball to an attacker, who steps up and hits one of their rushers on the way back.",
    "setup": {
      "us": [
        {
          "n": 1,
          "x": 2,
          "y": 95,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 95,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 95,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 95,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 95,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 95,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 95,
          "ball": false
        }
      ],
      "them": [
        {
          "n": 1,
          "x": 2,
          "y": 5,
          "ball": false
        },
        {
          "n": 2,
          "x": 15.714285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 3,
          "x": 29.428571428571427,
          "y": 5,
          "ball": false
        },
        {
          "n": 4,
          "x": 43.14285714285714,
          "y": 5,
          "ball": false
        },
        {
          "n": 5,
          "x": 56.857142857142854,
          "y": 5,
          "ball": false
        },
        {
          "n": 6,
          "x": 70.57142857142857,
          "y": 5,
          "ball": false
        },
        {
          "n": 7,
          "x": 84.28571428571428,
          "y": 5,
          "ball": false
        },
        {
          "n": 8,
          "x": 98,
          "y": 5,
          "ball": false
        }
      ],
      "balls": [
        {
          "id": "uR1",
          "x": 80,
          "y": 50,
          "side": "us"
        },
        {
          "id": "uR2",
          "x": 88,
          "y": 50,
          "side": "us"
        },
        {
          "id": "uR3",
          "x": 96,
          "y": 50,
          "side": "us"
        },
        {
          "id": "tL1",
          "x": 4,
          "y": 50,
          "side": "them"
        },
        {
          "id": "tL2",
          "x": 12,
          "y": 50,
          "side": "them"
        },
        {
          "id": "tL3",
          "x": 20,
          "y": 50,
          "side": "them"
        }
      ]
    },
    "steps": [
      {
        "label": "Rush — the two on the right grab our three (2 + 1)",
        "summary": "to the line · grab",
        "dur": 1.3,
        "moves": [
          {
            "team": "us",
            "n": 7,
            "to": [
              84.28571428571428,
              58
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              98,
              58
            ]
          },
          {
            "team": "them",
            "n": 1,
            "to": [
              2,
              42
            ]
          },
          {
            "team": "them",
            "n": 2,
            "to": [
              15.714285714285714,
              42
            ]
          }
        ],
        "grabs": [
          {
            "team": "us",
            "n": 8,
            "balls": [
              "uR3",
              "uR2"
            ]
          },
          {
            "team": "us",
            "n": 7,
            "balls": [
              "uR1"
            ]
          },
          {
            "team": "them",
            "n": 1,
            "balls": [
              "tL1",
              "tL2"
            ]
          },
          {
            "team": "them",
            "n": 2,
            "balls": [
              "tL3"
            ]
          }
        ]
      },
      {
        "label": "Pitch back — rushers fall back as the attacker steps up",
        "summary": "to deep · move · pass",
        "dur": 0.9,
        "moves": [
          {
            "team": "us",
            "n": 7,
            "to": [
              84.28571428571428,
              75
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              98,
              75
            ]
          },
          {
            "team": "us",
            "n": 5,
            "to": [
              56.857142857142854,
              68
            ]
          },
          {
            "team": "them",
            "n": 1,
            "to": [
              2,
              25
            ]
          },
          {
            "team": "them",
            "n": 2,
            "to": [
              15.714285714285714,
              25
            ]
          }
        ],
        "passes": [
          {
            "from": {
              "team": "us",
              "n": 8
            },
            "to": {
              "team": "us",
              "n": 5
            }
          }
        ]
      },
      {
        "label": "Free look — hit a rusher falling back",
        "summary": "fall back · throw at 2",
        "dur": 1,
        "moves": [
          {
            "team": "us",
            "n": 7,
            "to": [
              84.28571428571428,
              95
            ]
          },
          {
            "team": "us",
            "n": 8,
            "to": [
              98,
              95
            ]
          },
          {
            "team": "them",
            "n": 1,
            "to": [
              2,
              5
            ]
          },
          {
            "team": "them",
            "n": 2,
            "to": [
              15.714285714285714,
              5
            ]
          }
        ],
        "throws": [
          {
            "from": {
              "team": "us",
              "n": 5
            },
            "to": {
              "team": "them",
              "n": 2
            }
          }
        ]
      }
    ]
  }
}; })(typeof window!=="undefined"?window:globalThis);
