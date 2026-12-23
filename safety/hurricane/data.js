/* Words for the games, the quiz, the placard and the sign-off sheet. Written by the generator; every sentence is checked against the source it names. */
window.KIT = {
 "slug": "hurricane",
 "url": "https://the-service.live/safety/hurricane/",
 "short": "Hurricane",
 "games": [
  {
   "type": "spot",
   "id": "g1",
   "h": "After the storm: what is wrong?",
   "intro": "The storm is over and the power is out. This place has five dangers. Find them all.",
   "img": "img/yard.svg",
   "iw": 1200,
   "ih": 1320,
   "alt": "Drawing of a workplace after a storm: a garage with a burning charcoal grill in it; a generator running right under an open window; a window covered with a sheet of plywood; a leaning power pole with its wire down in a puddle; a car driving into flood water on the road; a lit candle on a cardboard box; a flashlight; and a traffic cone.",
   "items": [
    {
     "id": "grill",
     "at": [
      6,
      20,
      25,
      31
     ],
     "n": "Look at the garage",
     "ok": 1,
     "t": "A grill is burning in the garage. It makes carbon monoxide, which you cannot see or smell. Never use one inside, even with the door open.",
     "s": [
      "src-k",
      "src-ca"
     ]
    },
    {
     "id": "gen",
     "at": [
      31.5,
      15.5,
      20.5,
      37
     ],
     "n": "Look at the generator",
     "ok": 1,
     "t": "The generator runs right by an open window. It must be outside, more than 20 feet from any window, door or vent.",
     "s": [
      "src-co"
     ]
    },
    {
     "id": "wire",
     "at": [
      67,
      20,
      32,
      38
     ],
     "n": "Look at the power pole",
     "ok": 1,
     "t": "The wire is down in a puddle. Never touch it. Stay far away from it and from the water, and tell the power company.",
     "s": [
      "src-k",
      "src-ca",
      "src-r",
      "src-el"
     ]
    },
    {
     "id": "car",
     "at": [
      49,
      64,
      38,
      18
     ],
     "n": "Look at the car",
     "ok": 1,
     "t": "The car is driving into flood water. One foot of moving water can sweep a vehicle away, and six inches can stall it. Turn back.",
     "s": [
      "src-r",
      "src-cp"
     ]
    },
    {
     "id": "candle",
     "at": [
      7,
      77,
      20,
      21
     ],
     "n": "Look at the box with a light on it",
     "ok": 1,
     "t": "A burning candle on a cardboard box. Use flashlights, not candles.",
     "s": [
      "src-af"
     ]
    },
    {
     "id": "boards",
     "at": [
      52.5,
      16,
      15,
      14
     ],
     "n": "Look at the covered window",
     "good": 1,
     "t": "Good: this window is covered with plywood cut to fit.",
     "s": [
      "src-ac"
     ]
    },
    {
     "id": "flash",
     "at": [
      29,
      84,
      30,
      14
     ],
     "n": "Look at the flashlight",
     "good": 1,
     "t": "Good: a flashlight is the right light when the power is out.",
     "s": [
      "src-af"
     ]
    },
    {
     "id": "cone",
     "at": [
      75,
      84,
      16,
      14
     ],
     "n": "Look at the traffic cone",
     "t": "The cone is not one of the dangers here. Keep looking.",
     "s": []
    }
   ]
  },
  {
   "type": "order",
   "id": "g2",
   "h": "A hurricane is on its way",
   "intro": "From long before the storm until after it. Put the five steps in order. Nobody has ordered you to leave. If officials do, at any step, stop and go right away.",
   "steps": [
    {
     "t": "Before the season: find out if you are in an evacuation area",
     "short": "Know",
     "s": [
      "src-pl"
     ]
    },
    {
     "t": "Hurricane watch: bring in loose things and cover the windows",
     "short": "Prepare",
     "s": [
      "src-ww",
      "src-cp",
      "src-ac"
     ]
    },
    {
     "t": "Hurricane warning: finish getting ready before the strong winds come",
     "short": "Finish",
     "s": [
      "src-ww"
     ]
    },
    {
     "t": "The storm is here: stay inside, away from windows",
     "short": "Stay in",
     "s": [
      "src-ac",
      "src-cp"
     ]
    },
    {
     "t": "Officials say it is over: now you can go out",
     "short": "Over",
     "s": [
      "src-cp"
     ]
    }
   ],
   "end": {
    "t": "That is it. And if officials order you to leave, at any step, stop and go right away.",
    "s": [
     "src-ac"
    ]
   }
  },
  {
   "type": "pick",
   "id": "g3",
   "h": "Safe or not safe?",
   "intro": "Nine moments from a storm. Is it safe, or not?",
   "ask": "What do you say?",
   "opts": [
    "Safe",
    "Not safe"
   ],
   "cols": "two",
   "look": "wide",
   "cards": [
    {
     "q": "You run the generator in the garage, with the door wide open.",
     "pic": "img/h1.svg",
     "alt": "",
     "a": "Not safe",
     "t": "Not safe. Never in a garage, even with doors and windows open. Carbon monoxide builds up within minutes.",
     "s": [
      "src-k",
      "src-nc"
     ]
    },
    {
     "q": "You run the generator outside, 30 feet from the building.",
     "pic": "img/h2.svg",
     "alt": "",
     "a": "Safe",
     "t": "Safe distance: more than 20 feet from any window, door or vent. Keep it dry, too.",
     "s": [
      "src-co",
      "src-pw"
     ]
    },
    {
     "q": "The generator runs dry. You refill it right away, while it is hot.",
     "pic": "img/h3.svg",
     "alt": "",
     "a": "Not safe",
     "t": "Not safe. Turn it off and let it cool first. Fuel on hot parts can catch fire.",
     "s": [
      "src-pw"
     ]
    },
    {
     "q": "The flooded road looks shallow. You drive through slowly.",
     "pic": "img/h4.svg",
     "alt": "",
     "a": "Not safe",
     "t": "Not safe. It may be deeper than it looks, and a car can stall in just six inches of moving water.",
     "s": [
      "src-fl",
      "src-cp"
     ]
    },
    {
     "q": "The road ahead is under water. You turn back.",
     "pic": "img/h5.svg",
     "alt": "",
     "a": "Safe",
     "t": "Right. Never walk, swim or drive through flood water.",
     "s": [
      "src-r"
     ]
    },
    {
     "q": "The wind stops. You go outside to look at the damage.",
     "pic": "img/h6.svg",
     "alt": "",
     "a": "Not safe",
     "t": "Not safe. It can be the eye of the storm. Stay inside until officials say it is over.",
     "s": [
      "src-ac",
      "src-cp"
     ]
    },
    {
     "q": "The carbon monoxide alarm beeps. You open a window and stay.",
     "pic": "img/h7.svg",
     "alt": "",
     "a": "Not safe",
     "t": "Not safe. Get out right away and call 911.",
     "s": [
      "src-ca"
     ]
    },
    {
     "q": "The power is out. You use a flashlight.",
     "pic": "img/h8.svg",
     "alt": "",
     "a": "Safe",
     "t": "Right. Use flashlights, not candles.",
     "s": [
      "src-af"
     ]
    },
    {
     "q": "The machine got wet in the flood, but it looks dry now. You switch it on.",
     "pic": "img/h9.svg",
     "alt": "",
     "a": "Not safe",
     "t": "Not safe. A qualified electrician must check it first.",
     "s": [
      "src-k"
     ]
    }
   ],
   "end": {
    "t": "Two big ones to remember: generators far outside, and stay out of flood water.",
    "s": [
     "src-co",
     "src-r"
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
     "q": "Where may a generator run?",
     "o": [
      "Outside, more than 20 feet from windows, doors and vents",
      "In the garage with the door open",
      "Just outside the back door"
     ],
     "t": "Only outside, more than 20 feet from any window, door or vent.",
     "s": [
      "src-co",
      "src-k"
     ]
    },
    {
     "q": "How do you notice carbon monoxide?",
     "o": [
      "You cannot see or smell it, so use an alarm",
      "By the smell of smoke",
      "By the gray color"
     ],
     "t": "You cannot see or smell it. Use a carbon monoxide alarm with a battery.",
     "s": [
      "src-ca"
     ]
    },
    {
     "q": "How deep must fast water be to knock you down?",
     "o": [
      "Six inches",
      "Four feet",
      "Over your head"
     ],
     "t": "Just six inches of fast-moving water can knock you down.",
     "s": [
      "src-r"
     ]
    },
    {
     "q": "Officials order you to evacuate. What do you do?",
     "o": [
      "Leave right away",
      "Wait until I see the storm",
      "Stay to guard the building"
     ],
     "t": "Leave right away. Even strong buildings may not hold up.",
     "s": [
      "src-ac",
      "src-cp"
     ]
    },
    {
     "q": "What does a hurricane warning mean?",
     "o": [
      "Hurricane winds are expected",
      "A hurricane is possible in a week",
      "The storm is over"
     ],
     "t": "A warning is more serious than a watch: hurricane winds are expected.",
     "s": [
      "src-cp"
     ]
    }
   ]
  },
  {
   "name": "Tomorrow",
   "day": 1,
   "q": [
    {
     "q": "You are told to shelter at work. Where?",
     "o": [
      "A small inside room on the lowest level",
      "By the big front window",
      "In a parked truck"
     ],
     "t": "A small inside room or hallway on the lowest level, away from windows.",
     "s": [
      "src-ac"
     ]
    },
    {
     "q": "In the middle of the storm it is suddenly calm. What do you do?",
     "o": [
      "Stay inside until officials say it is over",
      "Drive home fast",
      "Go out and clean up"
     ],
     "t": "It can be the eye. The wind comes back fast from the other side.",
     "s": [
      "src-ac",
      "src-cp"
     ]
    },
    {
     "q": "You feel dizzy and have a headache near a running generator. What do you do?",
     "o": [
      "Get to fresh air and call 911",
      "Sit down next to it and rest",
      "Drink coffee and keep working"
     ],
     "t": "These can be signs of carbon monoxide poisoning. Get to fresh air and call 911. Do not drive yourself.",
     "s": [
      "src-co",
      "src-nc"
     ]
    }
   ]
  },
  {
   "name": "In a week",
   "day": 7,
   "q": [
    {
     "q": "A power line is lying on the wet ground. What do you do?",
     "o": [
      "Stay far away and call the power company",
      "Go closer to see if it sparks",
      "Move it, with rubber boots on"
     ],
     "t": "Never touch it, and stay well clear. It can put electricity in the water around it.",
     "s": [
      "src-k",
      "src-ca",
      "src-el",
      "src-r"
     ]
    },
    {
     "q": "Water has flooded the building and you are trapped. Where do you go?",
     "o": [
      "To the highest level, but not a closed attic",
      "Into the basement",
      "Into a closed attic"
     ],
     "t": "Go up, and call 911 if you can. In a closed attic, rising water could trap you.",
     "s": [
      "src-r",
      "src-fl"
     ]
    },
    {
     "q": "What do you do before you refuel a generator?",
     "o": [
      "Let it cool",
      "Shake it",
      "Bring it inside"
     ],
     "t": "Fuel spilled on hot engine parts can catch fire.",
     "s": [
      "src-pw"
     ]
    }
   ]
  },
  {
   "name": "In a month",
   "day": 30,
   "q": [
    {
     "q": "Why not plug a generator into the building's wiring?",
     "o": [
      "It can start a fire and hurt line workers",
      "It makes the lights too bright",
      "It uses more fuel"
     ],
     "t": "Without the approved switch, put in by a qualified electrician, it can start a fire and endanger the people who repair the lines.",
     "s": [
      "src-el",
      "src-k"
     ]
    },
    {
     "q": "Your arm got wet with flood water. What do you do?",
     "o": [
      "Wash with soap and clean water as soon as I can",
      "Let it dry in the sun",
      "Nothing, it is only rain"
     ],
     "t": "Flood water can carry sewage, germs and chemicals.",
     "s": [
      "src-k"
     ]
    },
    {
     "q": "When is the best time to prepare for a hurricane?",
     "o": [
      "Before the season begins",
      "When the wind starts",
      "After the first storm"
     ],
     "t": "Before hurricane season begins. Once the strong winds arrive, it may not be safe to prepare.",
     "s": [
      "src-pl",
      "src-ww"
     ]
    }
   ]
  }
 ],
 "placard": {
  "intro": "A sign for the generator and the place where it is stored. Fill in where yours has to stand.",
  "head": "WARNING",
  "color": "orange",
  "h": "Generator: outside only",
  "first": {
   "t": "Its exhaust has carbon monoxide. You cannot see it or smell it. It can kill.",
   "s": [
    "src-k",
    "src-ca",
    "src-af"
   ]
  },
  "steps": [
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M4 88V44L24 24 44 44v44z\" fill=\"none\" stroke=\"#000\" stroke-width=\"6\" stroke-linejoin=\"round\"/><path d=\"M18 60h12v28H18z\"/><g transform=\"translate(76 86) scale(0.8)\"><path d=\"M-22 0v-30h44V0\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M-17 -22h34v18h-34zM-26 -3h52v6h-52z\"/><\/g><path d=\"M52 36h42M52 28v16M94 28v16\" stroke=\"#000\" stroke-width=\"5\"/><text x=\"73\" y=\"24\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial\">20 ft+<\/text><\/svg>",
    "b": "FAR AWAY",
    "t": "More than 20 feet from any window, door or vent.",
    "s": [
     "src-co"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><g transform=\"translate(50 94) scale(1.15)\"><path d=\"M-22 0v-30h44V0\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><path d=\"M-17 -22h34v18h-34zM-26 -3h52v6h-52z\"/><\/g><path d=\"M28 28a11 11 0 0 1 4-21 17 17 0 0 1 32-2 12 12 0 0 1 8 23zM36 34l-5 12M52 34l-5 12M68 34l-5 12\" stroke=\"#000\" stroke-width=\"4\"/><path d=\"M14 4L86 50M86 4L14 50\" stroke=\"#fff\" stroke-width=\"13\"/><path d=\"M14 4L86 50M86 4L14 50\" stroke=\"#000\" stroke-width=\"7\"/><\/svg>",
    "b": "DRY",
    "t": "Keep rain and flood water off it. But never inside.",
    "s": [
     "src-pw",
     "src-k"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 40h40v52H10zM18 40V26h22v14\" stroke=\"#000\" stroke-width=\"5\" stroke-linejoin=\"round\"/><path d=\"M48 46L66 28\" stroke=\"#000\" stroke-width=\"7\"/><circle cx=\"74\" cy=\"66\" r=\"21\" fill=\"none\" stroke=\"#000\" stroke-width=\"6\"/><path d=\"M74 52v15h11\" fill=\"none\" stroke=\"#000\" stroke-width=\"5\"/><\/svg>",
    "b": "COOL",
    "t": "Turn it off and let it cool before you add fuel.",
    "s": [
     "src-pw"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"22\" y=\"26\" width=\"56\" height=\"56\" rx=\"9\" fill=\"none\" stroke=\"#000\" stroke-width=\"6\"/><text x=\"50\" y=\"63\" font-size=\"26\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial\">CO<\/text><path d=\"M12 40L2 34M10 56H0M88 40l10-6M90 56h10M50 18V6\" stroke=\"#000\" stroke-width=\"5\"/><\/svg>",
    "b": "ALARM",
    "t": "Carbon monoxide alarm beeps? Get out. Call 911.",
    "s": [
     "src-ca"
    ]
   }
  ],
  "boxes": [
   {
    "h": "Never",
    "t": "in a building, garage, shed or tent, or any partly closed space. Never plugged into a wall outlet.",
    "s": [
     "src-k"
    ]
   },
   {
    "h": "Dizzy, headache, sick?",
    "t": "Get to fresh air. Call 911. Do not drive yourself.",
    "s": [
     "src-co",
     "src-nc"
    ]
   }
  ],
  "ticks": {
   "legend": "Also at this workplace (optional)",
   "look": "lines",
   "none": {
    "t": "Never connect it to the building's wiring unless a qualified electrician put in the approved switch.",
    "s": [
     "src-el",
     "src-k"
    ]
   },
   "opts": [
    {
     "k": "wire",
     "label": "Building wiring",
     "t": "Never connect it to the building's wiring unless a qualified electrician put in the approved switch.",
     "s": [
      "src-el",
      "src-k"
     ]
    },
    {
     "k": "flood",
     "label": "Flood water",
     "t": "Never walk, swim or drive through flood water.",
     "s": [
      "src-r"
     ]
    },
    {
     "k": "line",
     "label": "Power lines",
     "t": "Downed power line: never touch it. Stay far away. Call the power company.",
     "s": [
      "src-k",
      "src-ca",
      "src-el"
     ]
    },
    {
     "k": "light",
     "label": "Candles",
     "t": "Power out: use flashlights, not candles.",
     "s": [
      "src-af"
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
    "name": "spot",
    "label": "Where the generator has to stand",
    "max": 60,
    "ph": "Painted square behind the north fence",
    "row": "Stands at"
   },
   {
    "name": "who",
    "label": "Who may run it",
    "max": 44,
    "ph": "Maintenance, ext. 14",
    "row": "Run by"
   },
   {
    "name": "alarm",
    "label": "Where the carbon monoxide alarm is",
    "max": 60,
    "ph": "Break room, next to the door",
    "row": "CO alarm"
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
  "qr": "#generator",
  "qrText": "Scan: generator safety in a minute"
 },
 "signoff": {
  "h": "Hurricane safety training: sign-off sheet",
  "topic": "getting ready, evacuation orders, sheltering inside, flood water, generators and carbon monoxide.",
  "col": "Shown the storm plan",
  "fine": {
   "t": "Where OSHA requires an emergency action plan, it must be in writing and open to employees: 29 CFR 1910.38(b). With 10 or fewer employees it may be told out loud.",
   "s": [
    "src-e"
   ]
  }
 },
 "src": {
  "src-r": "Ready.gov: hurricanes",
  "src-ww": "NWS: alerts",
  "src-cp": "CDC: prepare",
  "src-pl": "NWS: before",
  "src-ac": "NWS: during",
  "src-nh": "NOAA: hazards",
  "src-kt": "Ready.gov: kit",
  "src-ev": "Ready.gov: evacuation",
  "src-fl": "NWS: floods",
  "src-af": "NWS: after",
  "src-k": "NIOSH: storm work",
  "src-ca": "CDC: after",
  "src-co": "CDC: carbon monoxide",
  "src-nc": "NIOSH: CO at work",
  "src-pw": "Ready.gov: power",
  "src-el": "CDC: electrical",
  "src-bp": "Ready.gov: business plan",
  "src-e": "OSHA 1910.38"
 }
};
