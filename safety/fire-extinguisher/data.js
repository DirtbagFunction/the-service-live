/* Words for the games and the quiz. Every sentence is checked against the source it names (see "Sources" on the page). */
window.FX = {
  src: { s1: 'OSHA 1910.157', s2: 'OSHA: using one', s3: 'OSHA: fight or flee', s4: 'OSHA: basics', s5: 'OSHA: placement', s6: 'USFA: extinguishers', s7: 'USFA: cooking', s8: 'USFA: electrical', s9: 'OSHA letter: power strips', s10: 'OSHA 1910.36', s11: 'OSHA 3256', s12: 'OSHA 1910.37' },
  room: [ // x, y, w, h in % of the picture
    { id: 'stove', at: [15.5, 13, 23, 23], n: 'Look at the stove', ok: 1, t: 'The stove. Keep anything that can catch fire away from the stovetop. And stay with the pan: if you leave the kitchen, turn the burner off.', s: 's7' },
    { id: 'outlet', at: [1, 8.5, 13.5, 13], n: 'Look at the outlet above the counter', ok: 1, t: 'Too many plugs in one outlet. Do not overload outlets.', s: 's8' },
    { id: 'blocked', at: [41, 13.5, 26, 43], n: 'Look at the extinguisher', ok: 1, t: 'A blocked extinguisher. Nothing should block it or limit your way to it. Move the boxes.', s: 's6' },
    { id: 'door', at: [70, 13, 25, 45], n: 'Look at the red fire door', ok: 1, t: 'A fire door held open with a wedge. A propped-open fire door makes the fire barrier ineffective.', s: 's11' },
    { id: 'rug', at: [1, 75, 43, 19.5], n: 'Look at the rug', ok: 1, t: 'A cord under the rug. Keep cords out of places where they can be damaged or pinched, like under a carpet or rug.', s: 's8' },
    { id: 'strips', at: [48, 58, 27, 17.5], n: 'Look at the power strips', ok: 1, t: 'One power strip plugged into another. Listed power strips plug straight into a permanently installed outlet, not into another strip or an extension cord.', s: 's9' },
    { id: 'heater', at: [77, 67, 20, 23.5], n: 'Look at the space heater', ok: 1, t: 'A space heater on a power strip. Power strips are not designed for high power loads such as space heaters.', s: 's9' },
    { id: 'alarm', at: [38.5, 1, 13, 8.5], n: 'Look at the ceiling', t: 'The smoke alarm is not one of the hazards here. Keep looking.' },
    { id: 'exit', at: [70, 5.5, 25, 7], n: 'Look at the exit sign', t: 'This one is right: every exit must be clearly visible and marked by a sign that says "Exit".', s: 's12' },
    { id: 'bin', at: [51, 78.5, 15, 18], n: 'Look at the bin', t: 'The bin is not one of the hazards here. Keep looking.' }
  ],
  which: [
    { img: 'bin', q: 'Paper in a wastebasket', a: 'A', t: 'Class A: ordinary materials like paper, cloth and wood.', s: 's6' },
    { img: 'fuel', q: 'Gasoline', a: 'B', t: 'Class B: flammable liquids like gasoline, oil and grease. Never use water on them: it can spread the fire.', s: 's4' },
    { img: 'computer', q: 'A computer that is plugged in', a: 'C', t: 'Class C: electrical equipment that is plugged in. Never use water on an electrical fire.', s: 's4' },
    { img: 'fryer', q: 'Cooking oil in a restaurant fryer', a: 'K', t: 'Class K: cooking oils and fats in cooking appliances. Class K is only meant to be used after the built-in hood system has gone off.', s: 's4' },
    { img: 'wood', q: 'A wooden pallet', a: 'A', t: 'Class A: wood is an ordinary material that burns, like paper and cloth.', s: 's6' },
    { img: 'metal', q: 'Magnesium shavings', a: 'D', t: 'Class D: combustible metals such as magnesium and titanium need a special extinguisher labeled D.', s: 's4' },
    { img: 'fusebox', q: 'A fuse box', a: 'C', t: 'Class C: wiring, fuse boxes and other electrical sources.', s: 's4' },
    { img: 'paint', q: 'Oil-based paint', a: 'B', t: 'Class B: oil-based paint counts as a flammable liquid here, like gasoline and grease.', s: 's6' }
  ],
  // the first answer is the right one; the page shuffles them
  quiz: [
    { name: 'Now', day: 0, q: [
      { q: 'You are about to use an extinguisher. Where should your way out be?', o: ['Behind you', 'Behind the fire', 'It does not matter for a small fire'], t: 'Keep a clear way out behind you as you fight the fire, so that fire, heat or smoke cannot come between you and the exit.', s: 's3' },
      { q: 'Which of these might be small enough for an extinguisher?', o: ['Paper burning inside a wastebasket, and nothing else', 'A fire that has spread from a desk to the curtains', 'A fire partly hidden behind a wall'], t: 'Only a fire that is contained and has not spread to other materials. If it has spread or is partly hidden, get out.', s: 's3' },
      { q: 'What does PASS stand for?', o: ['Pull, Aim, Squeeze, Sweep', 'Push, Aim, Spray, Stop', 'Pull, Alarm, Squeeze, Step back'], t: 'Pull the pin, aim low, squeeze the handle, sweep from side to side.', s: 's2' },
      { q: 'Where do you aim?', o: ['At the base of the fire', 'At the top of the flames', 'At the smoke'], t: 'Aim low, at the base of the fire.', s: 's2' },
      { q: 'The fire looks out. What do you do?', o: ['Back away and watch it', 'Turn around and go back to work', 'Put the pin back in'], t: 'Back away from an extinguished fire in case it flames up again.', s: 's2' } ] },
    { name: 'Tomorrow', day: 1, q: [
      { q: 'Gasoline is burning. Can you use a water extinguisher?', o: ['No, water can spread the fire', 'Yes, water works on any fire', 'Yes, if you stand far back'], t: 'Never use water on a flammable liquid fire. It can make things worse by spreading the fire.', s: 's4' },
      { q: 'Your extinguisher is empty and the fire is still burning. What now?', o: ['Get out right away', 'Look for another extinguisher', 'Fan the smoke away'], t: 'Evacuate immediately if the extinguisher is empty and the fire is not out.', s: 's2' },
      { q: 'What does the letter C on the label mean?', o: ['It is approved for electrical equipment fires', 'It is approved for cooking oil fires', 'It holds carbon dioxide'], t: 'C is for electrical equipment: wiring, fuse boxes, computers and other electrical sources.', s: 's4' } ] },
    { name: 'In a week', day: 7, q: [
      { q: 'You look at the gauge on an extinguisher. Where should the needle be?', o: ['In the green zone', 'At zero', 'Anywhere, the gauge is only for experts'], t: 'The needle should be in the green zone. That shows the extinguisher is fully charged.', s: 's5' },
      { q: 'Smoke is quickly filling the room and it is getting hard to see. What do you do?', o: ['Get out right away', 'Crawl closer and keep spraying', 'Open a window and keep fighting it'], t: 'If smoke is quickly filling the room, do not fight the fire. Evacuate immediately.', s: 's3' },
      { q: 'Which letter is for cooking oils and fats in cooking appliances?', o: ['K', 'A', 'D'], t: 'K. These are often found in commercial kitchens.', s: 's6' } ] },
    { name: 'In a month', day: 30, q: [
      { q: 'You are not quite sure you can fight this fire. What do you do?', o: ['Get out right away', 'Try for one minute first', 'Wait and see if it grows'], t: 'If you have the slightest doubt about your ability to fight a fire, evacuate immediately.', s: 's2' },
      { q: 'Someone stacked boxes in front of the extinguisher. What do you do?', o: ['Get them moved, so nothing blocks it', 'Leave them, everyone knows where it is', 'Put a note on the boxes'], t: 'Be sure nothing is blocking or limiting your ability to reach it.', s: 's6' },
      { q: 'An employer provides extinguishers for employees to use. How often must it teach them about using them?', o: ['When they are hired, and at least once a year after that', 'Once, when they are hired', 'Every five years'], t: 'OSHA requires this education at first hire and at least annually after that.', s: 's1' } ] }
  ]
};
