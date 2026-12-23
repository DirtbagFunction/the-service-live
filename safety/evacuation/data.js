/* Words for the games, the quiz, the placard and the sign-off sheet. Written by the generator; every sentence is checked against the source it names. */
window.KIT = {
 "slug": "evacuation",
 "url": "https://the-service.live/safety/evacuation/",
 "short": "Evacuation",
 "games": [
  {
   "type": "spot",
   "id": "g1",
   "h": "Could you get out?",
   "intro": "This hallway has four problems. Find them all.",
   "img": "img/hall.svg",
   "iw": 1200,
   "ih": 1320,
   "alt": "Drawing of a hallway: an exit door with boxes stacked in front of it; a second exit door with a chain and padlock; a third exit door whose sign is half covered by a red sale poster; a red fire alarm pull box; a cart with a box in the middle of the path; and a phone high on the wall.",
   "items": [
    {
     "id": "boxes",
     "at": [
      1,
      18,
      27,
      54
     ],
     "n": "Look at the left exit door",
     "ok": 1,
     "t": "Boxes block the exit. Nothing may be put in an exit route, not even for a short time.",
     "s": [
      "src-m"
     ]
    },
    {
     "id": "chain",
     "at": [
      34,
      18,
      21,
      42
     ],
     "n": "Look at the middle exit door",
     "ok": 1,
     "t": "A chain and a lock on an exit. You must always be able to open an exit door from the inside without a key.",
     "s": [
      "src-d"
     ]
    },
    {
     "id": "sign",
     "at": [
      67,
      12,
      27,
      18
     ],
     "n": "Look at the sign over the right exit door",
     "ok": 1,
     "t": "A poster covers the exit sign. Exit signs must be easy to see.",
     "s": [
      "src-m"
     ]
    },
    {
     "id": "cart",
     "at": [
      34,
      66,
      36,
      27
     ],
     "n": "Look at the cart",
     "ok": 1,
     "t": "A cart in the path. An exit route must be clear all the time, not only the door.",
     "s": [
      "src-m"
     ]
    },
    {
     "id": "alarm",
     "at": [
      56.5,
      31,
      11.5,
      15
     ],
     "n": "Look at the red box on the wall",
     "good": 1,
     "t": "A fire alarm that nothing blocks. That is right. Keep looking.",
     "s": []
    },
    {
     "id": "phone",
     "at": [
      24.5,
      1,
      13,
      15.5
     ],
     "n": "Look at the phone",
     "t": "The phone is not one of the problems here. Keep looking.",
     "s": []
    }
   ]
  },
  {
   "type": "pick",
   "id": "g2",
   "h": "What do you do?",
   "intro": "Short scenes from an evacuation. Six each time.",
   "ask": "",
   "opts": [],
   "cols": "",
   "n": 6,
   "cards": [
    {
     "q": "You feel the door. It is hot.",
     "o": [
      "Leave it closed and use the second way out",
      "Open it quickly",
      "Open it a little to look"
     ],
     "t": "Leave it closed. Fire may be on the other side.",
     "s": [
      "src-rf"
     ]
    },
    {
     "q": "Smoke hangs under the ceiling in the hallway. Near the floor you can still see. This is your way out.",
     "o": [
      "Crawl low, under the smoke",
      "Run through it",
      "Stand up and hold your breath"
     ],
     "t": "Get down and crawl low, under the smoke, to the exit.",
     "s": [
      "src-rf"
     ]
    },
    {
     "q": "You are on the third floor. The elevator is right here, and it is empty.",
     "o": [
      "Take the stairs",
      "Take the elevator, it is faster",
      "Wait for someone to decide"
     ],
     "t": "Take the stairs, unless the fire department tells you to use the elevator.",
     "s": [
      "src-ue"
     ]
    },
    {
     "q": "You are outside. A coworker is not at the meeting place.",
     "o": [
      "Tell the fire department where they might be",
      "Run back in to look",
      "Go home, they must have left"
     ],
     "t": "Tell the fire department. Do not go back in.",
     "s": [
      "src-ue",
      "src-rf"
     ]
    },
    {
     "q": "You are outside, and your phone is still on your desk.",
     "o": [
      "Leave it and stay at the meeting place",
      "Go back in, it only takes a minute",
      "Send someone else to get it"
     ],
     "t": "Stay at the meeting place. Things can wait.",
     "s": [
      "src-ue"
     ]
    },
    {
     "q": "A pallet stands in front of the back exit. \"Only for five minutes,\" someone says.",
     "o": [
      "It has to move now",
      "Five minutes is fine",
      "Fine, if someone watches it"
     ],
     "t": "Nothing may be put in an exit route, not even for a short time.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "Fire blocks your nearest exit.",
     "o": [
      "Use the other exit",
      "Wait by the first one",
      "Try to run past the fire"
     ],
     "t": "Use the second way out. That is what it is for.",
     "s": [
      "src-d"
     ]
    },
    {
     "q": "Smoke fills the hall, and you cannot get out of the room.",
     "o": [
      "Close the door, cover vents and cracks, call 911, signal at a window",
      "Open the door for air",
      "Hide under a desk and wait"
     ],
     "t": "Close the door, cover vents and cracks, call 911, say where you are, and signal at a window.",
     "s": [
      "src-rf"
     ]
    },
    {
     "q": "The fire alarm rings. You think it is only a drill.",
     "o": [
      "Leave as if it is real",
      "Finish your work first",
      "Ask around if it is real"
     ],
     "t": "Leave. A small flame can become a major fire in less than 30 seconds.",
     "s": [
      "src-rf",
      "src-a"
     ]
    }
   ],
   "end": {
    "t": "Two ways out, low under smoke, stairs, and meet outside.",
    "s": [
     "src-d",
     "src-rf",
     "src-ue"
    ]
   }
  },
  {
   "type": "order",
   "id": "g3",
   "h": "You find a fire: what first?",
   "intro": "The fire is growing. Tap the steps in the right order.",
   "steps": [
    {
     "t": "Start leaving right away",
     "short": "Leave",
     "s": [
      "src-ff"
     ]
    },
    {
     "t": "Pull the alarm on your way out, to warn everyone",
     "short": "Alarm",
     "s": [
      "src-ue"
     ]
    },
    {
     "t": "Take the stairs and go outside",
     "short": "Stairs",
     "s": [
      "src-ue"
     ]
    },
    {
     "t": "Go to the meeting place, stay there, and call 911 or report it the way your plan says",
     "short": "Meet, call",
     "s": [
      "src-ue",
      "src-p"
     ]
    },
    {
     "t": "Tell the person who counts that you are there",
     "short": "Counted",
     "s": [
      "src-p"
     ]
    }
   ],
   "end": {
    "t": "Right. Our tip: do not wait for the count to call.",
    "s": [
     "src-ue",
     "src-rf",
     "src-p"
    ]
   }
  }
 ],
 "quiz": [
  {
   "name": "Now",
   "day": 0,
   "q": [
    {
     "q": "How many ways out should you know from where you work?",
     "o": [
      "At least two",
      "One is enough",
      "None, just follow the others"
     ],
     "t": "Know at least two, so you can use the other if one is blocked.",
     "s": [
      "src-ue",
      "src-d"
     ]
    },
    {
     "q": "The fire alarm goes off. Elevator or stairs?",
     "o": [
      "Stairs",
      "Elevator",
      "Whichever is closer"
     ],
     "t": "Take the stairs, unless the fire department tells you to use the elevator.",
     "s": [
      "src-ue"
     ]
    },
    {
     "q": "You are safely outside. What now?",
     "o": [
      "Go to the meeting place and stay there",
      "Go home",
      "Go back in to help"
     ],
     "t": "Go to the meeting place and stay there, so everyone can be counted.",
     "s": [
      "src-ue",
      "src-p"
     ]
    },
    {
     "q": "You feel a closed door and it is hot. What do you do?",
     "o": [
      "Leave it closed and go another way",
      "Open it fast",
      "Pour water on it"
     ],
     "t": "Leave it closed and use your second way out.",
     "s": [
      "src-rf"
     ]
    },
    {
     "q": "May boxes stand in front of an exit door for ten minutes?",
     "o": [
      "No, never",
      "Yes, if it is a short time",
      "Yes, if you can climb over them"
     ],
     "t": "Nothing may be put in an exit route, not even for a short time.",
     "s": [
      "src-m"
     ]
    }
   ]
  },
  {
   "name": "Tomorrow",
   "day": 1,
   "q": [
    {
     "q": "Your other exit is blocked. Here smoke hangs under the ceiling, but near the floor you can still see. How do you go?",
     "o": [
      "Crawl low, under it",
      "Walk upright and fast",
      "Wait until it clears"
     ],
     "t": "Get down and crawl low, under the smoke, to the exit.",
     "s": [
      "src-rf"
     ]
    },
    {
     "q": "An exit door needs a key from the inside. Is that OK?",
     "o": [
      "No, report it now",
      "Yes, if a manager has the key",
      "Yes, at night"
     ],
     "t": "You must always be able to open an exit door from the inside without a key.",
     "s": [
      "src-d"
     ]
    },
    {
     "q": "What does your workplace plan tell you?",
     "o": [
      "How to get out and how people are counted",
      "Only who the boss is",
      "Only the opening hours"
     ],
     "t": "It says how to report an emergency, how to get out, and how everyone is counted.",
     "s": [
      "src-p"
     ]
    }
   ]
  },
  {
   "name": "In a week",
   "day": 7,
   "q": [
    {
     "q": "Someone is still inside. What do you do?",
     "o": [
      "Tell the fire department where they might be",
      "Go in and get them",
      "Say nothing and hope"
     ],
     "t": "Tell the fire department. Do not go back in.",
     "s": [
      "src-ue",
      "src-rf"
     ]
    },
    {
     "q": "What kills more people in a fire?",
     "o": [
      "Smoke and toxic gases",
      "Flames",
      "Falling things"
     ],
     "t": "Smoke and toxic gases kill more people than flames do.",
     "s": [
      "src-rf"
     ]
    },
    {
     "q": "A closet door looks just like an exit. What should be done?",
     "o": [
      "Mark it, for example \"Closet\" or \"Not an Exit\"",
      "Lock everyone out",
      "Nothing, people will find out"
     ],
     "t": "A door that could be mistaken for an exit must be marked.",
     "s": [
      "src-m"
     ]
    }
   ]
  },
  {
   "name": "In a month",
   "day": 30,
   "q": [
    {
     "q": "You cannot get out of the room. What is right?",
     "o": [
      "Close the door, cover vents and cracks, call 911",
      "Open the door to let the smoke out",
      "Break the lights"
     ],
     "t": "Close the door, cover vents and cracks to keep smoke out, call 911, say where you are, and signal at a window.",
     "s": [
      "src-rf"
     ]
    },
    {
     "q": "Why do we do drills?",
     "o": [
      "To see what people know and what is missing",
      "To take a break",
      "Because alarms need noise"
     ],
     "t": "Practice shows whether people know what to do, and what the plan is missing.",
     "s": [
      "src-re"
     ]
    },
    {
     "q": "Your workplace must have an emergency action plan. When does your employer go over it with you?",
     "o": [
      "When it is first made, when you start, and when it or your part changes",
      "Only after a fire",
      "Every five years"
     ],
     "t": "When the plan is first made, when you start the job, and when the plan or your part in it changes.",
     "s": [
      "src-p"
     ]
    }
   ]
  }
 ],
 "placard": {
  "intro": "A sign for your hallway or break room: what to do when the fire alarm sounds, your two ways out, and where to meet.",
  "head": "EMERGENCY EXIT PLAN",
  "color": "green",
  "h": "Fire alarm? Get out.",
  "first": {
   "t": "Go to the meeting place below. Stay there until the fire department, or the person your plan names, says it is safe.",
   "s": [
    "src-ue",
    "src-p",
    "src-rf"
   ]
  },
  "steps": [
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 8h44v84H10z\" fill=\"none\" stroke=\"#000\" stroke-width=\"7\"/><path d=\"M34 50h52M68 30l20 20-20 20\" fill=\"none\" stroke=\"#000\" stroke-width=\"9\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><\/svg>",
    "b": "LEAVE",
    "t": "now. One way blocked? Use the other.",
    "s": [
     "src-rf",
     "src-d"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M6 92V74h20V56h20V38h20V20h28v72z\"/><\/svg>",
    "b": "STAIRS",
    "t": "not the elevator, unless the fire department says so.",
    "s": [
     "src-ue"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M6 10q10 16 22 6 10 14 22 4 10 14 22 2 12 12 22-6\" fill=\"none\" stroke=\"#000\" stroke-width=\"7\" stroke-linecap=\"round\"/><circle cx=\"76\" cy=\"56\" r=\"10\"/><path d=\"M62 66L30 68 14 90M34 70l10 20M62 66l6 24\" fill=\"none\" stroke=\"#000\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><\/svg>",
    "b": "LOW",
    "t": "Smoke? Use the other way. If you must go through, crawl under it. Door hot or smoky? Leave it closed.",
    "s": [
     "src-rf",
     "src-d"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"34\" cy=\"34\" r=\"10\"/><circle cx=\"66\" cy=\"34\" r=\"10\"/><path d=\"M20 76V60q0-12 14-12t14 12v16zM52 76V60q0-12 14-12t14 12v16z\"/><path d=\"M6 6l14 14M94 6L80 20M6 94l14-14M94 94L80 80\" stroke=\"#000\" stroke-width=\"7\"/><\/svg>",
    "b": "MEET",
    "t": "outside. Call {emergency}. Be counted. Do not go back in.",
    "s": [
     "src-ue",
     "src-p"
    ]
   }
  ],
  "boxes": [
   {
    "h": "Someone missing?",
    "t": "Tell the fire department where they might be.",
    "s": [
     "src-ue"
    ]
   },
   {
    "h": "Keep exits clear",
    "t": "Nothing in the way, not even for a short time.",
    "s": [
     "src-m"
    ]
   }
  ],
  "fields": [
   {
    "name": "company",
    "label": "Company name (optional)",
    "max": 44,
    "ph": "Example Bakery LLC",
    "row": "Company",
    "optional": 1
   },
   {
    "name": "meet",
    "label": "Meeting place outside",
    "max": 60,
    "ph": "Flagpole across the parking lot",
    "value": "",
    "row": "Meeting place"
   },
   {
    "name": "exit1",
    "label": "Nearest exit",
    "max": 60,
    "ph": "Front door",
    "row": "Nearest exit"
   },
   {
    "name": "exit2",
    "label": "Second exit",
    "max": 60,
    "ph": "Back door by the loading dock",
    "row": "Second exit"
   },
   {
    "name": "count",
    "label": "Who counts people",
    "max": 44,
    "ph": "Shift lead",
    "row": "Who counts"
   },
   {
    "name": "emergency",
    "label": "Emergency number",
    "max": 20,
    "type": "tel",
    "value": "911",
    "row": "Emergency"
   }
  ],
  "qr": "#alarm",
  "qrText": "Learn it before you need it: scan"
 },
 "signoff": {
  "h": "Evacuation: sign-off sheet",
  "topic": "two ways out, keeping exits clear, the alarm, stairs, smoke, the meeting place, and being counted.",
  "col": "Shown both exits and meeting place",
  "fine": {
   "t": "OSHA rules for exit routes and emergency action plans: 29 CFR 1910.36, 1910.37 and 1910.38.",
   "s": [
    "src-p",
    "src-m"
   ]
  }
 },
 "src": {
  "src-d": "OSHA 1910.36",
  "src-m": "OSHA 1910.37",
  "src-p": "OSHA 1910.38",
  "src-a": "OSHA 1910.165",
  "src-ue": "USFA: escape plans",
  "src-rf": "Ready.gov: fires",
  "src-re": "Ready.gov: exercises",
  "src-uw": "USFA: workplace fires",
  "src-ff": "OSHA eTool: fight or flee"
 }
};
