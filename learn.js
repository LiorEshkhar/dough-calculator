/* The Learn tab: the steps of bread baking, one after the other. The other languages have their versions of these sentences
   in de.js, es.js, fr.js and it.js, so a sentence that changes here has to change there as well.
   facts: up to three key figures. parts: a heading and what follows it; "steps" are numbered sentences, "notes" are not,
   "terms" are a word and its explanation, "table" has the heads of its columns first,
   "move" is a moving drawing in moves.js, made for exactly these steps. The lessons with a "mark" stand before the steps.
   pic: drawn on 320 x 170, coloured by the classes in index.html (d dough, l light, k darker, b crust, w and g tools, p pen). */
window.DOUGH_LEARN = [
  { id: 'flour', group: "Basics", name: "Flour types", short: "What the numbers mean, and which one to take",
    lead: "Two things set flours apart: how much of the grain is in them, and how much protein. The first decides colour and flavour, the second how well the dough holds its gas.",
    facts: [],
    parts: [
      { head: "What the number means", notes: [
        "The white core of the grain gives starch and gluten. Bran and germ give flavour, fibre and minerals.",
        "The number counts the minerals. The higher it is, the more of the outer layers are in the flour. That makes it darker and gives it more flavour.",
        "It says nothing about strength. For that, look for the protein on the packet.",
      ] },
      { head: "Which types match", table: [
        ["", "DE", "CH", "FR", "IT"],
        ["Very white", "405", "400", "T45", "00"],
        ["White", "550", "550", "T55", "0"],
        ["Half-white", "812", "720", "T80", "1"],
        ["Darker", "1050", "1100", "T110", "2"],
      ], notes: [
        "Whole grain flour contains the whole grain. In Switzerland it is type 1900, in France T150, in Italy integrale.",
        "Swiss packets carry names instead of numbers. Halbweissmehl is the half-white flour, Ruchmehl the darker one.",
        "In Britain and North America flour is sold by strength. Plain or all-purpose flour is close to the white row here, bread flour has more protein.",
      ] },
      { head: "How much protein", terms: [
        ["8–10 %", "Cakes, biscuits and pastry, which should stay tender."],
        ["11–13 %", "Bread, rolls and pizza. This fits most recipes."],
        ["14 % and more", "Brioche, panettone and doughs that rise for days."],
      ] },
      { head: "Other grains", terms: [
        ["Whole wheat flour", "Takes up more water and rises faster. Where white flour needs 70 % hydration, it needs 75 to 80 %."],
        ["Rye flour", "Full of flavour, sticky, and with hardly any gluten that holds. Up to 20 % suits almost every bread. From about a third on it needs sourdough, or the crumb turns gummy."],
        ["Spelt flour", "Nutty, with a gluten that tears easily. Knead it gently and not for long, and take a little less water."],
        ["Durum flour", "Gives a golden crumb and a mild, slightly sweet taste. It works best mixed with white flour."],
      ] },
      { head: "Good to know", notes: [
        "Every flour takes up water differently. With a new one, hold back a little water, and add it only if the dough can take it.",
        "In a recipe you can mix several flours under Flour composition. The rising times follow.",
        "Keep flour cool, dry and closed. White flour lasts about a year, whole grain only a few months, because the germ contains oil.",
      ] },
    ],
    mark: '<path d="M12 21V8M12 8c-2-1.500-2-4 0-5.500 2 1.500 2 4 0 5.500zM12 13c-3 0-4.500-1.500-4.500-4.500 3 0 4.500 1.500 4.500 4.500zM12 13c3 0 4.500-1.500 4.500-4.500-3 0-4.500 1.500-4.500 4.500zM12 18c-3 0-4.500-1.500-4.500-4.500 3 0 4.500 1.500 4.500 4.500zM12 18c3 0 4.500-1.500 4.500-4.500-3 0-4.500 1.500-4.500 4.500z"/>',
    pic: '<path class="b" d="M70 88c0-28 36-48 86-48 54 0 96 22 96 50s-44 48-96 48c-50 0-86-22-86-50z"/><path class="l" d="M80 88c0-22 32-38 77-38 49 0 85 17 85 40s-38 38-85 38c-45 0-77-18-77-40z"/><path class="k" d="M80 86c14-2 32 8 40 22 4 7 3 12-2 14-24-6-39-19-38-36z"/><text class="in" x="172" y="94">White core</text><path class="p" d="M226 54l16-20M92 104l-22 26"/><text class="lab" x="256" y="28">Bran</text><text class="lab" x="58" y="148">Germ</text>' },
  { id: 'tools', group: "Basics", name: "Equipment", short: "What you need, and what can wait",
    lead: "Good bread needs very little. A scale, a bowl and a heavy pot are enough to start.",
    facts: [],
    parts: [
      { head: "To begin with", terms: [
        ["Digital scale", "Accurate to 1 g. It makes more difference than any other tool."],
        ["Large bowl", "With room for the dough to double, and a lid or a plate to cover it."],
        ["Dough scraper", "Divides the dough, lifts it when it sticks and cleans the table."],
        ["Heavy pot with a lid", "Stores the heat and traps the steam. Check that the lid and its knob can take 250 °C."],
        ["Wire rack", "Lets air reach the base while the bread cools."],
      ] },
      { head: "Worth having later", terms: [
        ["Proofing basket", "Holds soft dough in shape during the final proof."],
        ["Probe thermometer", "For the water, the dough and the core of the bread."],
        ["Razor blade with a holder", "Cuts cleanly, without dragging the dough along."],
        ["Precision scale", "Shows tenths of a gram, for small amounts of yeast."],
        ["Baking stone or steel", "For pizza, rolls and baguettes. Steel passes the heat on faster, stone more gently."],
        ["Stand mixer", "Helps with brioche and large amounts. Most other doughs work well by hand."],
      ] },
      { head: "What can stand in", terms: [
        ["Instead of a pot", "A heavy tray heated in the oven, and a cup of hot water in a second metal tray."],
        ["Instead of a basket", "A bowl lined with a well-floured cloth."],
        ["Instead of a blade", "A very sharp knife, plain or serrated."],
        ["Instead of a stone", "A tray turned upside down and heated in the oven."],
      ] },
      { head: "Good to know", notes: [
        "Hold the hot pot with thick, dry gloves. A damp cloth lets the heat through at once.",
        "Don’t wash a cane proofing basket. Brush it out and let it dry well, or it goes mouldy.",
        "Let a baking stone heat up and cool down with the oven. Cold water on the hot stone can crack it.",
      ] },
    ],
    mark: '<path d="M5 11h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 13H5M19 13h2.500M5 11c.5-3 3-4.500 7-4.500s6.500 1.500 7 4.500M12 6.500V4"/>',
    pic: '<path class="p" d="M24 136H296"/><path class="g" d="M46 92h76v28a14 14 0 0 1-14 14H60a14 14 0 0 1-14-14zM34 97h14v9h-8a6 6 0 0 1-6-6zM120 97h14v3a6 6 0 0 1-6 6h-8zM43 87c3-13 19-19 41-19s38 6 41 19z"/><rect class="g" x="76" y="58" width="16" height="12" rx="4"/><path class="d" d="M150 88c4-19 20-28 40-28s36 9 40 28z"/><path class="s" d="M166 76c5-5 12-7 20-7.500"/><path class="k" d="M144 86h92a4 4 0 0 1 4 5c-4 26-18 43-34 43h-32c-16 0-30-17-34-43a4 4 0 0 1 4-5z"/><path class="r" d="M146 99h88M151 111h78M160 123h60"/><g transform="rotate(12 268 104)"><path class="w" d="M250 74h36v52a8 8 0 0 1-8 8h-20a8 8 0 0 1-8-8z"/><rect class="b" x="246" y="62" width="44" height="16" rx="7"/></g>' },
  { id: 'weigh', group: "Dough", name: "Weighing", short: "Grams and baker’s percentages",
    lead: "Every bake starts on the scale. A cup of flour can weigh 120 g or 150 g, depending on how it was filled. Grams are always the same.",
    facts: [["Flour", "100 %"], ["Water", "60–80 %"], ["Salt", "2 %"]],
    parts: [
      { head: "How to do it", steps: [
        "Put the bowl on the scale and set it to zero. Do the same again after every ingredient.",
        "Weigh salt and yeast in a small dish first. A slip is easy to correct there, but not in the bowl.",
        "For a few grams of yeast, use a scale that shows tenths of a gram.",
      ] },
      { head: "Good to know", notes: [
        "In baker’s percentages the flour is always 100 %, and everything else is measured against it. With 500 g of flour, 2 % salt is 10 g.",
        "That way a recipe works in any size. Change the number of pieces, and every amount follows.",
        "Hydration is the share of water. At 65 % a dough is firm and easy to shape, at 80 % it is soft and sticky.",
      ] },
    ],
    pic: '<path class="l" d="M113 74c8-24 26-38 47-38s39 14 47 38z"/><path class="w" d="M98 72h124c0 22-18 36-40 36h-44c-22 0-40-14-40-36z"/><path class="w" d="M96 114h128a12 12 0 0 1 12 12v6a12 12 0 0 1-12 12H96a12 12 0 0 1-12-12v-6a12 12 0 0 1 12-12z"/><rect class="g" x="130" y="119" width="60" height="20" rx="5"/><text class="num" x="160" y="134">500 g</text><path class="e" d="M106 108h108"/>' },
  { id: 'autolyse', group: "Dough", name: "Autolyse", short: "Flour and water rest first",
    lead: "Flour and water are mixed and left alone before anything else goes in. The flour soaks up the water, and gluten forms without any kneading.",
    facts: [["Rest", "20–60 min"], ["Whole grain", "1 h"]],
    parts: [
      { head: "How to do it", steps: [
        "Mix the flour and water until no dry flour is left. It may look rough.",
        "Cover the bowl and leave it for 20 to 60 minutes.",
        "Add the starter or yeast and the salt, and go on mixing.",
      ] },
      { head: "When it helps", notes: [
        "Whole grain flour gains the most, because bran takes up water slowly.",
        "Soft, wet doughs become easier to handle.",
        "With a firm dough and a machine you can skip it.",
      ] },
      { head: "Good to know", notes: [
        "Salt waits until after the rest, because it tightens the gluten.",
        "The dough then needs less kneading. Stop the machine sooner than usual.",
      ] },
    ],
    pic: '<path class="d" d="M100 88c2-10 12-8 16-14 5-8 16-4 22-10 8-7 18-2 26-6 9-4 18 2 24 8 6 5 14 3 17 11 2 6 12 5 13 11z"/><path class="l" d="M126 78a4 4 0 1 1 .1 0zM164 69a5 5 0 1 1 .1 0zM194 80a3.500 3.500 0 1 1 .1 0z"/><path class="w" d="M88 86h144c0 34-24 56-52 56h-40c-28 0-52-22-52-56z"/><circle class="p" cx="252" cy="48" r="18"/><path class="p" d="M252 38v10l7 5"/><path class="f" d="M84 34c7 9 10 14 10 19a10 10 0 0 1-20 0c0-5 3-10 10-19z"/>' },
  { id: 'mix', group: "Dough", name: "Mixing and kneading", short: "From a rough mass to a smooth dough",
    lead: "Mixing spreads everything evenly. Kneading links the gluten into a net that holds the gas, and with it the shape of the bread.",
    facts: [["By hand", "8–12 min"], ["Machine", "6–10 min"], ["Dough", "24–26 °C"]],
    parts: [
      { head: "How to do it", steps: [
        "Mix slowly until everything is wet, about 3 minutes in a machine.",
        "Then knead faster, until the dough is smooth and comes away from the bowl.",
        "Add butter late and in small pieces. Fat coats the flour and slows the gluten down.",
        "Work in nuts, seeds or fruit at the very end.",
      ] },
      { head: "Kneading by hand", move: 'knead', steps: [
        "Push the dough away from you with the heel of your hand.",
        "Fold the far end back over the top.",
        "Turn the dough a quarter.",
        "Go on like this for 8 to 12 minutes, until the dough is smooth.",
      ] },
      { head: "Signs it is ready", notes: [
        "Pull a small piece apart between your fingers. When it stretches into a thin skin you can almost see through, the gluten is ready.",
        "A dough that rises for many hours doesn’t need to get that far. Time and a few folds do the rest.",
      ] },
      { head: "Good to know", notes: [
        "The water sets the temperature. With flour and kitchen at 20 °C, water at about 30 °C gives a dough of about 25 °C.",
        "A machine warms the dough, so use cooler water when you knead for long.",
        "Over-kneaded dough turns shiny, sticky and slack. By hand that hardly ever happens.",
      ] },
    ],
    pic: '<path class="d" d="M42 98c-6-8 2-12 0-20-2-9 9-9 12-16 4-8 12-2 19-6 8-5 13 3 21 4 8 2 5 11 11 16 6 6-2 11 0 18 2 9-9 8-13 14-5 7-12 1-20 3-9 3-12-5-19-6-7 0-6-3-11-7z"/><path class="k" d="M62 74a3 3 0 1 1 .1 0zM84 92a3.500 3.500 0 1 1 .1 0zM88 70a2.500 2.500 0 1 1 .1 0zM66 100a2.500 2.500 0 1 1 .1 0z"/><path class="p" d="M120 77l9 9-9 9"/><path class="d" d="M142 90c-2-12 2-20 11-26 9-5 20-5 29 0 9 6 13 15 11 26-2 13-12 21-26 21-13 0-23-8-25-21z"/><path class="k" d="M160 78a2.500 2.500 0 1 1 .1 0zM178 95a2.500 2.500 0 1 1 .1 0z"/><path class="p" d="M206 77l9 9-9 9"/><circle class="d" cx="253" cy="86" r="28"/><path class="s" d="M235 79q8.4 -6.8 20 -7.2"/>' },
  { id: 'bulk', group: "Dough", name: "Bulk fermentation", short: "The first rise, where the flavour comes from",
    lead: "The whole dough rises in one piece. Yeast fills it with gas, and time gives it flavour.",
    facts: [["Dough", "24–26 °C"], ["Yeast", "1–3 h"], ["Starter", "4–8 h"]],
    parts: [
      { head: "How to do it", steps: [
        "Put the dough into a lightly oiled container with straight sides, and cover it.",
        "Mark its height, so that you can see how far it has risen.",
        "Keep it out of draughts, at an even temperature.",
      ] },
      { head: "Signs it is ready", notes: [
        "Yeast dough has about doubled. Sourdough has grown by half to three quarters.",
        "The surface is domed, bubbles show at the edge, and the dough wobbles when you shake the container.",
      ] },
      { head: "Good to know", notes: [
        "Temperature counts more than the clock. At 28 °C a dough needs only about half as long as at 20 °C.",
        "Set your dough temperature in the schedule of a recipe, and the times follow.",
        "A slower rise is no drawback. The bread tastes fuller and keeps longer.",
      ] },
    ],
    pic: '<path class="d" d="M70 102c18-5 58-5 76 0v26a14 14 0 0 1-14 14H84a14 14 0 0 1-14-14z"/><path class="d" d="M178 62c16-15 60-15 76 0v66a14 14 0 0 1-14 14h-48a14 14 0 0 1-14-14z"/><path class="l" d="M192 82a5 5 0 1 1 .1 0zM238 92a7 7 0 1 1 .1 0zM212 112a6 6 0 1 1 .1 0zM246 126a4 4 0 1 1 .1 0zM190 128a4 4 0 1 1 .1 0zM216 78a3.500 3.500 0 1 1 .1 0z"/><path class="j" d="M70 30h76v98a14 14 0 0 1-14 14h-48a14 14 0 0 1-14-14z"/><path class="j" d="M178 30h76v98a14 14 0 0 1-14 14h-48a14 14 0 0 1-14-14z"/><path class="q" d="M56 101h212"/><path class="p" d="M282 98V62M275.6 68.0L282 60L288.4 68.0"/>' },
  { id: 'fold', group: "Dough", name: "Folding", short: "Strength for soft doughs",
    lead: "You pull the dough up and lay it over itself, instead of kneading it for longer. Every round makes it stronger and evens out its temperature.",
    facts: [["Rounds", "1–4"], ["Interval", "30–45 min"]],
    parts: [
      { head: "Stretch and fold", move: 'fold', steps: [
        "Wet your hand and take hold of the dough at the edge.",
        "Pull it up as far as it goes without tearing.",
        "Lay it over the middle.",
        "Turn the bowl a quarter and repeat, until you have gone around once.",
      ] },
      { head: "Coil fold", move: 'coil', steps: [
        "Slide wet hands under the middle of the dough.",
        "Lift it slowly, until the ends come off the base.",
        "Lower it, so that the ends roll in underneath.",
        "Turn the container a quarter and repeat, until the dough holds together.",
      ] },
      { head: "Which one when", notes: [
        "Stretch and fold builds strength quickly. It suits the first rounds, and doughs that are not too soft.",
        "Coil folds are gentler and keep the gas in. They suit very soft dough and the later rounds.",
      ] },
      { head: "How many rounds", notes: [
        "After each round, cover the dough and let it rest for 30 to 45 minutes.",
        "Firm or well-kneaded dough: none or one.",
        "Soft dough from about 70 % hydration: two to four, all in the first half of the rise.",
        "You can stop when the dough holds its shape for a while and resists when you pull.",
      ] },
      { head: "Good to know", notes: [
        "Olives, nuts or cheese can go in with the first round.",
        "Pure rye dough isn’t folded. It has hardly any gluten to strengthen.",
      ] },
    ],
    pic: '<rect class="d" x="112" y="42" width="96" height="96" rx="26"/><path class="k" d="M118 58c12-16 72-16 84 0 2 18-10 38-42 40-32-2-44-22-42-40z"/><path class="p" d="M160 20c30 0 34 34 4 52M172.2 74.2L162 73L165.4 63.3"/><path class="q2" d="M94 90h26M114.0 83.6L122 90L114.0 96.4M226 90h-26M206.0 96.4L198 90L206.0 83.6M160 156v-22M153.6 140.0L160 132L166.4 140.0"/>' },
  { id: 'divide', group: "Shaping", name: "Dividing", short: "Equal pieces, few cuts",
    lead: "The first rise ends here. The dough is cut into pieces of the same weight, so that they rise and bake at the same pace.",
    facts: [["Roll", "70–90 g"], ["Pizza", "200–280 g"], ["Bread", "750–1000 g"]],
    parts: [
      { head: "How to do it", steps: [
        "Tip the dough out onto a lightly floured table.",
        "Press a dough scraper or a large knife straight down. Don’t tear or saw.",
        "Weigh every piece, and add or cut off a little until it fits.",
      ] },
      { head: "Good to know", notes: [
        "Make few cuts. One large piece is better than many scraps.",
        "Put scraps in the middle of a piece, where they disappear when you shape it.",
        "The dough keeps rising while you work, so cover the pieces that are waiting.",
        "For a single bread you skip this step.",
      ] },
    ],
    pic: '<path class="d" d="M62 70h44v64H62a18 18 0 0 1-18-18V88a18 18 0 0 1 18-18zM118 70h54v64h-54zM196 70h54a18 18 0 0 1 18 18v28a18 18 0 0 1-18 18h-54z"/><rect class="w" x="180" y="34" width="8" height="84" rx="1.500"/><rect class="b" x="176" y="18" width="16" height="26" rx="6"/><path class="s" d="M56 86q6.72 -5.44 16 -5.76"/>' },
  { id: 'preshape', group: "Shaping", name: "Preshaping", short: "A simple round before the real shape",
    lead: "Each piece becomes a simple round or a short roll. This gives them all the same start, and some tension before the final shape.",
    facts: [],
    parts: [
      { head: "How to do it", steps: [
        "Fold the edges into the middle all the way round, and turn the piece over.",
        "Cup your hands behind it and draw it towards you. The table holds the underside, and the top tightens.",
        "Turn it a little and repeat, until the top is smooth.",
      ] },
      { head: "How tight", notes: [
        "Slack dough: tighter, so that it doesn’t spread.",
        "Dough that has risen a lot: loosely, so that the gas stays in and you can shape it sooner.",
      ] },
      { head: "Good to know", notes: [
        "Round for rolls and for round or oval bread, a short roll for baguettes, bagels and braids.",
        "Ciabatta and focaccia skip this step. They keep the shape they are cut in.",
      ] },
    ],
    pic: '<path class="d" d="M46 132c-8-10 2-16 0-26-1-9 12-8 17-15 6-8 14-1 24-3 10-3 13 6 21 9 9 4 4 13 9 20 3 6 1 12-3 15z"/><path class="p" d="M140 95l9 9-9 9"/><path class="d" d="M183.0 132C173.0 132 174.0 105.12 182 89.76C194.24 70.56 209.6 68 224 68S253.76 70.56 266 89.76C274 105.12 275 132 265 132z"/><path class="s" d="M192 96q10.92 -8.84 26 -9.36"/><path class="p" d="M30 132H290"/><path class="p" d="M262 60c18 14 22 34 16 50M286.2 106.6L277.5 112L274.1 102.3M186 60c-18 14-22 34-16 50M173.9 102.3L170.5 112L161.8 106.6"/>' },
  { id: 'bench', group: "Shaping", name: "Bench rest", short: "A pause to relax the dough",
    lead: "After preshaping the dough is tense and springs back. A short rest on the table relaxes it, so that it can be shaped without tearing.",
    facts: [["Rest", "15–30 min"]],
    parts: [
      { head: "How to do it", steps: [
        "Leave a hand’s width between the pieces.",
        "Cover them with a cloth or a bowl, so that no dry skin forms.",
        "Shape them when they have spread a little and feel soft.",
      ] },
      { head: "Signs it is ready", notes: [
        "Pull the dough gently. If it springs straight back, give it another five minutes.",
      ] },
      { head: "Good to know", notes: [
        "The tighter the preshape, the longer the rest.",
        "In a warm kitchen, or when the dough has already risen a lot, 10 to 15 minutes are enough.",
      ] },
    ],
    pic: '<path class="d" d="M60.0 132C50.0 132 51.0 106.8 59 92.4C67.82 74.4 80.3 72 92 72S116.18 74.4 125 92.4C133 106.8 134 132 124 132z"/><path class="s" d="M68 98q8.4 -6.8 20 -7.2"/><path class="p" d="M150 95l9 9-9 9"/><path class="d" d="M179.0 132C169.0 132 170.0 113.52 178 102.96C192.52 89.76 209.8 88 226 88S259.48 89.76 274 102.96C282 113.52 283 132 273 132z"/><path class="s" d="M190 110q10.08 -8.16 24 -8.64"/><path class="p" d="M30 132H290"/><path class="q" d="M34 124C40 52 70 50 92 50c40 0 90 14 134 18 30 3 52 20 58 56"/>' },
  { id: 'shape', group: "Shaping", name: "Shaping", short: "A tight skin that holds the bread up",
    lead: "Now the dough gets its final form. What matters most is a tight skin. It holds the dough up during the final proof and in the oven.",
    facts: [],
    parts: [
      { head: "For round or oval bread", steps: [
        "Turn the piece over onto a little flour and pat it flat, gently.",
        "Fold the sides into the middle, then roll it up from the top, pressing lightly with each turn.",
        "Close the seam, and draw the piece towards you until the skin is tight.",
        "Put it into a floured basket with the seam up, or onto a tray with the seam down.",
      ] },
      { head: "Good to know", notes: [
        "Use little flour. The seam only holds if the dough can stick to itself.",
        "Dust the basket with half rice flour, half wheat flour. Rice flour takes up little water, so nothing sticks.",
        "When the skin begins to tear, stop. Let the piece rest for five minutes, then go on.",
        "Cover the dough, so that it doesn’t dry out.",
      ] },
    ],
    pic: '<rect class="d" x="34" y="48" width="78" height="80" rx="22"/><path class="p" d="M20 88h26M40.0 81.6L48 88L40.0 94.4M126 88h-26M106.0 94.4L98 88L106.0 81.6"/><path class="q" d="M60 58v60M86 58v60"/><path class="p" d="M142 79l9 9-9 9"/><path class="d" d="M168 88c0-19 24-33 60-33s60 14 60 33-24 33-60 33-60-14-60-33z"/><path class="s" d="M186 82c8-10 22-15 38-16"/>' },
  { id: 'proof', group: "Shaping", name: "Final proof", short: "The last rise, and when it is enough",
    lead: "The shaped dough rises one last time. It should go into the oven while it still has some strength left.",
    facts: [["Kitchen", "1–3 h"], ["Fridge", "8–48 h"]],
    parts: [
      { head: "The finger test", steps: [
        "Flour a finger and press it about 1 cm into the dough.",
        "If the dent springs back at once, wait longer.",
        "If it comes back slowly and a small dent stays, it is time to bake.",
        "If it stays as it is, the dough has gone too far. Bake it right away and don’t score it deeply.",
      ] },
      { head: "Good to know", notes: [
        "Straight from the fridge this test says little. Cold dough always comes back slowly.",
        "In the fridge the dough almost stands still. That gives it flavour, and lets you bake when it suits you.",
        "It can go from the fridge straight into the oven. Cold dough is firm and easy to score.",
      ] },
    ],
    pic: '<path class="d" d="M30.0 112C20.0 112 21.0 91 29.0 79C38 65 44 63 51 62H73C80 63 86 65 95.0 79C103.0 91 104.0 112 94.0 112z"/><path class="p" d="M62 54v-28M55.6 33.0L62 25L68.4 33.0"/><path class="d" d="M128.0 112C118.0 112 119.0 91 127.0 79C136 65 142 63 149 62C153 62 153 70 160 70S167 62 171 62C178 63 184 65 193.0 79C201.0 91 202.0 112 192.0 112z"/><path class="p" d="M160 54v-12M153.6 49.0L160 41L166.4 49.0"/><path class="d" d="M226.0 112C216.0 112 217.0 91 225.0 79C234 65 240 63 247 62C251 62 251 84 258 84S265 62 269 62C276 63 282 65 291.0 79C299.0 91 300.0 112 290.0 112z"/><path class="p" d="M16 112H304"/><text class="lab" x="62" y="140">Too early</text><text class="lab" x="160" y="140">Just right</text><text class="lab" x="258" y="140">Too late</text>' },
  { id: 'score', group: "Baking", name: "Scoring", short: "A cut that decides where it opens",
    lead: "In the oven the bread grows faster than its crust can stretch. A cut gives it a place to open. Without one it tears where the skin is weakest.",
    facts: [["Depth", "1 cm"], ["Angle", "30–45°"]],
    parts: [
      { head: "How to do it", steps: [
        "Take a razor blade or a thin, very sharp knife.",
        "Cut just before baking, in one quick stroke.",
        "For an ear, a crust that lifts along the cut, hold the blade flat. For a cross or a pattern, hold it upright.",
      ] },
      { head: "Good to know", notes: [
        "Dust the dough with flour first, and the cut stands out.",
        "Keep fine patterns shallow. One deeper cut takes the rise.",
        "Dough that has proofed too long sinks when it is cut. Cut it lightly or not at all.",
        "Pizza, focaccia, ciabatta, bagels and braided bread are not scored.",
      ] },
    ],
    pic: '<path class="k" d="M58 96c0-26 40-46 92-46s92 20 92 46-40 46-92 46-92-20-92-46z"/><path class="l" d="M88 104c22-24 74-36 124-24-34 4-88 14-124 24z"/><path class="s2" d="M88 104c36-10 90-20 124-24"/><g transform="rotate(-24 226 62)"><rect class="w" x="212" y="56" width="30" height="13" rx="2"/><rect class="g" x="238" y="57.500" width="62" height="10" rx="5"/></g>' },
  { id: 'bake', group: "Baking", name: "Baking", short: "Strong heat, steam, then a dry finish",
    lead: "The heat makes the gas expand, and the bread rises once more. Steam keeps the crust soft while it grows. After that the crust should dry and brown.",
    facts: [["Oven", "230–250 °C"], ["Steam", "15–20 min"], ["Core", "93–98 °C"]],
    parts: [
      { head: "How to do it", steps: [
        "Heat the oven for 30 to 60 minutes with a tray, stone or heavy pot inside. It needs longer than its light suggests.",
        "Bake the bread in the pot with the lid on, or pour a cup of hot water into a hot metal tray at the bottom of the oven. Keep your face and arms away from the steam.",
        "After 15 to 20 minutes take the lid off, or open the oven and let the steam out. Turn the heat down to about 220 °C.",
        "Bake until the crust is a deep brown.",
      ] },
      { head: "Signs it is ready", notes: [
        "The bread feels light for its size and sounds hollow when you knock on its base.",
        "A thermometer in the middle shows 93 to 98 °C, in soft, rich bread about 90 °C. If the crust is still pale, bake it longer all the same.",
      ] },
      { head: "Good to know", notes: [
        "Dough with sugar, milk or egg browns quickly. It bakes at 180 to 200 °C, without steam.",
        "Every recipe has its own times and temperatures under Baking.",
      ] },
    ],
    pic: '<path class="g" d="M30 86h104v42a16 16 0 0 1-16 16H46a16 16 0 0 1-16-16z"/><path class="g" d="M18 92h14v10h-9a5 5 0 0 1-5-5zM132 92h14v5a5 5 0 0 1-5 5h-9z"/><path class="g" d="M26 80c4-18 26-26 56-26s52 8 56 26z"/><rect class="g" x="72" y="42" width="20" height="14" rx="5"/><path class="p" d="M158 95l9 9-9 9"/><path class="b" d="M194 88c2-24 22-36 48-36s46 12 48 36z"/><path class="l" d="M218 70c12-9 32-12 48-7-16 1-32 3-48 7z"/><path class="g" d="M190 86h104v42a16 16 0 0 1-16 16H206a16 16 0 0 1-16-16z"/><path class="g" d="M178 92h14v10h-9a5 5 0 0 1-5-5zM292 92h14v5a5 5 0 0 1-5 5h-9z"/><path class="p" d="M220 42c-7-7 7-11 0-19"/><path class="p" d="M242 38c-7-7 7-11 0-19"/><path class="p" d="M264 42c-7-7 7-11 0-19"/>' },
  { id: 'cool', group: "Baking", name: "Cooling", short: "The bread finishes on the rack",
    lead: "Inside, the bread is still very hot and moist. The crumb only sets while it cools.",
    facts: [["Rolls", "30 min"], ["Bread", "1–2 h"], ["Rye bread", "12–24 h"]],
    parts: [
      { head: "How to do it", steps: [
        "Take the bread out of the pot or tin at once, so that the crust stays crisp.",
        "Put it on a rack, with air on all sides. On a flat surface moisture collects, and the base turns soft.",
        "Cut it only when it no longer feels warm.",
      ] },
      { head: "Good to know", notes: [
        "Bread that is cut too early has a gummy crumb and dries out faster.",
        "Pizza and flatbread are the exception. They are best straight from the oven.",
        "For a soft crust, cover rolls and sweet bread with a cloth while they cool.",
      ] },
    ],
    pic: '<path class="b" d="M96 104c-12 0-16-14-10-28 8-18 34-28 74-28s66 10 74 28c6 14 2 28-10 28z"/><path class="l" d="M118 72c24-14 60-18 88-9-30 1-60 4-88 9z"/><path class="p" d="M52 110h216M66 110v20M254 110v20M92 110v7M126 110v7M160 110v7M194 110v7M228 110v7"/><path class="q2" d="M109 150v-18M102.6 138.0L109 130L115.4 138.0M160 150v-18M153.6 138.0L160 130L166.4 138.0M211 150v-18M204.6 138.0L211 130L217.4 138.0"/><path class="p" d="M138 38c-7-7 7-11 0-19"/><path class="p" d="M160 34c-7-7 7-11 0-19"/><path class="p" d="M182 38c-7-7 7-11 0-19"/>' },
  { id: 'store', group: "Baking", name: "Storing", short: "Fresh for longer, and not in the fridge",
    lead: "Bread goes stale mostly because its starch firms up. That happens fastest in the fridge, more slowly at room temperature, and hardly at all in the freezer.",
    facts: [["Baguette", "1 day"], ["Sourdough bread", "4–5 days"], ["Frozen", "3 months"]],
    parts: [
      { head: "How to keep it", steps: [
        "Let it cool completely first. Otherwise moisture collects, and it goes mouldy.",
        "Keep it in a bread bin, a paper bag or a cloth, with the cut side down. Soft bread keeps better in a closed bag.",
        "Freeze what you won’t eat in time. Slice it first, and you can take out just what you need.",
      ] },
      { head: "Fresh again", notes: [
        "Slices can go from the freezer straight into the toaster.",
        "For a whole bread, wet the crust a little and heat it at 180 °C for about 10 minutes. Eat it the same day.",
      ] },
      { head: "Good to know", notes: [
        "Sourdough and preferments keep bread fresh for longer, and rye even more so.",
        "If you see mould, throw the whole bread away. It reaches further than you can see.",
      ] },
    ],
    pic: '<path class="b" d="M46 128V82c0-24 18-42 44-42s44 18 44 42v46z"/><path class="l" d="M64 72c8-14 22-20 38-18-14 4-27 9-38 18z"/><path class="w" d="M30 128h120a5 5 0 0 1 0 12H30a5 5 0 0 1 0-12z"/><path class="j2" d="M186 46h92a8 8 0 0 1 8 8v78a8 8 0 0 1-8 8h-92a8 8 0 0 1-8-8V54a8 8 0 0 1 8-8z"/><path class="b" d="M194 126V92c-8-6-3-20 12-20h12c15 0 20 14 12 20v34z"/><path class="l" d="M199 121V90c-5-5-2-13 8-13h10c10 0 13 8 8 13v31z"/><path class="p" d="M243.0 98.0L269.0 98.0M249.5 86.7L262.5 109.3M262.5 86.7L249.5 109.3"/>' },
];
