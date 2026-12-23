/* Words for the games, the quiz, the placard and the sign-off sheet. Written by the generator; every sentence is checked against the source it names. */
window.KIT = {
 "slug": "tornado",
 "url": "https://the-service.live/safety/tornado/",
 "short": "Tornado",
 "games": [
  {
   "type": "pick",
   "id": "g1",
   "h": "Would you shelter here?",
   "intro": "A tornado warning sounds. You see the ground floor of a sturdy building, with one place lit up. Is it a good place to shelter?",
   "ask": "Good place, or not here?",
   "opts": [
    "Good place",
    "Not here"
   ],
   "cols": "two",
   "look": "wide",
   "cards": [
    {
     "q": "The warehouse floor",
     "pic": "img/p-ware.svg",
     "alt": "Floor plan with one place lit up: The warehouse floor",
     "a": "Not here",
     "t": "A big open room. Do not shelter in one. When a wide roof is held up only by the outside walls, it can come down.",
     "s": [
      "src-du",
      "src-cd"
     ]
    },
    {
     "q": "The elevator",
     "pic": "img/p-lift.svg",
     "alt": "Floor plan with one place lit up: The elevator",
     "a": "Not here",
     "t": "Not the elevator. If the power goes out, you could be trapped in it.",
     "s": [
      "src-sp"
     ]
    },
    {
     "q": "The restroom: inside, no windows",
     "pic": "img/p-rest.svg",
     "alt": "Floor plan with one place lit up: The restroom: inside, no windows",
     "a": "Good place",
     "t": "A good place: a small inside room with no windows, on the lowest floor.",
     "s": [
      "src-ww",
      "src-sp"
     ]
    },
    {
     "q": "The closet: inside, no windows",
     "pic": "img/p-closet.svg",
     "alt": "Floor plan with one place lit up: The closet: inside, no windows",
     "a": "Good place",
     "t": "A good place: small, inside, no windows, lowest floor.",
     "s": [
      "src-ww",
      "src-r"
     ]
    },
    {
     "q": "The cafeteria",
     "pic": "img/p-cafe.svg",
     "alt": "Floor plan with one place lit up: The cafeteria",
     "a": "Not here",
     "t": "A large open room, and it has big windows. Do not go there.",
     "s": [
      "src-du",
      "src-r"
     ]
    },
    {
     "q": "The office with the windows",
     "pic": "img/p-office.svg",
     "alt": "Floor plan with one place lit up: The office with the windows",
     "a": "Not here",
     "t": "Windows and an outside wall. Flying debris is the greatest danger. Go further inside.",
     "s": [
      "src-r",
      "src-sp"
     ]
    },
    {
     "q": "The lobby with the glass front",
     "pic": "img/p-lobby.svg",
     "alt": "Floor plan with one place lit up: The lobby with the glass front",
     "a": "Not here",
     "t": "A glass front and outside doors. Stay away from them.",
     "s": [
      "src-r"
     ]
    },
    {
     "q": "The delivery truck outside",
     "pic": "img/p-truck.svg",
     "alt": "Floor plan with one place lit up: The delivery truck outside",
     "a": "Not here",
     "t": "A vehicle is one of the worst places to be. Cars, buses and trucks are easily tossed by the wind.",
     "s": [
      "src-cd"
     ]
    }
   ],
   "end": {
    "t": "Small, inside, no windows, lowest floor. Which room is that where you work?",
    "s": [
     "src-ww",
     "src-r"
    ]
   }
  },
  {
   "type": "order",
   "id": "g2",
   "h": "The warning sounds: what do you do?",
   "intro": "You are at work, and the tornado warning sounds. Put the four steps in order.",
   "steps": [
    {
     "t": "Stop what you are doing. Do not wait to see the tornado",
     "short": "Stop",
     "s": [
      "src-cp"
     ]
    },
    {
     "t": "Go to the shelter, quickly and calmly",
     "short": "Go",
     "s": [
      "src-du"
     ]
    },
    {
     "t": "In the shelter, crouch down low and cover your head and neck",
     "short": "Down",
     "s": [
      "src-sp",
      "src-r"
     ]
    },
    {
     "t": "Stay until the threat is over. Keep listening",
     "short": "Stay",
     "s": [
      "src-af"
     ]
    }
   ],
   "end": {
    "t": "That is it: stop, go, down, stay. Ask today where your own shelter is.",
    "s": [
     "src-cp",
     "src-du",
     "src-sp",
     "src-r",
     "src-af"
    ]
   }
  },
  {
   "type": "pick",
   "id": "g3",
   "h": "Get ready, or go now?",
   "intro": "Eight moments. Do you get ready, or do you take shelter right now?",
   "ask": "What do you do?",
   "opts": [
    "Get ready",
    "Take shelter now"
   ],
   "cols": "two",
   "look": "wide",
   "cards": [
    {
     "q": "Your weather app says: tornado watch.",
     "pic": "img/w1.svg",
     "alt": "",
     "a": "Get ready",
     "t": "A watch means tornadoes are possible. Go over the plan, check the shelter, and be ready to move fast.",
     "s": [
      "src-ww"
     ]
    },
    {
     "q": "Your phone says: tornado warning.",
     "pic": "img/w2.svg",
     "alt": "",
     "a": "Take shelter now",
     "t": "A warning means a tornado was seen or shows on radar. Go now.",
     "s": [
      "src-cp"
     ]
    },
    {
     "q": "The radio says: tornadoes are possible here until 9 pm.",
     "pic": "img/w3.svg",
     "alt": "",
     "a": "Get ready",
     "t": "Possible means a watch. Get ready and keep listening.",
     "s": [
      "src-ww",
      "src-cp"
     ]
    },
    {
     "q": "The radio says: radar shows a tornado, and your area is in the warning.",
     "pic": "img/w4.svg",
     "alt": "",
     "a": "Take shelter now",
     "t": "Seen on radar means a warning. Do not wait until you can see it yourself.",
     "s": [
      "src-cp"
     ]
    },
    {
     "q": "No alert yet. You hear a loud roar, like a freight train.",
     "pic": "img/w5.svg",
     "alt": "",
     "a": "Take shelter now",
     "t": "That is a sign of a tornado. Some strike before there is time for a warning.",
     "s": [
      "src-cd",
      "src-cp"
     ]
    },
    {
     "q": "You see a cloud that turns and hangs down like a funnel.",
     "pic": "img/w6.svg",
     "alt": "",
     "a": "Take shelter now",
     "t": "A turning, funnel-shaped cloud is a sign of a tornado. Take cover right away.",
     "s": [
      "src-cd",
      "src-cp"
     ]
    },
    {
     "q": "The alert says: tornado emergency.",
     "pic": "img/w7.svg",
     "alt": "",
     "a": "Take shelter now",
     "t": "The highest tornado alert there is: a violent tornado is on the ground. Get to the safest place you can reach, right now.",
     "s": [
      "src-ww"
     ]
    },
    {
     "q": "There is a watch, and you do not know where the shelter is.",
     "pic": "img/w8.svg",
     "alt": "",
     "a": "Get ready",
     "t": "A watch is the time to find out. Ask now, and check the way there.",
     "s": [
      "src-ww"
     ]
    }
   ],
   "end": {
    "t": "Watch: get ready. Warning, or any sign of a tornado: go.",
    "s": [
     "src-ww",
     "src-cp"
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
     "q": "What does a tornado warning mean?",
     "o": [
      "A tornado was seen or shows on radar: shelter now",
      "Tornadoes are possible later today",
      "The tornado is over"
     ],
     "t": "Warning means take shelter right away.",
     "s": [
      "src-cp"
     ]
    },
    {
     "q": "What does a tornado watch mean?",
     "o": [
      "Tornadoes are possible: get ready",
      "Go outside and watch the sky",
      "A tornado is on the ground"
     ],
     "t": "Watch means be prepared: go over the plan and be ready to act fast.",
     "s": [
      "src-ww"
     ]
    },
    {
     "q": "Which of these is the best place to shelter?",
     "o": [
      "A small inside room on the lowest floor",
      "A big open room",
      "A room with a good view outside"
     ],
     "t": "An inside room on the lowest floor of a sturdy building, away from windows.",
     "s": [
      "src-ww"
     ]
    },
    {
     "q": "You are in the shelter. What do you do with your arms?",
     "o": [
      "Cover my head and neck",
      "Hold the door open",
      "Fold them and wait"
     ],
     "t": "Crouch down, and cover your head and neck with your arms.",
     "s": [
      "src-sp",
      "src-r"
     ]
    },
    {
     "q": "Should you open the windows before a tornado comes?",
     "o": [
      "No, stay away from them",
      "Yes, to let the pressure out",
      "Yes, but only one"
     ],
     "t": "Opening windows is an old myth. Stay away from windows and go to the shelter.",
     "s": [
      "src-sp",
      "src-r"
     ]
    }
   ]
  },
  {
   "name": "Tomorrow",
   "day": 1,
   "q": [
    {
     "q": "You are upstairs when the warning sounds. How do you get down?",
     "o": [
      "By the stairs",
      "By the elevator",
      "I wait upstairs by the window"
     ],
     "t": "Stay off the elevators: you could be trapped if the power goes out.",
     "s": [
      "src-sp"
     ]
    },
    {
     "q": "Why not shelter in a cafeteria or a gym?",
     "o": [
      "The wide roof can come down",
      "It is too noisy",
      "The floor is slippery"
     ],
     "t": "When a wide roof is held up only by the outside walls, the building can collapse.",
     "s": [
      "src-du",
      "src-cd"
     ]
    },
    {
     "q": "No alert, but you hear a roar like a freight train. What do you do?",
     "o": [
      "Take cover right away",
      "Wait for the alert",
      "Go outside to look"
     ],
     "t": "It can be a tornado. Some strike before there is time for a warning.",
     "s": [
      "src-cd",
      "src-cp"
     ]
    }
   ]
  },
  {
   "name": "In a week",
   "day": 7,
   "q": [
    {
     "q": "The tornado has passed. May you go back into the damaged part of the building?",
     "o": [
      "Not until the authorities say it is safe",
      "Yes, to get my things",
      "Yes, if I am quick"
     ],
     "t": "Stay out of damaged buildings until local authorities say they are safe.",
     "s": [
      "src-ca"
     ]
    },
    {
     "q": "A power line lies in a puddle. What do you do?",
     "o": [
      "Stay well away and report it",
      "Step over it",
      "Move it with a stick"
     ],
     "t": "Wires in a puddle may still carry electricity. Keep away and tell the electric company.",
     "s": [
      "src-sp",
      "src-ca"
     ]
    },
    {
     "q": "You are driving and a tornado is coming. Which of these should you never do?",
     "o": [
      "Try to outrun it",
      "Drive to the closest shelter",
      "Cover my head and neck if I cannot reach a shelter"
     ],
     "t": "Never try to outrun a tornado. Drive to the closest shelter. Never shelter under an overpass.",
     "s": [
      "src-cd"
     ]
    }
   ]
  },
  {
   "name": "In a month",
   "day": 30,
   "q": [
    {
     "q": "You smell gas inside after a tornado. What do you do?",
     "o": [
      "Get out, and call for help from outside",
      "Turn on the lights to look for the leak",
      "Light a match to see better"
     ],
     "t": "Get out right away. A spark, even from a light switch, can set off leaking gas.",
     "s": [
      "src-cl",
      "src-ca",
      "src-sp"
     ]
    },
    {
     "q": "You are trapped under debris. What helps rescuers find you?",
     "o": [
      "Banging on a pipe or wall, or a whistle",
      "Lighting a match",
      "Staying silent"
     ],
     "t": "Send a text, bang on a wall or pipe, or use a whistle.",
     "s": [
      "src-ca"
     ]
    },
    {
     "q": "When is the time to find out where your shelter is?",
     "o": [
      "Today, before there is an alert",
      "When the warning sounds",
      "After the tornado"
     ],
     "t": "Some warnings come with only a minute or two, or no time at all.",
     "s": [
      "src-sc"
     ]
    }
   ]
  }
 ],
 "placard": {
  "intro": "A sign that shows the way to your tornado shelter. Put in the shelter your workplace has chosen before you print it. The words already there are only for a sign with no place filled in. Print it, and post it where people will see it. Make a new sign for each spot: the way to the shelter is different from each one.",
  "head": "TORNADO: TAKE SHELTER",
  "color": "green",
  "h": "Tornado warning? Go now to: {place}. {way}",
  "first": {
   "t": "See a funnel or flying debris, or hear a roar like a train? Go now.",
   "s": [
    "src-cd",
    "src-cp"
   ]
  },
  "steps": [
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><circle cx=\"24\" cy=\"17\" r=\"10\"/><path d=\"M17 31h14l12 15 13 3-2 8-16-4-5-6-2 15 11 14 3 20h-10l-3-16-9-10-6 26H7l7-34 1-13-6 7-2 13H0l2-17z\"/><path d=\"M60 8h36v84H60zM60 50h12\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M70 66l7 8 13-17\" fill=\"none\" stroke=\"#000\" stroke-width=\"6\"/><path d=\"M66 28h22M81 20l8 8-8 8\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><\/svg>",
    "b": "GO",
    "t": "quickly and calmly. No elevators.",
    "s": [
     "src-du",
     "src-sp"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 10h80v80H10z\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M34 34h32v32H34z\" fill=\"#000\"/><path d=\"M41 50l7 8 12-16\" fill=\"none\" stroke=\"#fff\" stroke-width=\"5\"/><path d=\"M2 42l16 16M18 42L2 58M82 42l16 16M98 42L82 58M42 82l16 16M58 82L42 98M42 2l16 16M58 2L42 18\" stroke=\"#000\" stroke-width=\"5\"/><\/svg>",
    "b": "WHERE",
    "t": "Lowest floor of a sturdy building. Not in a big open room. Away from windows, doors and outside walls.",
    "s": [
     "src-cd",
     "src-du",
     "src-r"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M6 88h88\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M12 84q-6-10 6-14h16q-8-28 20-32 12-2 20 8l-10 12q-8-6-12 0-6 10-4 26z\"/><circle cx=\"72\" cy=\"66\" r=\"13\"/><path d=\"M88 20v24M80 36l8 9 8-9\" stroke=\"#000\" stroke-width=\"5\" fill=\"none\"/><\/svg>",
    "b": "DOWN",
    "t": "Crouch down low.",
    "s": [
     "src-sp"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M4 94h92\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M6 90q-6-16 12-20h12q-6-44 30-50 20-2 30 14L76 50q-10-8-18 2-6 12-4 38z\"/><circle cx=\"76\" cy=\"66\" r=\"18\"/><path d=\"M52 34L88 40 70 56\" fill=\"none\" stroke=\"#fff\" stroke-width=\"20\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M52 34L88 40 70 56\" fill=\"none\" stroke=\"#000\" stroke-width=\"12\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><\/svg>",
    "b": "COVER",
    "t": "your head and neck with your arms.",
    "s": [
     "src-r"
    ]
   }
  ],
  "boxes": [
   {
    "h": "Watch: get ready",
    "t": "Tornadoes are possible. Check the way to the shelter. In a trailer? Move to a sturdy building.",
    "s": [
     "src-ww",
     "src-sc"
    ]
   },
   {
    "h": "Warning: go now",
    "t": "A tornado was seen or shows on radar. Do not wait to see it. Stay until the threat is over. Do not shelter in a truck, trailer or shed.",
    "s": [
     "src-cp",
     "src-af",
     "src-cd",
     "src-du"
    ]
   }
  ],
  "ticks": {
   "legend": "Do not shelter here (optional: tick what your building has)",
   "look": "lines",
   "none": {
    "t": "Stay out of rooms with windows or a glass front.",
    "s": [
     "src-r"
    ]
   },
   "opts": [
    {
     "k": "caf",
     "label": "Cafeteria or gym",
     "t": "Not in the cafeteria or gym.",
     "s": [
      "src-du"
     ]
    },
    {
     "k": "ware",
     "label": "Open warehouse floor",
     "t": "Not on the open warehouse floor.",
     "s": [
      "src-du",
      "src-cd"
     ]
    },
    {
     "k": "glass",
     "label": "Rooms with windows",
     "t": "Not in rooms with windows or a glass front.",
     "s": [
      "src-r"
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
    "name": "place",
    "label": "Where the shelter is (put your own place here)",
    "max": 60,
    "ph": "Restrooms, ground floor, middle hallway",
    "value": "a small inside room, lowest floor, no windows",
    "row": "Shelter"
   },
   {
    "name": "way",
    "label": "How to get there from this sign",
    "max": 60,
    "ph": "Left, then the second door",
    "row": "Way there"
   },
   {
    "name": "second",
    "label": "Second shelter (optional)",
    "max": 60,
    "ph": "Supply closet next to the stairs",
    "row": "If full",
    "optional": 1
   },
   {
    "name": "lead",
    "label": "Who counts heads",
    "max": 44,
    "ph": "Shift lead, ext. 12",
    "row": "Head count"
   },
   {
    "name": "alarm",
    "label": "What the alarm sounds like",
    "max": 50,
    "ph": "Three long horn blasts",
    "row": "Alarm"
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
  "qr": "#shelter",
  "qrText": "Training clip. Not during a warning!"
 },
 "signoff": {
  "h": "Tornado safety training: sign-off sheet",
  "topic": "tornado watch and warning, where to shelter, how to protect yourself, and what to do afterwards.",
  "col": "Shown the shelter",
  "fine": {
   "t": "Where OSHA requires an emergency action plan, the employer must go over it with each employee the plan covers: 29 CFR 1910.38(f).",
   "s": [
    "src-e"
   ]
  }
 },
 "src": {
  "src-ww": "NWS: alerts",
  "src-cp": "CDC: prepare",
  "src-sc": "NOAA: safety plans",
  "src-cd": "CDC: during",
  "src-du": "NWS: during",
  "src-r": "Ready.gov: tornadoes",
  "src-sp": "NOAA: tornado safety",
  "src-af": "NWS: after",
  "src-ca": "CDC: after",
  "src-k": "NIOSH: storm work",
  "src-cl": "CDC: safe cleanup",
  "src-e": "OSHA 1910.38"
 }
};
