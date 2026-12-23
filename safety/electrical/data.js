/* Words for the games, the quiz, the placard and the sign-off sheet. Written by the generator; every sentence is checked against the source it names. */
window.KIT = {
 "slug": "electrical",
 "url": "https://the-service.live/safety/electrical/",
 "short": "Electricity at work",
 "games": [
  {
   "type": "spot",
   "id": "g1",
   "h": "What is wrong here?",
   "intro": "This back room has five electrical problems. Find them all.",
   "img": "img/room.svg",
   "iw": 1200,
   "ih": 1320,
   "alt": "Drawing of a back room: an electrical panel with boxes stacked in front of it; a wall box with no cover and wires showing; an outlet with test and reset buttons above a sink; a machine with a padlock and a warning tag on its switch; an orange cord that runs under a rug; a space heater plugged into a power strip that is plugged into another power strip; and a plug joined to an extension cord, lying in a puddle next to a mop bucket.",
   "items": [
    {
     "id": "panel",
     "at": [
      2,
      9,
      30,
      60
     ],
     "n": "Look at the electrical panel and the boxes",
     "ok": 1,
     "t": "Boxes block the panel. The space in front of a panel may not be used for storage.",
     "s": [
      "src-g"
     ]
    },
    {
     "id": "box",
     "at": [
      32.5,
      12,
      15.5,
      20
     ],
     "n": "Look at the wall box in the middle",
     "ok": 1,
     "t": "No cover, and wires are showing. Touching a live wire can shock you. Stay back and report it.",
     "s": [
      "src-g",
      "src-m"
     ]
    },
    {
     "id": "rug",
     "at": [
      33,
      65.5,
      49,
      13
     ],
     "n": "Look at the rug",
     "ok": 1,
     "t": "A cord runs under the rug. There it can be damaged or pinched, and nobody sees it.",
     "s": [
      "src-us"
     ]
    },
    {
     "id": "heat",
     "at": [
      1,
      79,
      50,
      20
     ],
     "n": "Look at the heater and the power strips",
     "ok": 1,
     "t": "A heater on a power strip, and one strip plugged into another. Power strips are not made for either.",
     "s": [
      "src-ps"
     ]
    },
    {
     "id": "wet",
     "at": [
      57,
      79,
      41,
      20
     ],
     "n": "Look at the puddle",
     "ok": 1,
     "t": "A cord connection is lying in water. It may be live. Do not touch it. Stay back and tell your supervisor.",
     "s": [
      "src-u"
     ]
    },
    {
     "id": "gfci",
     "at": [
      54,
      12,
      17,
      20
     ],
     "n": "Look at the outlet above the sink",
     "good": 1,
     "t": "This is a GFCI outlet, with a test button. That is what you want near water. Keep looking.",
     "s": [
      "src-m"
     ]
    },
    {
     "id": "lock",
     "at": [
      74,
      29,
      25,
      32
     ],
     "n": "Look at the machine with the lock",
     "good": 1,
     "t": "This one is right. Someone has locked it off and put a tag on it. Leave the lock alone and do not try to start it. Keep looking.",
     "s": [
      "src-l"
     ]
    }
   ]
  },
  {
   "type": "pick",
   "id": "g2",
   "h": "OK to use, or not?",
   "intro": "Look at the picture and decide. Eight each time.",
   "ask": "",
   "opts": [
    "OK to use",
    "Not OK"
   ],
   "cols": "two",
   "n": 8,
   "cards": [
    {
     "q": "The cord has a worn spot and you can see wires.",
     "pic": "img/fray.svg",
     "a": "Not OK",
     "t": "Not OK. Touching a bare wire can shock you. Do not touch the bare part. Tell your supervisor, so the cord is taken out of use.",
     "s": [
      "src-u",
      "src-m"
     ]
    },
    {
     "q": "You looked over the cord and the plug. No damage, all three prongs, everything dry.",
     "pic": "img/good.svg",
     "a": "OK to use",
     "t": "OK. Looking before you use it is the right habit.",
     "s": [
      "src-u"
     ]
    },
    {
     "q": "The round third prong has broken off.",
     "pic": "img/prong.svg",
     "a": "Not OK",
     "t": "Not OK. Never use a plug with a broken ground prong, and never break one off yourself.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "A space heater is plugged into a power strip.",
     "pic": "img/heat.svg",
     "a": "Not OK",
     "t": "Not OK. Power strips are not made for space heaters, refrigerators or microwaves.",
     "s": [
      "src-ps"
     ]
    },
    {
     "q": "A computer is plugged into a power strip, and the strip is plugged into the wall.",
     "pic": "img/pcstrip.svg",
     "a": "OK to use",
     "t": "OK. That is what power strips are for: low-power things, with the strip plugged straight into the wall.",
     "s": [
      "src-ps"
     ]
    },
    {
     "q": "You press the test button on the GFCI and the power goes off.",
     "pic": "img/testok.svg",
     "a": "OK to use",
     "t": "OK. That is what should happen. Test it once a month.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "You press the test button on the GFCI and the power stays on.",
     "pic": "img/testbad.svg",
     "a": "Not OK",
     "t": "Not OK. It is faulty and must be replaced. Report it.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "Your hands are wet and you want to pull out the plug.",
     "pic": "img/wet.svg",
     "a": "Not OK",
     "t": "Not OK. Never plug in or unplug with wet hands.",
     "s": [
      "src-u"
     ]
    },
    {
     "q": "One power strip is plugged into another power strip.",
     "pic": "img/chain.svg",
     "a": "Not OK",
     "t": "Not OK. A power strip goes straight into a wall outlet.",
     "s": [
      "src-ps"
     ]
    },
    {
     "q": "The extension cord feels warm.",
     "pic": "img/warm.svg",
     "a": "Not OK",
     "t": "Not OK. It may be carrying too much current, or have a fault. Stop using it and tell your supervisor.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "An extension cord runs through a doorway every day.",
     "pic": "img/door.svg",
     "a": "Not OK",
     "t": "Not OK. As a rule, cords may not run through doorways. An extension cord does not replace fixed wiring.",
     "s": [
      "src-f",
      "src-x"
     ]
    }
   ],
   "end": {
    "t": "Not sure? Do not use it, and ask.",
    "s": [
     "src-m"
    ]
   }
  },
  {
   "type": "order",
   "id": "g3",
   "h": "Someone is being shocked: what first?",
   "intro": "You are alone. Your phone is in your hand, and the switch is far away. Tap the steps in the right order.",
   "steps": [
    {
     "t": "Look, and do not touch the person",
     "short": "Look",
     "s": [
      "src-c"
     ]
    },
    {
     "t": "Call 911",
     "short": "Call 911",
     "s": [
      "src-c"
     ]
    },
    {
     "t": "Turn off the power, if it is safe to do",
     "short": "Power off",
     "s": [
      "src-c"
     ]
    },
    {
     "t": "Only when they are clear of the power: check breathing and pulse",
     "short": "Clear? Check",
     "s": [
      "src-c"
     ]
    },
    {
     "t": "Start CPR if either has stopped, is very slow or shallow, or they only gasp",
     "short": "CPR",
     "s": [
      "src-c",
      "src-ca"
     ]
    }
   ],
   "end": {
    "t": "Right. Hands off until they are clear of the power. Is someone with you? One calls 911 while the other turns off the power, if it is safe: without touching the person and not while standing in water.",
    "s": [
     "src-c",
     "src-m"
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
     "q": "A coworker is being shocked and cannot let go. What do you do first?",
     "o": [
      "Do not touch them",
      "Pull them away by the arm",
      "Throw water on the cord"
     ],
     "t": "Look first, do not touch. The current can pass through you too. Then call 911 and turn off the power, if you can do it safely. If someone is with you, do both at the same time.",
     "s": [
      "src-c",
      "src-m"
     ]
    },
    {
     "q": "What is wrong with this plug?",
     "o": [
      "The ground prong is missing",
      "Nothing, two prongs are enough",
      "It is too small"
     ],
     "t": "Never use a three-prong plug with the ground prong broken off.",
     "pic": "img/prong.svg",
     "alt": "A plug with two flat prongs and a broken stump where the third prong was",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "What may you store in front of an electrical panel?",
     "o": [
      "Nothing",
      "Light boxes",
      "A mop and bucket"
     ],
     "t": "The working space in front of a panel may not be used for storage.",
     "s": [
      "src-g"
     ]
    },
    {
     "q": "There is a lock on a switch, and it is not yours. What do you do?",
     "o": [
      "Leave it and ask your supervisor",
      "Cut it off if you are in a hurry",
      "Try the switch to see if it works"
     ],
     "t": "Leave it. A lock is taken off by the person who put it on, and you must not try to start a machine with a lock or a tag on it.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "Your extension cord is frayed. What now?",
     "o": [
      "Stop using it, do not touch the bare part, and report it",
      "Put tape on it and keep working",
      "Use it only for small jobs"
     ],
     "t": "A damaged cord is taken out of use until it is repaired and tested.",
     "s": [
      "src-u"
     ]
    }
   ]
  },
  {
   "name": "Tomorrow",
   "day": 1,
   "q": [
    {
     "q": "How often should you test a GFCI?",
     "o": [
      "Once a month",
      "Never, it tests itself",
      "Only after a shock"
     ],
     "t": "Test it once a month with the test button.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "Why are wet hands and electricity so dangerous?",
     "o": [
      "Wet skin lets current in more easily",
      "Water makes the plug slip",
      "Water cools the wires"
     ],
     "t": "Wet skin lets current into your body more easily, so the shock is stronger.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "A breaker trips. What do you do?",
     "o": [
      "Leave it off, and tell your supervisor",
      "Keep switching it back on",
      "Hold it on with tape"
     ],
     "t": "Leave it off. The cause must be found before it is switched on again.",
     "s": [
      "src-u",
      "src-m"
     ]
    }
   ]
  },
  {
   "name": "In a week",
   "day": 7,
   "q": [
    {
     "q": "Can you plug a space heater into a power strip?",
     "o": [
      "No, never",
      "Yes, if the strip has a switch",
      "Yes, if nothing else is plugged in"
     ],
     "t": "Power strips are not made for heaters.",
     "s": [
      "src-ps"
     ]
    },
    {
     "q": "You got a shock, but you feel fine. What do you do?",
     "o": [
      "Tell your supervisor and see a doctor",
      "Nothing, it is over",
      "Wait a week and see"
     ],
     "t": "Some injuries from a shock cannot be seen. A doctor should check you.",
     "s": [
      "src-m",
      "src-c"
     ]
    },
    {
     "q": "How far should you stay from bare live parts if you are not qualified?",
     "o": [
      "At least 10 feet",
      "1 foot",
      "It does not matter if you wear gloves"
     ],
     "t": "Stay at least 10 feet away. Power lines over 50,000 volts need even more.",
     "s": [
      "src-a",
      "src-w"
     ]
    }
   ]
  },
  {
   "name": "In a month",
   "day": 30,
   "q": [
    {
     "q": "A power line has fallen in the parking lot. What do you do?",
     "o": [
      "Stay away, keep others back and call for help",
      "Move it with a stick",
      "Drive over it slowly"
     ],
     "t": "Never touch a fallen power line. Call the power company. Our extra caution: call 911 too.",
     "s": [
      "src-c"
     ]
    },
    {
     "q": "The outlet by the sink keeps switching itself off. What does it mean?",
     "o": [
      "There is a problem: stop and report it",
      "It is saving power",
      "Press reset until it stays on"
     ],
     "t": "A GFCI that keeps tripping is a clue that something is wrong. Do not keep resetting it.",
     "s": [
      "src-m"
     ]
    },
    {
     "q": "The floor is flooded and the main switch is on the other side. What do you do?",
     "o": [
      "Stay out of the water and call an electrician",
      "Walk through it quickly",
      "Wear rubber boots and go"
     ],
     "t": "Do not walk through standing water to reach the main switch, not even in boots. Call an electrician to turn it off.",
     "s": [
      "src-c"
     ]
    }
   ]
  }
 ],
 "placard": {
  "intro": "A sign for the break room or the wall next to the panel: what to do if someone is being shocked, and where the power shut-off is.",
  "head": "EMERGENCY",
  "color": "green",
  "h": "Someone is being shocked?",
  "first": {
   "t": "Do NOT touch them until the power is off or they are clear of it.",
   "s": [
    "src-c"
   ]
  },
  "steps": [
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M10 50Q50 8 90 50 50 92 10 50z\" fill=\"none\" stroke=\"#000\" stroke-width=\"7\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"50\" r=\"14\"/><\/svg>",
    "b": "LOOK",
    "t": "They may still be connected to the power.",
    "s": [
     "src-c"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><rect x=\"28\" y=\"6\" width=\"44\" height=\"88\" rx=\"8\" fill=\"none\" stroke=\"#000\" stroke-width=\"7\"/><text x=\"50\" y=\"58\" font-size=\"22\" font-weight=\"700\" text-anchor=\"middle\" font-family=\"Arial\">911<\/text><path d=\"M44 82h12\" stroke=\"#000\" stroke-width=\"6\"/><\/svg>",
    "b": "CALL",
    "t": "911, or send someone to call.",
    "s": [
     "src-c"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M30 26a34 34 0 1 0 40 0\" fill=\"none\" stroke=\"#000\" stroke-width=\"9\" stroke-linecap=\"round\"/><path d=\"M50 8v40\" stroke=\"#000\" stroke-width=\"9\" stroke-linecap=\"round\"/><\/svg>",
    "b": "POWER OFF",
    "t": "Plug, switch or breaker. Close by? Do it at once, without touching them. Never while standing in water.",
    "s": [
     "src-c",
     "src-m"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 90C2 58 10 18 34 18q12 0 16 14 4-14 16-14c24 0 32 40-16 72z\"/><path d=\"M18 52h18l8-16 12 30 8-14h18\" fill=\"none\" stroke=\"#fff\" stroke-width=\"6\" stroke-linejoin=\"round\"/><\/svg>",
    "b": "CHECK",
    "t": "Clear of the power? Breathing and pulse. Stopped, very slow, very shallow, or only gasping? CPR and AED.",
    "s": [
     "src-c",
     "src-ca"
    ]
   }
  ],
  "boxes": [
   {
    "h": "Fallen power line?",
    "t": "Never touch it. Stay far away. Call 911 and the power company.",
    "s": [
     "src-c"
    ]
   },
   {
    "h": "Panel",
    "t": "Keep the space in front of it clear. Never store things there.",
    "s": [
     "src-g"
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
    "name": "shutoff",
    "label": "Where the power shut-off is",
    "max": 60,
    "ph": "Gray panel by the back door",
    "row": "Power shut-off"
   },
   {
    "name": "aed",
    "label": "Where the AED is (leave empty if you have none)",
    "max": 60,
    "ph": "Front desk",
    "row": "AED",
    "optional": 1
   },
   {
    "name": "report",
    "label": "Whom to tell about electrical problems",
    "max": 44,
    "ph": "Shift lead, ext. 12",
    "value": "your supervisor",
    "row": "Report problems to"
   }
  ],
  "fixed": [
   {
    "row": "Emergency",
    "t": "911",
    "s": [
     "src-c"
    ]
   }
  ],
  "qr": "#shocked",
  "qrText": "Learn it before you need it: scan"
 },
 "signoff": {
  "h": "Electrical safety awareness: sign-off sheet",
  "topic": "shocks and arcs, damaged cords, GFCI outlets, wet areas, clear panels, locks and tags (awareness only), and what to do when someone is being shocked.",
  "col": "Shown where the shut-off is",
  "fine": {
   "t": "Awareness only. It does not make anyone a qualified person. OSHA rules on who must be trained: 29 CFR 1910.332.",
   "s": [
    "src-t"
   ]
  }
 },
 "src": {
  "src-m": "NIOSH: electrical manual",
  "src-a": "NIOSH: electrical safety",
  "src-w": "OSHA 1910.333",
  "src-c": "CDC: electrical hazards",
  "src-u": "OSHA 1910.334",
  "src-ps": "OSHA: power strips",
  "src-us": "USFA: electrical fires",
  "src-x": "NIOSH: extension cords",
  "src-f": "OSHA 1910.305",
  "src-ue": "USFA: escape plans",
  "src-g": "OSHA 1910.303",
  "src-l": "OSHA 1910.147",
  "src-lg": "NIOSH: hazardous energy",
  "src-ca": "CDC: cardiac arrest",
  "src-t": "OSHA 1910.332"
 }
};
