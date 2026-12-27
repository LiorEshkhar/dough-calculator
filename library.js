// Ready-made recipes for the Search page. Anyone can add them to their own recipes.
// All amounts are in percent of the flour. Every recipe names its own flours (they add up to 100) and has a kind for the
// filters: 'Bread', 'Flat' (pizza and flat breads) or 'Sweet'. Yeast is given as instant yeast, whatever kind the recipe uses.
{
const strong = 'Strong bread flour', plain = 'All-purpose flour', whole = 'Whole wheat flour', w550 = 'Wheat flour 550';
const mix = o => Object.entries(o).map(([n, p]) => ({ n, p }));
// A step: name, time, how often, and whether it is the main rise ('bulk') or the final one ('proof')
const s = (n, t, x = 1, r = 'fix') => ({ n, t, x, r });
const fold = (x, t = '30 min') => s('Fold', t, x, ''), bulk = (t, n = 'Bulk fermentation') => s(n, t, 1, 'bulk'), proof = (t, n = 'Final proof') => s(n, t, 1, 'proof');
const heat = (c, m, n = 'Preheat') => ({ k: 'pre', n, c, m, s: false }), bake = (c, m, steam = false, n = 'Bake') => ({ k: 'bake', n, c, m, s: steam });
// Rise times come from the estimate in index.html; the times here are what a recipe says at 24 °C. rb and rp: how far this dough
// is let go in the bulk rise and the proof, against an ordinary one (1). A no-knead dough goes much further, a bagel only rests
const sour = { leaven: 'starter', sunit: '%', shyd: 100, tmode: 'temp' }, yeast = { leaven: 'instant', tmode: 'temp' };
const hearth = [heat(250, 45), bake(230, 20, true), bake(210, 25)];

window.DOUGH_LIBRARY = [
  // Sourdough breads
  { kind: 'Bread', name: 'Sourdough bread', ...sour, n: 1, w: 860, hyd: 65, salt: 2, starter: 20, mix: mix({ [strong]: 100 }),
    steps: [fold(4), bulk('2–4 h'), s('Shape, then fridge', '12–16 h')], bake: hearth },
  { kind: 'Bread', name: 'Country bread', ...sour, n: 1, w: 900, hyd: 68, salt: 2, starter: 20, mix: mix({ [strong]: 80, [whole]: 10, 'Whole rye flour': 10 }),
    steps: [fold(4), bulk('3 h'), s('Shape, then fridge', '12–16 h')], bake: hearth },
  { kind: 'Bread', name: 'Whole wheat sourdough', ...sour, n: 1, w: 900, hyd: 75, salt: 2, starter: 20, mix: mix({ [whole]: 100 }),
    steps: [fold(3), bulk('2 h 30'), s('Shape, then fridge', '8–12 h')], bake: hearth },
  { kind: 'Bread', name: 'Seeded sourdough', ...sour, n: 1, w: 950, hyd: 65, salt: 2, starter: 20, mix: mix({ [strong]: 80, [whole]: 20 }), soak: [{ n: 'Flaxseed', p: 5, t: 'cold' }, { n: 'Pumpkin seeds', p: 5, t: 'cold' }, { n: 'Sesame seeds', p: 5, t: 'cold' }, { n: 'Sunflower seeds', p: 5, t: 'cold' }],
    steps: [fold(4), bulk('3 h'), s('Shape, then fridge', '12–16 h')], bake: hearth },
  { kind: 'Bread', name: 'Olive sourdough', ...sour, n: 1, w: 950, hyd: 65, salt: 1.6, starter: 20, mix: mix({ [strong]: 100 }), inc: [{ n: 'Olives', p: 25 }],
    steps: [fold(4), bulk('3 h'), s('Shape, then fridge', '12–16 h')], bake: hearth },
  { kind: 'Bread', name: 'Walnut sourdough', ...sour, n: 1, w: 950, hyd: 68, salt: 2, starter: 20, mix: mix({ [strong]: 70, [whole]: 30 }), inc: [{ n: 'Walnuts', p: 20 }],
    steps: [fold(4), bulk('3 h'), s('Shape, then fridge', '12–16 h')], bake: hearth },
  { kind: 'Bread', name: 'Spelt sourdough', ...sour, n: 1, w: 900, hyd: 62, salt: 2, starter: 20, mix: mix({ 'White spelt flour': 70, 'Whole spelt flour': 30 }),
    steps: [fold(2), bulk('3 h'), s('Shape, then fridge', '8–12 h')], bake: hearth },
  { kind: 'Bread', name: 'Durum sourdough', ...sour, n: 1, w: 900, hyd: 65, salt: 2, starter: 25, mix: mix({ 'Durum flour': 100 }),
    steps: [fold(3), bulk('3 h'), s('Shape', '15 min'), proof('2 h')], bake: [heat(250, 45), bake(230, 15, true), bake(210, 30)] },
  { kind: 'Bread', name: 'Rye and wheat bread', rb: .4, rp: 1.8, ...sour, n: 1, w: 1000, hyd: 74, salt: 2, starter: 35, mix: mix({ 'Rye flour 1150': 60, 'Wheat flour 1050': 40 }),
    steps: [bulk('1 h', 'Rest'), s('Shape', '10 min'), proof('1 h 30', 'Final proof in a basket')], bake: [heat(250, 45), bake(250, 10, true), bake(200, 45)] },
  { kind: 'Bread', name: 'Whole rye bread', rb: .5, rp: 2.7, ...sour, n: 1, w: 1000, hyd: 85, salt: 2, starter: 40, mix: mix({ 'Whole rye flour': 100 }),
    steps: [bulk('1 h', 'Rest'), s('Spoon into a tin', '10 min'), proof('2 h', 'Final proof in the tin')], bake: [heat(240, 30), bake(240, 15, true), bake(190, 50)] },
  { kind: 'Bread', name: 'Sourdough baguette', ...sour, n: 4, w: 250, hyd: 65, salt: 2, starter: 20, mix: mix({ [strong]: 100 }),
    steps: [fold(3), bulk('3 h'), s('Preshape, bench rest and shape', '30 min'), proof('1–2 h')], bake: [heat(250, 45), bake(240, 12, true), bake(240, 12)] },
  { kind: 'Bread', name: 'Bürli', ...sour, n: 4, w: 171, hyd: 70, salt: 2.5, starter: 25, mix: mix({ Ruchmehl: 100 }),
    steps: [fold(3), bulk('3 h'), s('Overnight in the fridge', '12 h'), s('Cut and set in pairs', '15 min')], bake: [heat(250, 45), bake(250, 10, true), bake(230, 14)] },
  // Breads with yeast
  { kind: 'Bread', name: 'Baguette', rp: .7, ...yeast, n: 4, w: 250, hyd: 65, salt: 2, yeast: .35, pre: 'poolish', prep: 33, mix: mix({ [plain]: 100 }),
    steps: [fold(2, '45 min'), bulk('45 min'), s('Preshape, bench rest and shape', '35 min'), proof('1 h')], bake: [heat(250, 45), bake(240, 12, true), bake(240, 12)] },
  { kind: 'Bread', name: 'Ciabatta', rb: 1.3, rp: .65, ...yeast, n: 4, w: 250, hyd: 75, salt: 2, oil: 3, yeast: .4, pre: 'biga', prep: 45, mix: mix({ [strong]: 100 }),
    steps: [fold(3), bulk('1 h'), s('Cut into pieces, without shaping', '10 min'), proof('45 min')], bake: [heat(250, 45), bake(240, 10, true), bake(230, 13)] },
  { kind: 'Bread', name: 'No-knead bread', rb: 3.2, rp: .6, ...yeast, n: 1, w: 850, hyd: 70, salt: 2, yeast: .25, mix: mix({ [strong]: 100 }),
    steps: [bulk('12–18 h', 'Bulk fermentation at room temperature'), s('Shape', '15 min'), proof('1–2 h')], bake: [heat(240, 40, 'Preheat with a pot inside'), bake(240, 30, false, 'Bake with the lid on'), bake(230, 15, false, 'Bake with the lid off')] },
  { kind: 'Bread', name: 'Sandwich bread', ...yeast, n: 1, w: 800, hyd: 62, salt: 2, butter: 4, sugar: 3, yeast: 1, mix: mix({ [strong]: 100 }),
    steps: [bulk('1 h 30'), s('Shape, into a tin', '15 min'), proof('1 h')], bake: [heat(200, 20), bake(190, 35)] },
  { kind: 'Bread', name: 'Milk bread', ...yeast, n: 1, w: 900, liq: 'milk', hyd: 62, salt: 1.6, butter: 8, sugar: 10, yeast: 1.1, inc: [{ n: 'Eggs', p: 8 }], mix: mix({ [strong]: 100 }),
    steps: [bulk('1 h 30'), s('Shape, into a tin', '20 min'), proof('1 h')], bake: [heat(190, 20), bake(180, 32)] },
  { kind: 'Bread', name: 'Bread rolls', ...yeast, n: 10, w: 85, hyd: 62, salt: 2, butter: 2, sugar: 1, yeast: 1, mix: mix({ [w550]: 100 }),
    steps: [bulk('1 h'), s('Shape', '15 min'), proof('45 min')], bake: [heat(240, 30), bake(230, 17, true)] },
  { kind: 'Bread', name: 'Burger buns', ...yeast, n: 8, w: 90, liq: 'milk', hyd: 50, salt: 1.8, butter: 12, sugar: 7, yeast: 1.1, inc: [{ n: 'Eggs', p: 12 }], mix: mix({ [strong]: 100 }),
    steps: [bulk('1 h 30'), s('Shape', '15 min'), proof('1 h'), s('Brush with egg', '5 min')], bake: [heat(200, 20), bake(190, 16)] },
  { kind: 'Bread', name: 'Bagels', rb: .16, ...yeast, n: 8, w: 110, hyd: 57, salt: 2, honey: 2, yeast: .4, mix: mix({ [strong]: 100 }),
    steps: [bulk('30 min', 'Rest'), s('Shape', '20 min'), s('Overnight in the fridge', '12–18 h'), s('Boil, 1 min on each side', '15 min')], bake: [heat(240, 30), bake(230, 18)] },
  { kind: 'Bread', name: 'Pretzels', rb: .17, rp: .4, ...yeast, n: 10, w: 85, hyd: 52, salt: 2, butter: 5, yeast: .8, mix: mix({ [w550]: 100 }),
    steps: [bulk('20 min', 'Rest'), s('Shape', '20 min'), proof('30 min'), s('Chill until firm', '1 h'), s('Dip in a hot baking soda bath', '10 min')], bake: [heat(230, 30), bake(220, 15)] },
  { kind: 'Bread', name: 'Zopf', rb: 1.3, rp: .5, leaven: 'fresh', tmode: 'temp', n: 1, w: 900, liq: 'milk', hyd: 60, salt: 1.9, butter: 12, sugar: 1, yeast: 1, mix: mix({ Zopfmehl: 100 }),
    steps: [bulk('2 h'), s('Braid', '15 min'), proof('30 min'), s('Brush with egg', '5 min')], bake: [heat(200, 20), bake(190, 38)] },
  { kind: 'Bread', name: 'Challah', rb: 1.2, ...yeast, n: 1, w: 900, hyd: 42, salt: 1.8, oil: 8, honey: 8, yeast: 1, inc: [{ n: 'Eggs', p: 18 }], mix: mix({ [strong]: 100 }),
    steps: [bulk('2 h'), s('Braid', '20 min'), proof('1 h'), s('Brush with egg', '5 min')], bake: [heat(190, 20), bake(180, 35)] },
  { kind: 'Bread', name: 'Soda bread', leaven: 'soda', chem: 1.2, tmode: 'own', n: 1, w: 850, hyd: 75, salt: 1.5, mix: mix({ [plain]: 50, [whole]: 50 }),
    steps: [s('Mix briefly, with buttermilk as the liquid', '5 min'), s('Shape and cut a deep cross', '5 min')], bake: [heat(210, 25), bake(200, 40)] },

  // Pizza and flat breads
  { kind: 'Flat', name: 'Neapolitan pizza', rb: .2, rp: 1.9, leaven: 'fresh', tmode: 'temp', n: 4, w: 250, hyd: 60, salt: 2.9, yeast: .05, mix: mix({ 'Type 00 flour': 100 }),
    steps: [bulk('2 h'), s('Shape into balls', '15 min'), proof('10–14 h', 'Final proof, covered')], bake: [heat(450, 30, 'Heat a pizza oven'), bake(450, 1, false, 'Bake each pizza')] },
  { kind: 'Flat', name: 'Sourdough pizza', ...sour, n: 4, w: 200, hyd: 65, salt: 2, starter: 25, mix: mix({ 'Type 00 flour': 100 }),
    steps: [fold(3), bulk('5 h'), s('Divide and shape into balls', '15 min'), proof('2 h', 'Final proof, covered'), s('Stretch and top', '10 min')], bake: [heat(250, 45, 'Preheat with a stone or steel'), bake(250, 8, false, 'Bake each pizza')] },
  { kind: 'Flat', name: 'New York pizza', ...yeast, n: 3, w: 280, hyd: 63, salt: 2, oil: 2, sugar: 2, yeast: .3, mix: mix({ [strong]: 100 }),
    steps: [s('Shape into balls', '15 min'), s('Cold fermentation in the fridge', '24–72 h'), s('Warm up at room temperature', '2 h')], bake: [heat(280, 60, 'Preheat with a stone or steel'), bake(280, 8, false, 'Bake each pizza')] },
  { kind: 'Flat', name: 'Whole wheat pizza', ...yeast, n: 4, w: 250, hyd: 72, salt: 2, oil: 3, honey: 1, yeast: .4, mix: mix({ [whole]: 100 }),
    steps: [bulk('1 h 30'), s('Shape into balls', '15 min'), proof('1 h', 'Final proof, covered')], bake: [heat(270, 45, 'Preheat with a stone or steel'), bake(270, 8, false, 'Bake each pizza')] },
  { kind: 'Flat', name: 'Roman pan pizza', ...yeast, n: 1, w: 1000, hyd: 75, salt: 2.2, oil: 3, yeast: .3, mix: mix({ [strong]: 100 }),
    steps: [fold(3, '20 min'), s('Cold fermentation in the fridge', '24 h'), s('Stretch into an oiled pan', '10 min'), proof('2 h')], bake: [heat(250, 45), bake(250, 16)] },
  { kind: 'Flat', name: 'Focaccia', rb: 1.2, leaven: 'instant', tmode: 'temp', n: 1, w: 950, hyd: 70, salt: 2.2, oil: 5, yeast: .6, mix: mix({ [strong]: 100 }),
    steps: [fold(4), bulk('30 min', 'Rest'), proof('1–2 h', 'Final proof in an oiled tray')], bake: [heat(220, 30), bake(220, 22)] },
  { kind: 'Flat', name: 'Pita', ...yeast, n: 8, w: 90, hyd: 62, salt: 1.8, oil: 3, yeast: .8, mix: mix({ [plain]: 70, [whole]: 30 }),
    steps: [bulk('1 h 15'), s('Divide and roll out', '20 min'), s('Rest', '15 min')], bake: [heat(250, 30, 'Preheat with the tray inside'), bake(250, 5)] },
  { kind: 'Flat', name: 'Naan', ...yeast, n: 6, w: 110, hyd: 45, salt: 1.8, butter: 5, sugar: 2, yeast: .8, inc: [{ n: 'Yoghurt', p: 22 }], mix: mix({ [plain]: 100 }),
    steps: [bulk('1 h 30'), s('Divide and roll out', '15 min'), s('Cook in a very hot pan, 2 min on each side', '25 min')] },
  { kind: 'Flat', name: 'Flour tortillas', leaven: 'powder', chem: 1, tmode: 'own', n: 10, w: 50, hyd: 52, salt: 1.5, oil: 10, mix: mix({ [plain]: 100 }),
    steps: [s('Rest', '30 min'), s('Divide and roll out thinly', '15 min'), s('Cook in a hot dry pan, 1 min on each side', '20 min')] },

  // Sweet things
  { kind: 'Sweet', name: 'Pancakes', leaven: 'powder', chem: 5, n: 8, w: 70, hyd: 125, salt: 1, butter: 12, sugar: 10, mix: mix({ [plain]: 100 }),
    steps: [s('Rest the batter', '10 min')] },
  { kind: 'Sweet', name: 'Waffles', leaven: 'powder', chem: 4, tmode: 'own', n: 8, w: 110, liq: 'milk', hyd: 95, salt: 1, butter: 25, sugar: 10, inc: [{ n: 'Eggs', p: 35 }], mix: mix({ [plain]: 100 }),
    steps: [s('Rest the batter', '10 min')] },
  { kind: 'Sweet', name: 'Scones', leaven: 'powder', chem: 5, tmode: 'own', n: 8, w: 75, liq: 'milk', hyd: 48, salt: .8, butter: 25, sugar: 12, inc: [{ n: 'Eggs', p: 10 }], mix: mix({ [plain]: 100 }),
    steps: [s('Rub in the cold butter, then add the liquid', '10 min'), s('Pat out and cut', '10 min')], bake: [heat(220, 20), bake(210, 14)] },
  { kind: 'Sweet', name: 'Cinnamon rolls', ...yeast, n: 12, w: 75, liq: 'milk', hyd: 52, salt: 1.5, butter: 12, sugar: 10, yeast: 1.1, inc: [{ n: 'Eggs', p: 10 }], mix: mix({ [strong]: 100 }),
    steps: [bulk('1 h 30'), s('Roll out, fill with butter, sugar and cinnamon, cut', '25 min'), proof('45 min')], bake: [heat(190, 20), bake(180, 22)] },
  { kind: 'Sweet', name: 'Raisin buns', ...yeast, n: 12, w: 80, liq: 'milk', hyd: 55, salt: 1.4, butter: 8, sugar: 10, yeast: 1.1, inc: [{ n: 'Eggs', p: 8 }, { n: 'Raisins', p: 25 }], mix: mix({ [strong]: 100 }),
    steps: [bulk('1 h 30'), s('Shape', '15 min'), proof('1 h')], bake: [heat(200, 20), bake(190, 18)] },
  { kind: 'Sweet', name: 'Brioche', rp: 1.6, ...yeast, n: 1, w: 800, liq: 'milk', hyd: 10, salt: 2, butter: 50, sugar: 12, yeast: 1.2, inc: [{ n: 'Eggs', p: 50 }], mix: mix({ [strong]: 100 }),
    steps: [bulk('1 h 30'), s('Overnight in the fridge', '8–12 h'), s('Shape', '20 min'), proof('2 h'), s('Brush with egg', '5 min')], bake: [heat(190, 20), bake(180, 35)] },
  { kind: 'Sweet', name: 'Croissants', rp: 1.6, ...yeast, n: 10, w: 85, liq: 'milk', hyd: 50, salt: 2, butter: 50, sugar: 10, yeast: 1.2, mix: mix({ [strong]: 100 }),
    steps: [s('Mix with only a tenth of the butter', '15 min'), s('Overnight in the fridge', '10 h'), s('Laminate with the rest of the butter, 3 turns, chilling in between', '3 h'), s('Cut and shape', '30 min'), proof('2 h'), s('Brush with egg', '5 min')], bake: [heat(210, 25), bake(200, 18)] },
  { kind: 'Sweet', name: 'Doughnuts', ...yeast, n: 12, w: 55, liq: 'milk', hyd: 42, salt: 1.5, butter: 10, sugar: 10, yeast: 1.2, inc: [{ n: 'Eggs', p: 15 }], mix: mix({ [strong]: 100 }),
    steps: [bulk('1 h 30'), s('Shape', '20 min'), proof('45 min'), s('Fry at 175 °C, 2 min on each side', '25 min')] },
];
}
