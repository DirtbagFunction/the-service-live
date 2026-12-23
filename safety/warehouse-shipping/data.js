/* Words for the games, the quiz, the placard and the sign-off sheet. Written by the generator; every sentence is checked against the source it names. */
window.KIT = {
 "slug": "warehouse-shipping",
 "url": "https://the-service.live/safety/warehouse-shipping/",
 "short": "Warehouse safety",
 "games": [
  {
   "type": "spot",
   "id": "g1",
   "h": "Spot the hazards",
   "intro": "This warehouse has five hazards. Find them all.",
   "img": "img/floor.svg",
   "iw": 1200,
   "ih": 1320,
   "alt": "Drawing of a warehouse: boxes piled in front of an exit door; a round safety mirror; a storage rack; a forklift with its forks and a load raised high, a worker standing under the load, and a second person riding on the back of the forklift; and a marked walkway with a puddle in it and a tall stack of boxes that leans over.",
   "items": [
    {
     "id": "exit",
     "at": [
      71,
      9,
      28,
      52
     ],
     "n": "Look at the exit door",
     "ok": 1,
     "t": "Boxes block the exit. Nothing may be put in an exit route, not even for a short time.",
     "s": [
      "src-x"
     ]
    },
    {
     "id": "under",
     "at": [
      53,
      28,
      16.5,
      48
     ],
     "n": "Look at the worker near the forks",
     "ok": 1,
     "t": "A worker is under the raised load. Nobody may stand or walk under raised forks, loaded or empty.",
     "s": [
      "src-t"
     ]
    },
    {
     "id": "rider",
     "at": [
      10,
      37,
      13,
      28
     ],
     "n": "Look at the back of the forklift",
     "ok": 1,
     "t": "Someone is riding on the back. Never ride along unless you are allowed to and there is a seat for you.",
     "s": [
      "src-t",
      "src-nf"
     ]
    },
    {
     "id": "lean",
     "at": [
      72,
      63,
      25,
      34
     ],
     "n": "Look at the tall stack of boxes",
     "ok": 1,
     "t": "This stack leans, and it stands in the walkway. Stacks must be stable, and not so high that they can slide or fall over. Walkways must be kept clear. Stay away from it and tell someone.",
     "s": [
      "src-m",
      "src-y"
     ]
    },
    {
     "id": "wet",
     "at": [
      13,
      84,
      39,
      14
     ],
     "n": "Look at the floor in the walkway",
     "ok": 1,
     "t": "A puddle where people walk. Floors must be kept free of spills. Tell your supervisor. If it cannot be fixed right away, it has to be blocked off.",
     "s": [
      "src-s",
      "src-y"
     ]
    },
    {
     "id": "mirror",
     "at": [
      45,
      1,
      15,
      17
     ],
     "n": "Look at the round mirror",
     "good": 1,
     "t": "The mirror is good: it can help drivers and people on foot see each other at blind corners.",
     "s": [
      "src-nf"
     ]
    },
    {
     "id": "rack",
     "at": [
      2,
      20,
      24,
      16
     ],
     "n": "Look at the storage rack",
     "t": "The rack is not one of the hazards here. Keep looking.",
     "s": []
    }
   ]
  },
  {
   "type": "order",
   "id": "g2",
   "h": "A safe lift, step by step",
   "intro": "You need to pick up a box and turn to put it on a cart. Put the four steps in order.",
   "steps": [
    {
     "t": "Test the load: is it steady, and how heavy is it?",
     "short": "Test",
     "s": [
      "src-l"
     ]
    },
    {
     "t": "Get a secure grip with both hands",
     "short": "Grip",
     "s": [
      "src-l"
     ]
    },
    {
     "t": "Push up with your legs, load close to your body",
     "short": "Lift",
     "s": [
      "src-l"
     ]
    },
    {
     "t": "Step to one side to turn, do not twist",
     "short": "Turn",
     "s": [
      "src-l"
     ]
    }
   ],
   "end": {
    "t": "That is it: test, grip, lift with your legs, step to turn. Too heavy or unsteady? Use equipment or ask a partner.",
    "s": [
     "src-l"
    ]
   }
  },
  {
   "type": "pick",
   "id": "g3",
   "h": "OK or not OK?",
   "intro": "Eight moments from a shift. Is it OK, or not?",
   "ask": "What do you say?",
   "opts": [
    "OK",
    "Not OK"
   ],
   "cols": "two",
   "look": "wide",
   "cards": [
    {
     "q": "You take a shortcut under the raised forks. They are empty.",
     "pic": "img/c1.svg",
     "alt": "",
     "a": "Not OK",
     "t": "Not OK. Nobody may walk or stand under raised forks, loaded or empty.",
     "s": [
      "src-t"
     ]
    },
    {
     "q": "You wait in the marked walkway until the forklift has passed.",
     "pic": "img/c2.svg",
     "alt": "",
     "a": "OK",
     "t": "OK. Stay in the marked walkways if you can, and never step out in front of a moving forklift.",
     "s": [
      "src-y",
      "src-nt"
     ]
    },
    {
     "q": "The conveyor jams. You reach in quickly while it is running.",
     "pic": "img/c3.svg",
     "alt": "",
     "a": "Not OK",
     "t": "Not OK. Never clear a jam while the conveyor has power. Stop it and call someone trained to lock it out. A stop button is not a lockout.",
     "s": [
      "src-c1",
      "src-lo"
     ]
    },
    {
     "q": "You cut a box open and move the blade away from your body.",
     "pic": "img/c4.svg",
     "alt": "",
     "a": "OK",
     "t": "OK. Always cut away from your body.",
     "s": [
      "src-y"
     ]
    },
    {
     "q": "You park a pallet in front of the exit, just for two minutes.",
     "pic": "img/c5.svg",
     "alt": "",
     "a": "Not OK",
     "t": "Not OK. Nothing may be put in an exit route, not even for a short time.",
     "s": [
      "src-x"
     ]
    },
    {
     "q": "A trailer is at the dock with no wheel chocks. A forklift is about to drive in.",
     "pic": "img/c6.svg",
     "alt": "",
     "a": "Not OK",
     "t": "Not OK. The truck's brakes must be set and its rear wheels chocked first. Speak up.",
     "s": [
      "src-t",
      "src-y"
     ]
    },
    {
     "q": "A box is too heavy for you. You ask a coworker, and you both talk through the lift first.",
     "pic": "img/c7.svg",
     "alt": "",
     "a": "OK",
     "t": "OK. A partner can cut the load in half. Talking it through avoids surprise moves.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "You carry boxes piled so high that you cannot see over them.",
     "pic": "img/c8.svg",
     "alt": "",
     "a": "Not OK",
     "t": "Not OK. Do not carry loads that block your view.",
     "s": [
      "src-l"
     ]
    }
   ],
   "end": {
    "t": "If you see something that is not OK, tell a supervisor.",
    "s": [
     "src-y"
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
     "q": "The forks are raised and empty. May you walk under them?",
     "o": [
      "No, never",
      "Yes, because they are empty",
      "Yes, if you are quick"
     ],
     "t": "Nobody may walk or stand under raised forks, loaded or empty.",
     "s": [
      "src-t"
     ]
    },
    {
     "q": "A coworker offers you a ride on the back of the forklift. What do you say?",
     "o": [
      "No, thanks",
      "Yes, if it goes slowly",
      "Yes, but only inside the building"
     ],
     "t": "Never ride along unless you are allowed to and there is a seat for you.",
     "s": [
      "src-t",
      "src-nf"
     ]
    },
    {
     "q": "What pushes the load up when you lift?",
     "o": [
      "Your legs",
      "Your back",
      "Your arms, stretched out"
     ],
     "t": "Push up with your legs, not your upper body or back, and keep the load close.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "Which way do you cut with a box cutter?",
     "o": [
      "Away from your body",
      "Toward your body",
      "Toward your other hand"
     ],
     "t": "Cut away from your body.",
     "s": [
      "src-y"
     ]
    },
    {
     "q": "You need to put a pallet down for five minutes. What is right?",
     "o": [
      "Keep it out of aisles and away from exits",
      "In front of the exit is fine, if you come back soon",
      "In the aisle is fine, if you put a cone on it"
     ],
     "t": "Exit routes must stay clear, even for a short time. Aisles must be kept clear too.",
     "s": [
      "src-x",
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
     "q": "What must be done before a forklift drives into a trailer?",
     "o": [
      "Brakes set and rear wheels chocked",
      "The radio turned off",
      "The trailer painted"
     ],
     "t": "The truck's brakes must be set, and wheel chocks put under its rear wheels.",
     "s": [
      "src-t"
     ]
    },
    {
     "q": "A box is jammed on the conveyor. What do you do?",
     "o": [
      "Stop it and call someone trained to clear it",
      "Reach in fast while it runs",
      "Push it with your foot"
     ],
     "t": "Never clear a jam while the conveyor has power. A stop button is not a lockout.",
     "s": [
      "src-c1",
      "src-lo"
     ]
    },
    {
     "q": "You need to turn with a box in your hands. How?",
     "o": [
      "Step to one side",
      "Twist at the waist",
      "Swing the box around"
     ],
     "t": "Do not twist your body. Step to one side to turn.",
     "s": [
      "src-l"
     ]
    }
   ]
  },
  {
   "name": "In a week",
   "day": 7,
   "q": [
    {
     "q": "Who may drive a forklift?",
     "o": [
      "Only people who are trained and evaluated for it",
      "Anyone with a car license",
      "Anyone, if the boss is not there"
     ],
     "t": "Operators must complete forklift training and an evaluation first. Outside farming, nobody under 18 may use a forklift. This page is not that training.",
     "s": [
      "src-t",
      "src-nf"
     ]
    },
    {
     "q": "What is your power zone for lifting?",
     "o": [
      "Above the knees, below the shoulders, close to the body",
      "Above the shoulders",
      "From the floor to the knees"
     ],
     "t": "Lift there if you can.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "Why should you never step out in front of a moving forklift?",
     "o": [
      "If it stops suddenly, the load can fall on you",
      "The driver may lose the way",
      "The forklift may get dirty"
     ],
     "t": "In one case a worker stepped in front of a forklift. It stopped suddenly, the load fell off and broke his leg.",
     "s": [
      "src-nt"
     ]
    }
   ]
  },
  {
   "name": "In a month",
   "day": 30,
   "q": [
    {
     "q": "A stack of boxes is leaning. What do you do?",
     "o": [
      "Stay away from it and tell someone",
      "Lean on it to push it straight",
      "Take a box from the bottom"
     ],
     "t": "Stacks must be stable and secure against sliding or collapse.",
     "s": [
      "src-m",
      "src-y"
     ]
    },
    {
     "q": "When should you find out where the conveyor's emergency stop is?",
     "o": [
      "Before you need it",
      "When something gets caught",
      "Never, only the operator needs it"
     ],
     "t": "Everyone who works there should know the shut-off switches and safety devices.",
     "s": [
      "src-c2"
     ]
    },
    {
     "q": "Water on the floor cannot be cleaned up right away. What has to happen?",
     "o": [
      "The spot is blocked off so nobody walks there",
      "People are told to walk faster",
      "Nothing, water dries"
     ],
     "t": "A floor hazard that cannot be fixed right away must be guarded until it is.",
     "s": [
      "src-s"
     ]
    }
   ]
  }
 ],
 "placard": {
  "intro": "A sign for the shipping floor: the rules for people on foot, with your own walkway, reporting contact and emergency number.",
  "head": "SAFETY INSTRUCTIONS",
  "color": "green",
  "h": "Forklifts work here",
  "first": {
   "t": "On foot? Keep out of the forklift's way.",
   "s": [
    "src-nf"
   ]
  },
  "steps": [
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M22 4L10 96M78 4l12 92\" stroke=\"#000\" stroke-width=\"6\" stroke-dasharray=\"14 8\"/><g transform=\"translate(50 84) scale(1.25)\"><circle cx=\"0\" cy=\"-52\" r=\"8\"/><path d=\"M-10 -40h20l4 22h-7l-1 18h-12l-1 -18h-7z\"/><\/g><\/svg>",
    "b": "WALK",
    "t": "in the marked walkway. Keep it clear.",
    "s": [
     "src-y",
     "src-m"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M4 50Q50 4 96 50 50 96 4 50z\" fill=\"none\" stroke=\"#000\" stroke-width=\"7\"/><circle cx=\"50\" cy=\"50\" r=\"17\"/><\/svg>",
    "b": "LOOK",
    "t": "at corners and crossings. Do not count on the horn.",
    "s": [
     "src-t",
     "src-y"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M14 6v88M22 6v88M22 24h66\" stroke=\"#000\" stroke-width=\"6\"/><path d=\"M36 4h42v17H36z\"/><g transform=\"translate(58 94) scale(1.02)\"><circle cx=\"0\" cy=\"-52\" r=\"8\"/><path d=\"M-10 -40h20l4 22h-7l-1 18h-12l-1 -18h-7z\"/><\/g><circle cx=\"58\" cy=\"65\" r=\"29\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\"/><path d=\"M38 45L78 85\" stroke=\"#fff\" stroke-width=\"10\"/><circle cx=\"58\" cy=\"65\" r=\"29\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M38 45L78 85\" stroke=\"#000\" stroke-width=\"5\"/><\/svg>",
    "b": "NEVER UNDER",
    "t": "raised forks, loaded or empty",
    "s": [
     "src-t"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M22 58h38v-8L52 18h6l14 40v16H22zM26 14h36v7H26z\"/><circle cx=\"32\" cy=\"80\" r=\"10\"/><circle cx=\"62\" cy=\"80\" r=\"10\"/><path d=\"M79 14v72h19\" stroke=\"#000\" stroke-width=\"5\" fill=\"none\"/><g transform=\"translate(20 56) scale(0.62)\"><circle cx=\"0\" cy=\"-52\" r=\"8\"/><path d=\"M-10 -40h20l4 22h-7l-1 18h-12l-1 -18h-7z\"/><\/g><circle cx=\"20\" cy=\"36\" r=\"17\" fill=\"none\" stroke=\"#fff\" stroke-width=\"9\"/><path d=\"M8 24L32 48\" stroke=\"#fff\" stroke-width=\"10\"/><circle cx=\"20\" cy=\"36\" r=\"17\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M8 24L32 48\" stroke=\"#000\" stroke-width=\"5\"/><\/svg>",
    "b": "NO RIDERS",
    "t": "Only trained operators drive.",
    "s": [
     "src-t"
    ]
   }
  ],
  "ticks": {
   "legend": "Also at this spot (optional)",
   "look": "lines",
   "none": {
    "t": "See a hazard? Report it to {report}.",
    "s": [
     "src-y"
    ]
   },
   "opts": [
    {
     "k": "dock",
     "label": "Dock edge",
     "t": "Dock edge: stay back unless you are working there, trained and allowed.",
     "s": [
      "src-f"
     ]
    },
    {
     "k": "trailer",
     "label": "Trailers",
     "t": "Trailers: brakes set and rear wheels chocked before a forklift drives in.",
     "s": [
      "src-t"
     ]
    },
    {
     "k": "conveyor",
     "label": "Conveyor",
     "t": "Conveyor jam: stop it. Never reach in, even when it is stopped. Call someone trained to lock it out. Know where the emergency stop is.",
     "s": [
      "src-c1",
      "src-lo",
      "src-c2"
     ]
    },
    {
     "k": "cutter",
     "label": "Box cutters",
     "t": "Box cutters: cut away from your body.",
     "s": [
      "src-y"
     ]
    },
    {
     "k": "exit",
     "label": "Exit",
     "t": "Exit: put nothing in the way, not even for a minute.",
     "s": [
      "src-x"
     ]
    }
   ]
  },
  "fields": [
   {
    "name": "company",
    "label": "Company name (optional)",
    "max": 44,
    "ph": "Example Freight LLC",
    "row": "Company",
    "optional": 1
   },
   {
    "name": "walk",
    "label": "Where people should walk",
    "max": 60,
    "ph": "Green lane along the north wall",
    "row": "Walkway"
   },
   {
    "name": "report",
    "label": "Whom to tell about a hazard",
    "max": 44,
    "ph": "Shift lead, ext. 12",
    "value": "your supervisor",
    "row": "Report hazards to"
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
  "qr": "#forklift",
  "qrText": "Scan: one-minute refresher",
  "fine": "Not forklift operator training."
 },
 "signoff": {
  "h": "Warehouse and shipping floor: sign-off sheet",
  "topic": "forklifts and people on foot, docks and trailers, lifting and stacking, box cutters, conveyors, aisles and exits.",
  "col": "Shown walkways and exits",
  "fine": {
   "t": "This is not forklift operator training. Operators must be trained and evaluated as 29 CFR 1910.178(l) requires.",
   "s": [
    "src-t"
   ]
  }
 },
 "src": {
  "src-nf": "NIOSH: forklifts",
  "src-y": "NIOSH: retail workers",
  "src-t": "OSHA 1910.178",
  "src-nt": "NIOSH: forklift talk",
  "src-f": "OSHA 1910.28",
  "src-s": "OSHA 1910.22",
  "src-tr": "OSHA 1910.30",
  "src-db": "OSHA 1910.26",
  "src-l": "NIOSH: lifting",
  "src-m": "OSHA 1910.176",
  "src-yb": "NIOSH: retail injuries",
  "src-c1": "NIOSH: conveyor death 1",
  "src-lo": "OSHA 1910.147",
  "src-c2": "NIOSH: conveyor death 2",
  "src-c3": "NIOSH: precast plants",
  "src-x": "OSHA 1910.37",
  "src-fl": "NIOSH: falls",
  "src-g": "OSHA 1910.212"
 }
};
