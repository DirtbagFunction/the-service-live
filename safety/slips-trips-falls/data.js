/* Words for the games, the quiz, the placard and the sign-off sheet. Written by the generator; every sentence is checked against the source it names. */
window.KIT = {
 "slug": "slips-trips-falls",
 "url": "https://the-service.live/safety/slips-trips-falls/",
 "short": "Slips, trips and falls",
 "games": [
  {
   "type": "spot",
   "id": "g1",
   "h": "What is wrong here?",
   "intro": "This stock room has six problems. Find them all.",
   "img": "img/room.svg",
   "iw": 1200,
   "ih": 1320,
   "alt": "Drawing of a stock room: a ceiling lamp that is out; a stepladder standing on a box; tidy shelves; stairs with a handrail and a box left on a step; a puddle with no sign; a floor mat with a curled edge; and an orange cord across the floor.",
   "items": [
    {
     "id": "lamp",
     "at": [
      12,
      1,
      20,
      15
     ],
     "n": "Look at the ceiling lamp",
     "ok": 1,
     "t": "The lamp is out. Poor light makes it hard to see hazards. Report it.",
     "s": [
      "src-h",
      "src-r"
     ]
    },
    {
     "id": "ladder",
     "at": [
      1,
      17,
      24,
      44
     ],
     "n": "Look at the stepladder",
     "ok": 1,
     "t": "A ladder on a box. Never put a ladder on boxes or anything unstable.",
     "s": [
      "src-l"
     ]
    },
    {
     "id": "shelf",
     "at": [
      31,
      21,
      30,
      38
     ],
     "n": "Look at the shelves",
     "good": 1,
     "t": "The shelves are tidy and nothing is lying in the way. Keep looking.",
     "s": [
      "src-g"
     ]
    },
    {
     "id": "stairs",
     "at": [
      68,
      27,
      31,
      42
     ],
     "n": "Look at the stairs",
     "ok": 1,
     "t": "Someone left a box on the stairs. Stairs have to stay clear.",
     "s": [
      "src-y"
     ]
    },
    {
     "id": "puddle",
     "at": [
      3,
      75,
      35,
      14
     ],
     "n": "Look at the wet floor",
     "ok": 1,
     "t": "Water on the floor and no sign. Clean it, cover it or report it right away.",
     "s": [
      "src-h",
      "src-r"
     ]
    },
    {
     "id": "mat",
     "at": [
      48,
      72,
      42,
      15
     ],
     "n": "Look at the floor mat",
     "ok": 1,
     "t": "The edge is curled up. A mat must lie flat, or it can trip you.",
     "s": [
      "src-y",
      "src-h"
     ]
    },
    {
     "id": "cord",
     "at": [
      2,
      89.5,
      96,
      10.5
     ],
     "n": "Look at the cord on the floor",
     "ok": 1,
     "t": "A cord across the walkway can catch your foot. Move it out of the way.",
     "s": [
      "src-h",
      "src-y"
     ]
    }
   ]
  },
  {
   "type": "pick",
   "id": "g2",
   "h": "Good, or not good?",
   "intro": "Look at the picture and decide. Eight each time.",
   "ask": "",
   "opts": [
    "Good",
    "Not good"
   ],
   "cols": "two",
   "n": 8,
   "cards": [
    {
     "q": "The stepladder is open all the way, on a level floor.",
     "pic": "img/open.svg",
     "a": "Good",
     "t": "Good. Open all the way, on a stable, level floor.",
     "s": [
      "src-y",
      "src-l"
     ]
    },
    {
     "q": "The stepladder is folded and leans on the wall. Someone wants to climb it.",
     "pic": "img/closed.svg",
     "a": "Not good",
     "t": "Not good. Open a stepladder all the way before you use it.",
     "s": [
      "src-y"
     ]
    },
    {
     "q": "The ladder is a bit too short, so it stands on a box.",
     "pic": "img/box.svg",
     "a": "Not good",
     "t": "Not good. Never put a ladder on boxes or anything unstable. Our tip: get a longer one.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "Someone stands on the very top of the stepladder.",
     "pic": "img/top.svg",
     "a": "Not good",
     "t": "Not good. The top cap and the top step are not for standing on.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "Someone faces the ladder and climbs with two hands and one foot on it.",
     "pic": "img/pts.svg",
     "a": "Good",
     "t": "Good. That is three points on the ladder.",
     "s": [
      "src-h",
      "src-l"
     ]
    },
    {
     "q": "The ladder has to stand in a doorway. A row of cones keeps people away from it.",
     "pic": "img/cone.svg",
     "a": "Good",
     "t": "Good. In a doorway, a ladder must be secured or blocked off.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "The edge of the floor mat is curled up.",
     "pic": "img/mat.svg",
     "a": "Not good",
     "t": "Not good. Mats must lie flat. A curled mat should be replaced.",
     "s": [
      "src-y",
      "src-h"
     ]
    },
    {
     "q": "The floor mat lies flat.",
     "pic": "img/matok.svg",
     "a": "Good",
     "t": "Good. That is how a mat should lie.",
     "s": [
      "src-y"
     ]
    },
    {
     "q": "A cord has to cross the walkway, just this once. It is taped down.",
     "pic": "img/tape.svg",
     "a": "Good",
     "t": "Good for one time. If it happens often, more outlets are needed.",
     "s": [
      "src-r"
     ]
    },
    {
     "q": "The boxes are so high that the person cannot see over them.",
     "pic": "img/load.svg",
     "a": "Not good",
     "t": "Not good. A load that blocks your view can make you trip. Our tip: take less, or use a cart.",
     "s": [
      "src-r"
     ]
    },
    {
     "q": "The floor has been clean and dry for hours. The wet floor sign is still there.",
     "pic": "img/signok.svg",
     "a": "Not good",
     "t": "Not good. Take the sign away when the floor is clean and dry, or people start to ignore it.",
     "s": [
      "src-r",
      "src-h"
     ]
    }
   ],
   "end": {
    "t": "See it? Fix it or report it. Many falls can be prevented.",
    "s": [
     "src-f",
     "src-r"
    ]
   }
  },
  {
   "type": "order",
   "id": "g3",
   "h": "Water on the floor: what first?",
   "intro": "You spilled a bucket of clean water in a walkway. Tap the steps in the right order.",
   "steps": [
    {
     "t": "Warn people and put up a wet floor sign",
     "short": "Warn",
     "s": [
      "src-r"
     ]
    },
    {
     "t": "Clean up the water",
     "short": "Clean",
     "s": [
      "src-r"
     ]
    },
    {
     "t": "Check that the floor is clean and dry",
     "short": "Dry?",
     "s": [
      "src-r"
     ]
    },
    {
     "t": "Take the sign away",
     "short": "Sign away",
     "s": [
      "src-r",
      "src-h"
     ]
    }
   ],
   "end": {
    "t": "Right. Our tip: warn people first, so they can stay clear while you clean. Take the sign away when the floor is clean and dry.",
    "s": [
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
     "q": "You see a puddle of water in a walkway. It is not your area. What do you do?",
     "o": [
      "Clean it, cover it or report it now",
      "Walk around it",
      "Wait for the evening cleaning"
     ],
     "t": "Clean it, cover it or report it right away.",
     "s": [
      "src-h"
     ]
    },
    {
     "q": "When does the wet floor sign go away?",
     "o": [
      "When the floor is clean and dry",
      "At the end of the day",
      "Never, it can stay"
     ],
     "t": "Take it away when the floor is clean and dry, or people start to ignore it.",
     "s": [
      "src-r",
      "src-h"
     ]
    },
    {
     "q": "What is wrong here?",
     "o": [
      "The ladder stands on a box",
      "The ladder is yellow",
      "Nothing"
     ],
     "t": "Never put a ladder on boxes or anything unstable to reach higher.",
     "pic": "img/box.svg",
     "alt": "A stepladder standing on a cardboard box",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "You are moving a full cart. Push or pull?",
     "o": [
      "Push, you see better",
      "Pull, it is faster",
      "It makes no difference"
     ],
     "t": "Push the cart, so you can see where you are going.",
     "s": [
      "src-r"
     ]
    },
    {
     "q": "Where do most slip, trip and fall injuries in wholesale and retail trade happen?",
     "o": [
      "On the same level",
      "On ladders",
      "On roofs"
     ],
     "t": "About 3 out of 4 happen on the same level (NIOSH, 2010 figures).",
     "s": [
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
     "q": "What does \"three points\" on a ladder mean?",
     "o": [
      "Two hands and one foot, or one hand and two feet",
      "Three people hold the ladder",
      "Three steps at a time"
     ],
     "t": "When you climb up or down, keep two hands and one foot, or one hand and two feet, on the ladder.",
     "s": [
      "src-h"
     ]
    },
    {
     "q": "What is wrong with this mat?",
     "o": [
      "The edge is curled up",
      "It is too clean",
      "Nothing"
     ],
     "t": "A mat must lie flat. A curled one should be replaced.",
     "pic": "img/mat.svg",
     "alt": "A floor mat with one end curled up",
     "s": [
      "src-y",
      "src-h"
     ]
    },
    {
     "q": "Which shoes are right for a wet kitchen floor?",
     "o": [
      "Slip-resistant shoes that fit",
      "Old shoes with smooth soles",
      "Loose sandals"
     ],
     "t": "Wear slip-resistant shoes on wet floors. Smooth soles can slip, and loose shoes can trip you.",
     "s": [
      "src-r"
     ]
    }
   ]
  },
  {
   "name": "In a week",
   "day": 7,
   "q": [
    {
     "q": "May you stand on the top step of a stepladder?",
     "o": [
      "No",
      "Yes, if it is quick",
      "Yes, if someone holds it"
     ],
     "t": "The top cap and the top step are not for standing on.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "There is water on the floor past the entrance mat. What does it mean?",
     "o": [
      "The mat is too small or soaked",
      "The mat is working well",
      "Nothing"
     ],
     "t": "The mat is too small or soaked, and needs to be replaced.",
     "s": [
      "src-h"
     ]
    },
    {
     "q": "A cord crosses the walkway every day. What is the best fix?",
     "o": [
      "Put in more outlets, so it does not have to",
      "Tell people to jump over it",
      "Put a rug over it"
     ],
     "t": "More outlets should be put in, so cords do not cross walkways.",
     "s": [
      "src-r"
     ]
    }
   ]
  },
  {
   "name": "In a month",
   "day": 30,
   "q": [
    {
     "q": "A ladder has a cracked step. What happens now?",
     "o": [
      "It is tagged and taken out of use",
      "You step over the cracked one",
      "You fix it with tape"
     ],
     "t": "It is tagged \"Do Not Use\" and taken out of use at once.",
     "s": [
      "src-l"
     ]
    },
    {
     "q": "A light on the stairs is out. Why does it matter?",
     "o": [
      "You cannot see hazards well",
      "It does not, you know the stairs",
      "It saves power"
     ],
     "t": "Poor light makes it hard to see hazards. Report it.",
     "s": [
      "src-h",
      "src-r"
     ]
    },
    {
     "q": "A floor board is broken and cannot be fixed today. What has to happen?",
     "o": [
      "It is blocked off until it is fixed",
      "People are told to be careful",
      "Nothing until tomorrow"
     ],
     "t": "It must be blocked off, so nobody uses that spot until it is fixed.",
     "s": [
      "src-g"
     ]
    }
   ]
  }
 ],
 "placard": {
  "intro": "A sign for the kitchen, stock room or entrance: what to do about a wet floor, where the cleaning supplies are, and whom to call.",
  "head": "SAFETY INSTRUCTIONS",
  "color": "green",
  "h": "Wet floor? Act now.",
  "first": {
   "t": "Do not walk past it.",
   "s": [
    "src-h"
   ]
  },
  "steps": [
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 8L94 88H6z\" fill=\"none\" stroke=\"#000\" stroke-width=\"8\" stroke-linejoin=\"round\"/><path d=\"M50 36v26M50 72v6\" stroke=\"#000\" stroke-width=\"8\"/><\/svg>",
    "b": "WARN",
    "t": "people, and put up a wet floor sign.",
    "s": [
     "src-r"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M62 6L48 62\" stroke=\"#000\" stroke-width=\"7\" stroke-linecap=\"round\"/><path d=\"M30 62h36l10 30H20z\"/><path d=\"M36 74v16M48 74v16M60 74v16\" stroke=\"#fff\" stroke-width=\"4\"/><\/svg>",
    "b": "CLEAN",
    "t": "water right away. Not sure it is water? Do not touch it. Tell {call}.",
    "s": [
     "src-r"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M50 8Q80 48 80 66a30 28 0 0 1-60 0Q20 48 50 8z\" fill=\"none\" stroke=\"#000\" stroke-width=\"7\"/><path d=\"M34 64l12 12 22-26\" fill=\"none\" stroke=\"#000\" stroke-width=\"8\"/><\/svg>",
    "b": "CHECK",
    "t": "Clean and dry? Then take the sign away.",
    "s": [
     "src-r",
     "src-h"
    ]
   },
   {
    "pic": "<svg viewBox=\"0 0 100 100\" aria-hidden=\"true\"><path d=\"M8 14h84v54H46L26 88V68H8z\" fill=\"none\" stroke=\"#000\" stroke-width=\"7\" stroke-linejoin=\"round\"/><path d=\"M50 26v18M50 52v6\" stroke=\"#000\" stroke-width=\"8\"/><\/svg>",
    "b": "REPORT",
    "t": "leaks, ice, torn mats and dead lights.",
    "s": [
     "src-r",
     "src-h"
    ]
   }
  ],
  "boxes": [
   {
    "h": "Walkways and stairs",
    "t": "Keep them clear: no cords, no boxes.",
    "s": [
     "src-r",
     "src-y"
    ]
   },
   {
    "h": "Stepladders",
    "t": "Open all the way, on a level floor. Never stand on the top step or the cap.",
    "s": [
     "src-y",
     "src-l"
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
    "name": "supplies",
    "label": "Where the signs and cleaning supplies are",
    "max": 60,
    "ph": "Closet next to the walk-in cooler",
    "row": "Supplies"
   },
   {
    "name": "call",
    "label": "Whom to call about hazards and repairs",
    "max": 44,
    "ph": "Shift lead, ext. 12",
    "value": "your supervisor",
    "row": "Report to"
   }
  ],
  "qr": "#floor",
  "qrText": "Learn more: scan"
 },
 "signoff": {
  "h": "Slips, trips and falls: sign-off sheet",
  "topic": "wet floors and signs, clear walkways, mats, shoes, light, stairs, carrying loads, and using a stepladder.",
  "col": "Shown where supplies are",
  "fine": {
   "t": "OSHA rules for floors and ladders at work: 29 CFR 1910.22 and 1910.23. This sheet does not replace the ladder training in 29 CFR 1910.30.",
   "s": [
    "src-g",
    "src-l",
    "src-t"
   ]
  }
 },
 "src": {
  "src-r": "NIOSH: shops and warehouses",
  "src-h": "NIOSH: slip guide",
  "src-y": "NIOSH: young workers",
  "src-l": "OSHA 1910.23",
  "src-g": "OSHA 1910.22",
  "src-t": "OSHA 1910.30",
  "src-f": "NIOSH: falls"
 }
};
