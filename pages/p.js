import { useState, useEffect } from "react";

// ── Global CSS ───────────────────────────────────────────────────────────────
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Cabinet+Grotesk:wght@400;500;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --cream:   #f5f0e8;
    --cream2:  #ede6d6;
    --parch:   #e4d9c3;
    --brown:   #5c3d2e;
    --brown2:  #8b6248;
    --green:   #3a5a40;
    --green2:  #6a8f6a;
    --green3:  #c8dfc8;
    --rust:    #c0522a;
    --sand:    #b89b72;
    --ink:     #1e1410;
  }

  body { background: var(--cream); }

  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: var(--cream2); }
  ::-webkit-scrollbar-thumb { background: var(--parch); border-radius: 3px; }

  @keyframes fadeUp   { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn   { from { opacity:0; } to { opacity:1; } }
  @keyframes scaleIn  { from { opacity:0; transform:scale(0.96); } to { opacity:1; transform:scale(1); } }
  @keyframes floatBob { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-6px); } }

  .fade-up  { animation: fadeUp  0.45s ease both; }
  .scale-in { animation: scaleIn 0.35s ease both; }

  .recipe-card {
    background: #fff;
    border-radius: 20px;
    overflow: hidden;
    cursor: pointer;
    border: 1.5px solid var(--parch);
    transition: transform 0.28s ease, box-shadow 0.28s ease, border-color 0.28s ease;
    position: relative;
  }
  .recipe-card:hover {
    transform: translateY(-5px) rotate(0.3deg);
    box-shadow: 0 16px 48px rgba(92,61,46,0.14);
    border-color: var(--sand);
  }

  .tag {
    display: inline-flex; align-items: center;
    padding: 4px 12px; border-radius: 100px;
    font-family: 'Cabinet Grotesk', sans-serif;
    font-size: 11px; font-weight: 700;
    letter-spacing: 0.8px; text-transform: uppercase;
  }

  .pill-btn {
    font-family: 'Cabinet Grotesk', sans-serif;
    font-weight: 700; font-size: 12px;
    letter-spacing: 0.8px; text-transform: uppercase;
    border-radius: 100px; cursor: pointer;
    transition: all 0.2s ease;
    border: 1.5px solid;
    padding: 8px 20px;
  }
  .pill-btn:hover { transform: scale(0.97); }

  .meal-slot {
    border: 2px dashed var(--parch);
    border-radius: 14px;
    transition: all 0.2s;
    cursor: pointer;
    min-height: 72px;
    display: flex; align-items: center; justify-content: center;
  }
  .meal-slot:hover {
    border-color: var(--green2);
    background: var(--green3)33;
  }
  .meal-slot.filled {
    border-style: solid;
    border-color: var(--parch);
    background: #fff;
    cursor: default;
  }

  input[type=text], input[type=search], textarea {
    font-family: 'Cabinet Grotesk', sans-serif;
  }

  .nav-item {
    font-family: 'Cabinet Grotesk', sans-serif;
    font-size: 12px; font-weight: 700;
    letter-spacing: 1px; text-transform: uppercase;
    cursor: pointer; padding: 8px 0;
    border-bottom: 2px solid transparent;
    transition: all 0.2s; color: var(--brown2);
    background: none; border-top: none;
    border-left: none; border-right: none;
  }
  .nav-item:hover  { color: var(--brown); border-bottom-color: var(--sand); }
  .nav-item.active { color: var(--green); border-bottom-color: var(--green); }

  .macro-bar {
    height: 8px; border-radius: 100px;
    transition: width 0.6s ease;
  }

  select {
    font-family: 'Cabinet Grotesk', sans-serif;
    font-size: 12px; font-weight: 700;
    letter-spacing: 0.5px; text-transform: uppercase;
  }
`;

// ── Data ─────────────────────────────────────────────────────────────────────
const RECIPES = [
  {
    id:1, name:"Zucchini Noodles Pesto", emoji:"🍝", time:20, servings:2,
    cal:310, protein:12, carbs:18, fat:22,
    tags:["Vegetarian","Low-Carb","Quick"],
    difficulty:"Easy", cuisine:"Italian",
    desc:"Fresh zucchini spiralized into silky noodles tossed with vibrant basil pesto and toasted pine nuts.",
    ingredients:["3 medium zucchinis","½ cup basil pesto","2 tbsp pine nuts","Cherry tomatoes","Parmesan","Olive oil","Salt & pepper"],
    steps:["Spiralize zucchini into noodles.","Toast pine nuts in a dry pan until golden.","Toss zucchini with pesto over medium heat for 2 min.","Top with tomatoes, pine nuts, and parmesan."],
    color:"#c8f0c8",
  },
  {
    id:2, name:"Miso Glazed Salmon", emoji:"🐟", time:25, servings:2,
    cal:480, protein:38, carbs:14, fat:28,
    tags:["High-Protein","Gluten-Free"],
    difficulty:"Medium", cuisine:"Japanese",
    desc:"Silky salmon fillets lacquered in a sweet-savory miso glaze, broiled to caramelized perfection.",
    ingredients:["2 salmon fillets","3 tbsp white miso","2 tbsp mirin","1 tbsp sake","1 tbsp sugar","Sesame seeds","Green onions"],
    steps:["Mix miso, mirin, sake, and sugar into a glaze.","Marinate salmon for 20 minutes.","Broil on high for 8–10 minutes until caramelized.","Garnish with sesame seeds and green onion."],
    color:"#ffd9b8",
  },
  {
    id:3, name:"Golden Turmeric Dal", emoji:"🍲", time:35, servings:4,
    cal:290, protein:16, carbs:42, fat:7,
    tags:["Vegan","High-Fiber","Meal Prep"],
    difficulty:"Easy", cuisine:"Indian",
    desc:"Earthy red lentils simmered with turmeric, cumin, and tomato — a warming bowl of pure nourishment.",
    ingredients:["1 cup red lentils","1 tsp turmeric","1 tsp cumin","2 tomatoes","1 onion","Ginger","Garlic","Coconut milk","Coriander"],
    steps:["Sauté onion, ginger, garlic until soft.","Add spices, cook 1 min.","Add lentils, tomatoes, and 3 cups water.","Simmer 25 min. Finish with coconut milk."],
    color:"#fff0b8",
  },
  {
    id:4, name:"Avocado Smash Toast", emoji:"🥑", time:10, servings:1,
    cal:380, protein:11, carbs:34, fat:24,
    tags:["Vegetarian","Quick","Breakfast"],
    difficulty:"Easy", cuisine:"Modern",
    desc:"Thick sourdough piled with chunky avocado, chilli flakes, microgreens and a perfectly poached egg.",
    ingredients:["2 sourdough slices","1 ripe avocado","1 egg","Chilli flakes","Microgreens","Lemon juice","Flaky salt"],
    steps:["Toast sourdough until golden.","Mash avocado with lemon juice and salt.","Poach egg for 3 minutes.","Layer avocado then egg, top with chilli and greens."],
    color:"#d4f0c0",
  },
  {
    id:5, name:"Butter Chicken", emoji:"🍗", time:45, servings:4,
    cal:520, protein:36, carbs:22, fat:30,
    tags:["High-Protein","Comfort Food"],
    difficulty:"Medium", cuisine:"Indian",
    desc:"Tender chicken thighs bathed in a velvety tomato-butter sauce with warming spices and cream.",
    ingredients:["600g chicken thighs","1 cup tomato purée","2 tbsp butter","Heavy cream","Garam masala","Ginger","Garlic","Fenugreek","Kashmiri chilli"],
    steps:["Marinate chicken in yogurt and spices overnight.","Grill or pan-sear until charred.","Make sauce: butter, tomato, spices, cream.","Simmer chicken in sauce 15 min."],
    color:"#ffd9b8",
  },
  {
    id:6, name:"Greek Salad Bowl", emoji:"🥗", time:15, servings:2,
    cal:280, protein:10, carbs:16, fat:20,
    tags:["Vegetarian","Gluten-Free","Quick"],
    difficulty:"Easy", cuisine:"Mediterranean",
    desc:"Crisp cucumbers, juicy tomatoes, kalamata olives and salty feta drizzled with oregano olive oil.",
    ingredients:["2 cucumbers","3 tomatoes","200g feta","Kalamata olives","Red onion","Oregano","Olive oil","Red wine vinegar"],
    steps:["Chop all vegetables into chunky pieces.","Combine in a large bowl.","Crumble feta over top.","Drizzle with olive oil and vinegar, season."],
    color:"#c8e8ff",
  },
  {
    id:7, name:"Mushroom Risotto", emoji:"🍄", time:40, servings:3,
    cal:440, protein:14, carbs:58, fat:16,
    tags:["Vegetarian","Comfort Food"],
    difficulty:"Hard", cuisine:"Italian",
    desc:"Arborio rice coaxed into a creamy, indulgent risotto with porcini, parmesan, and white wine.",
    ingredients:["300g arborio rice","200g mixed mushrooms","Dried porcini","1 onion","White wine","Parmesan","Butter","Thyme","Stock"],
    steps:["Rehydrate porcini in hot water.","Sauté onion, add rice, toast 2 min.","Add wine, then ladle stock gradually.","Fold in mushrooms, butter, and parmesan."],
    color:"#e8d8c0",
  },
  {
    id:8, name:"Acai Power Bowl", emoji:"🫐", time:8, servings:1,
    cal:340, protein:8, carbs:52, fat:12,
    tags:["Vegan","Breakfast","Quick"],
    difficulty:"Easy", cuisine:"Brazilian",
    desc:"Frozen açaí blended thick with banana, topped with granola, fresh berries, and honey.",
    ingredients:["100g frozen açaí","1 banana","Almond milk","Granola","Blueberries","Strawberries","Honey","Chia seeds"],
    steps:["Blend açaí, banana, and a splash of almond milk thick.","Pour into a chilled bowl.","Arrange toppings in rows.","Drizzle honey, sprinkle chia seeds."],
    color:"#e8c8f0",
  },
  {
    id:9, name:"Shakshuka", emoji:"🍳", time:25, servings:2,
    cal:320, protein:18, carbs:24, fat:18,
    tags:["Vegetarian","Breakfast","High-Protein"],
    difficulty:"Easy", cuisine:"Middle Eastern",
    desc:"Eggs poached in a spiced tomato and pepper sauce — bold, beautiful, and made in one pan.",
    ingredients:["4 eggs","1 can crushed tomatoes","2 bell peppers","1 onion","Cumin","Paprika","Harissa","Feta","Parsley"],
    steps:["Sauté onion and peppers until soft.","Add tomatoes and spices, simmer 10 min.","Make wells, crack eggs in.","Cover and cook until whites set. Top with feta."],
    color:"#ffd0c0",
  },
  {
    id:10, name:"Soba Noodle Salad", emoji:"🥢", time:18, servings:2,
    cal:360, protein:14, carbs:52, fat:10,
    tags:["Vegan","Quick","Light"],
    difficulty:"Easy", cuisine:"Japanese",
    desc:"Chilled buckwheat soba tossed with sesame dressing, edamame, cucumber, and shredded carrot.",
    ingredients:["200g soba noodles","Edamame","1 cucumber","2 carrots","Sesame oil","Soy sauce","Rice vinegar","Sesame seeds","Nori"],
    steps:["Cook soba per packet, rinse under cold water.","Whisk sesame oil, soy, and vinegar.","Toss noodles with dressing and veg.","Top with sesame seeds and nori strips."],
    color:"#d8f0e8",
  },
  {
    id:11, name:"Banana Oat Pancakes", emoji:"🥞", time:15, servings:2,
    cal:290, protein:10, carbs:48, fat:7,
    tags:["Vegetarian","Breakfast","Gluten-Free"],
    difficulty:"Easy", cuisine:"Modern",
    desc:"Fluffy two-ingredient banana pancakes — naturally sweet, gluten-free, and ready in minutes.",
    ingredients:["2 ripe bananas","2 eggs","½ cup rolled oats","Cinnamon","Vanilla","Coconut oil","Maple syrup","Berries"],
    steps:["Mash bananas well. Whisk in eggs.","Blend in oats and cinnamon.","Cook small rounds in coconut oil 2 min per side.","Serve with maple syrup and fresh berries."],
    color:"#fff0c8",
  },
  {
    id:12, name:"Thai Green Curry", emoji:"🥦", time:30, servings:3,
    cal:450, protein:22, carbs:28, fat:26,
    tags:["High-Protein","Dairy-Free","Comfort Food"],
    difficulty:"Medium", cuisine:"Thai",
    desc:"Aromatic green curry paste simmered in coconut milk with chicken, Thai basil, and baby eggplant.",
    ingredients:["400ml coconut milk","3 tbsp green curry paste","300g chicken","Baby eggplant","Thai basil","Kaffir lime leaves","Fish sauce","Palm sugar","Jasmine rice"],
    steps:["Fry curry paste in oil 1 minute.","Add coconut milk, bring to simmer.","Add chicken, cook through.","Add eggplant, basil, fish sauce, and sugar."],
    color:"#c8f0d8",
  },

  // ── 18 New Recipes ──────────────────────────────────────────────────────────
  {
    id:13, name:"Birria Tacos", emoji:"🌮", time:180, servings:6,
    cal:540, protein:34, carbs:38, fat:28,
    tags:["High-Protein","Comfort Food","Meal Prep"],
    difficulty:"Hard", cuisine:"Mexican",
    desc:"Slow-braised beef birria in a rich ancho chilli consommé, stuffed into crispy dipped tortillas with melted cheese and onion.",
    ingredients:["1kg beef chuck","4 ancho chillies","2 guajillo chillies","1 cinnamon stick","6 cloves","1 tbsp cumin","4 tomatoes","1 white onion","10 corn tortillas","Oaxaca cheese","Cilantro","Lime"],
    steps:["Toast and rehydrate dried chillies in hot water 20 min.","Blend chillies with tomatoes and spices into a smooth sauce.","Braise beef in sauce at low heat for 3 hours until falling apart.","Shred beef. Dip tortillas in consommé, fill with beef and cheese, griddle until crispy.","Serve with consommé for dipping, topped with onion and cilantro."],
    color:"#ffd0a8",
  },
  {
    id:14, name:"Lemon Ricotta Pasta", emoji:"🍋", time:22, servings:2,
    cal:490, protein:20, carbs:64, fat:18,
    tags:["Vegetarian","Quick"],
    difficulty:"Easy", cuisine:"Italian",
    desc:"Silky ricotta melted into hot pasta water with bright lemon zest — creamy without a drop of cream.",
    ingredients:["250g spaghetti","200g ricotta","2 lemons (zest + juice)","Parmesan","Olive oil","Garlic","Black pepper","Basil","Chilli flakes"],
    steps:["Cook pasta in salted water, reserve 1 cup pasta water.","Whisk ricotta with lemon zest, juice, and a splash of pasta water.","Toss drained pasta into ricotta sauce, adding water to loosen.","Finish with parmesan, olive oil, and fresh basil."],
    color:"#fff8c0",
  },
  {
    id:15, name:"Beef Bulgogi Bowl", emoji:"🥩", time:30, servings:3,
    cal:520, protein:42, carbs:36, fat:22,
    tags:["High-Protein","Dairy-Free"],
    difficulty:"Medium", cuisine:"Korean",
    desc:"Thinly sliced ribeye marinated in pear-soy-sesame sauce, flash-grilled and served over steamed rice with kimchi.",
    ingredients:["500g ribeye thinly sliced","½ Asian pear (grated)","4 tbsp soy sauce","2 tbsp sesame oil","1 tbsp sugar","4 garlic cloves","Ginger","Steamed rice","Kimchi","Sesame seeds","Green onion"],
    steps:["Grate pear and mix with soy, sesame oil, sugar, garlic, ginger.","Marinate beef at least 1 hour, ideally overnight.","Grill on very high heat in batches — don't crowd the pan.","Serve over rice with kimchi, sesame seeds, and green onion."],
    color:"#ffd8b8",
  },
  {
    id:16, name:"Spinach Feta Quiche", emoji:"🥧", time:55, servings:6,
    cal:380, protein:16, carbs:22, fat:26,
    tags:["Vegetarian","Meal Prep","Breakfast"],
    difficulty:"Medium", cuisine:"French",
    desc:"Buttery shortcrust filled with a custardy egg filling, wilted spinach, and crumbled feta — perfect warm or cold.",
    ingredients:["1 shortcrust pastry shell","4 eggs","200ml heavy cream","150g baby spinach","150g feta","1 onion","Nutmeg","Olive oil","Salt & pepper"],
    steps:["Blind-bake pastry shell at 180°C for 15 min.","Sauté onion until soft, wilt spinach in.","Whisk eggs with cream, nutmeg, salt, and pepper.","Pour custard into shell, scatter spinach and feta, bake 30 min."],
    color:"#d8f0d0",
  },
  {
    id:17, name:"Mango Coconut Chia Pudding", emoji:"🥭", time:5, servings:2,
    cal:280, protein:7, carbs:38, fat:12,
    tags:["Vegan","Gluten-Free","Breakfast","Quick"],
    difficulty:"Easy", cuisine:"Modern",
    desc:"Creamy coconut milk chia pudding layered with fresh mango purée — prep it the night before for an effortless morning.",
    ingredients:["4 tbsp chia seeds","400ml coconut milk","2 tbsp maple syrup","1 large mango","Lime zest","Coconut flakes","Mint"],
    steps:["Mix chia seeds with coconut milk and maple syrup.","Refrigerate overnight (or minimum 4 hours).","Blend mango into a smooth purée with lime zest.","Layer pudding and mango purée in glasses, top with coconut flakes."],
    color:"#ffecd0",
  },
  {
    id:18, name:"Roasted Garlic Hummus", emoji:"🫘", time:40, servings:8,
    cal:180, protein:8, carbs:20, fat:8,
    tags:["Vegan","Gluten-Free","Meal Prep","High-Fiber"],
    difficulty:"Easy", cuisine:"Middle Eastern",
    desc:"Whole garlic roasted to sweet, caramelised depth, blended with chickpeas and tahini into the silkiest hummus.",
    ingredients:["2 cans chickpeas","1 whole garlic head","3 tbsp tahini","2 lemons","Olive oil","Cumin","Ice-cold water","Paprika","Parsley"],
    steps:["Roast whole garlic head at 200°C for 35 min, squeeze out cloves.","Blend chickpeas with tahini, lemon, roasted garlic, and ice water.","Blend for 3 minutes until ultra-smooth — add water as needed.","Plate with a swirl, drizzle of olive oil, paprika, and parsley."],
    color:"#fff0c0",
  },
  {
    id:19, name:"Teriyaki Tofu Stir-Fry", emoji:"🥡", time:25, servings:2,
    cal:340, protein:18, carbs:34, fat:14,
    tags:["Vegan","High-Protein","Quick","Dairy-Free"],
    difficulty:"Easy", cuisine:"Japanese",
    desc:"Crispy pan-seared tofu glazed in homemade teriyaki with broccoli, snap peas, and toasted sesame.",
    ingredients:["400g firm tofu","2 tbsp soy sauce","1 tbsp mirin","1 tbsp honey","1 tsp cornstarch","Broccoli florets","Snap peas","Sesame oil","Sesame seeds","Steamed rice"],
    steps:["Press and cube tofu, pan-fry in oil until golden all sides.","Mix soy, mirin, honey, and cornstarch into teriyaki sauce.","Stir-fry broccoli and snap peas until tender-crisp.","Add tofu and sauce, toss until glazed and glossy."],
    color:"#d8f8e8",
  },
  {
    id:20, name:"French Onion Soup", emoji:"🧅", time:75, servings:4,
    cal:380, protein:14, carbs:34, fat:20,
    tags:["Vegetarian","Comfort Food"],
    difficulty:"Medium", cuisine:"French",
    desc:"Two pounds of onions caramelised into sweet, jammy perfection, ladled into bowls under a blanket of gruyère.",
    ingredients:["1kg yellow onions","3 tbsp butter","200ml white wine","1L beef stock","Thyme","Bay leaves","Baguette slices","200g gruyère","Worcestershire sauce","Salt"],
    steps:["Slice onions thinly, cook in butter on low heat 45 min, stirring often, until deep golden.","Add wine and reduce. Add stock, thyme, bay leaves, and Worcestershire.","Simmer 20 minutes. Taste and season.","Ladle into oven-safe bowls, top with baguette and grated gruyère, broil until bubbling."],
    color:"#f0d8a0",
  },
  {
    id:21, name:"Crispy Falafel Wrap", emoji:"🧆", time:35, servings:4,
    cal:420, protein:16, carbs:54, fat:18,
    tags:["Vegan","High-Fiber","Meal Prep"],
    difficulty:"Medium", cuisine:"Middle Eastern",
    desc:"Herb-packed falafel fried to a shattering crust, wrapped in warm flatbread with tahini, pickles, and salad.",
    ingredients:["400g dried chickpeas (soaked)","1 onion","Garlic","Parsley","Cilantro","Cumin","Coriander","Baking powder","Flatbreads","Tahini sauce","Pickled turnips","Cucumber","Tomato"],
    steps:["Blend soaked chickpeas (not canned) with herbs, spices, and onion — don't over-blend.","Refrigerate mixture 1 hour. Shape into patties.","Fry in 180°C oil for 3–4 minutes until deep brown and crispy.","Wrap in flatbread with tahini, pickles, cucumber, and tomato."],
    color:"#f0e8c0",
  },
  {
    id:22, name:"Prawn Pad Thai", emoji:"🍜", time:20, servings:2,
    cal:470, protein:30, carbs:52, fat:16,
    tags:["High-Protein","Dairy-Free","Quick"],
    difficulty:"Medium", cuisine:"Thai",
    desc:"Chewy rice noodles wok-tossed with tiger prawns, egg, bean sprouts, and a tamarind-fish sauce glaze.",
    ingredients:["200g flat rice noodles","300g tiger prawns","2 eggs","Bean sprouts","3 tbsp tamarind paste","2 tbsp fish sauce","1 tbsp palm sugar","Peanuts","Lime","Green onion","Dried chilli"],
    steps:["Soak noodles in cold water 30 min, drain.","Stir-fry prawns in very hot wok, remove when pink.","Scramble eggs in wok, add noodles and sauce.","Add prawns back, top with bean sprouts, peanuts, and lime."],
    color:"#ffeab8",
  },
  {
    id:23, name:"Caprese Stack", emoji:"🍅", time:10, servings:2,
    cal:260, protein:14, carbs:8, fat:20,
    tags:["Vegetarian","Gluten-Free","Quick","Light"],
    difficulty:"Easy", cuisine:"Italian",
    desc:"Thick-sliced heirloom tomatoes layered with fresh buffalo mozzarella, basil oil, and aged balsamic glaze.",
    ingredients:["3 heirloom tomatoes","250g buffalo mozzarella","Fresh basil","4 tbsp olive oil","2 tbsp aged balsamic","Flaky sea salt","Black pepper"],
    steps:["Slice tomatoes and mozzarella to equal thickness.","Alternate slices in a stack or row.","Blend basil with olive oil for basil oil.","Drizzle basil oil and balsamic, finish with flaky salt."],
    color:"#ffd8c8",
  },
  {
    id:24, name:"Chickpea Tikka Masala", emoji:"🫙", time:35, servings:4,
    cal:360, protein:14, carbs:48, fat:14,
    tags:["Vegan","High-Fiber","Meal Prep","Comfort Food"],
    difficulty:"Easy", cuisine:"Indian",
    desc:"Two cans of chickpeas simmered in a smoky, deeply spiced tomato masala — better than the original.",
    ingredients:["2 cans chickpeas","1 can crushed tomatoes","1 onion","Garlic","Ginger","Tikka masala spice blend","Coconut cream","Spinach","Rice or naan","Coriander"],
    steps:["Sauté onion, garlic, and ginger until golden.","Add tikka masala spice blend, cook 2 min until fragrant.","Add tomatoes, simmer 15 min. Stir in coconut cream.","Add chickpeas, simmer 10 min. Stir in spinach to wilt."],
    color:"#ffd8a8",
  },
  {
    id:25, name:"Overnight Bircher Muesli", emoji:"🌾", time:5, servings:2,
    cal:350, protein:12, carbs:54, fat:10,
    tags:["Vegetarian","Breakfast","Meal Prep","High-Fiber"],
    difficulty:"Easy", cuisine:"Swiss",
    desc:"Rolled oats soaked overnight in apple juice with yogurt, grated apple, and toasted almonds — refreshingly creamy.",
    ingredients:["1 cup rolled oats","¾ cup apple juice","½ cup Greek yogurt","1 grated apple","2 tbsp honey","Sliced almonds","Mixed berries","Cinnamon"],
    steps:["Mix oats with apple juice, yogurt, grated apple, honey, and cinnamon.","Cover and refrigerate overnight.","In the morning, stir and loosen with a splash of milk if needed.","Top with berries, almonds, and a drizzle of honey."],
    color:"#f0e8d8",
  },
  {
    id:26, name:"Lamb Kofta Kebabs", emoji:"🍢", time:30, servings:4,
    cal:490, protein:38, carbs:12, fat:32,
    tags:["High-Protein","Gluten-Free","Dairy-Free"],
    difficulty:"Medium", cuisine:"Middle Eastern",
    desc:"Minced lamb hand-pressed onto skewers with pine nuts, warm spices, and herbs, charred over high heat.",
    ingredients:["600g minced lamb","1 onion (grated)","Pine nuts","2 tsp cumin","1 tsp allspice","1 tsp cinnamon","Parsley","Mint","Garlic","Tzatziki","Flatbread","Lemon"],
    steps:["Combine lamb with grated onion, spices, herbs, and pine nuts — mix well.","Shape firmly onto metal skewers in sausage shapes.","Grill on high heat 8–10 min, turning occasionally.","Serve with tzatziki, flatbread, and a squeeze of lemon."],
    color:"#f8d8c0",
  },
  {
    id:27, name:"Chocolate Lava Cake", emoji:"🍫", time:25, servings:4,
    cal:420, protein:8, carbs:44, fat:26,
    tags:["Vegetarian","Comfort Food"],
    difficulty:"Medium", cuisine:"French",
    desc:"Warm chocolate fondant with a gloriously molten centre — 5 ingredients, 12 minutes in the oven.",
    ingredients:["150g dark chocolate 70%","100g butter","3 eggs","3 egg yolks","80g caster sugar","2 tbsp flour","Cocoa powder","Vanilla","Vanilla ice cream"],
    steps:["Melt chocolate and butter together over a bain-marie.","Whisk eggs, yolks, and sugar until pale and thick.","Fold chocolate into egg mixture, sift in flour.","Pour into buttered ramekins, bake at 200°C for 12 min."],
    color:"#e8c8b8",
  },
  {
    id:28, name:"Vietnamese Pho", emoji:"🍵", time:90, servings:4,
    cal:380, protein:28, carbs:40, fat:10,
    tags:["Dairy-Free","High-Protein","Gluten-Free"],
    difficulty:"Hard", cuisine:"Vietnamese",
    desc:"An intensely fragrant beef bone broth with star anise and charred ginger, poured over silky rice noodles and rare beef.",
    ingredients:["1.5kg beef bones","300g beef brisket","Rice noodles","Star anise","Cinnamon","Cloves","Charred ginger","Onion","Fish sauce","Lime","Bean sprouts","Thai basil","Hoisin","Sriracha"],
    steps:["Char ginger and onion directly over flame until blackened.","Simmer bones 2 hours with charred aromatics and spices.","Strain broth, season with fish sauce and sugar.","Cook noodles, top with thin-sliced raw beef, pour boiling broth over."],
    color:"#f8e8d0",
  },
  {
    id:29, name:"Beet & Walnut Salad", emoji:"🫚", time:15, servings:2,
    cal:320, protein:10, carbs:28, fat:20,
    tags:["Vegetarian","Gluten-Free","Light","Quick"],
    difficulty:"Easy", cuisine:"Modern",
    desc:"Roasted beets and candied walnuts on a bed of rocket with whipped goat's cheese and honey-dijon dressing.",
    ingredients:["3 cooked beets","80g rocket","60g goat's cheese","Candied walnuts","2 tbsp honey","1 tbsp Dijon mustard","3 tbsp olive oil","Red wine vinegar","Thyme"],
    steps:["Slice beets into wedges.","Whisk honey, Dijon, vinegar, and olive oil into dressing.","Arrange rocket, beets, and walnuts on plates.","Dollop goat's cheese, drizzle dressing, finish with thyme."],
    color:"#f0c8e0",
  },
  {
    id:30, name:"Masala Omelette", emoji:"🍽", time:12, servings:1,
    cal:260, protein:20, carbs:8, fat:18,
    tags:["Vegetarian","Breakfast","Quick","High-Protein","Gluten-Free"],
    difficulty:"Easy", cuisine:"Indian",
    desc:"A Mumbai street-food classic — fluffy eggs packed with onion, green chilli, tomato, coriander, and turmeric.",
    ingredients:["3 eggs","½ onion (finely chopped)","1 green chilli","1 tomato (diced)","Coriander leaves","½ tsp turmeric","½ tsp cumin","Butter","Salt","Chaat masala"],
    steps:["Whisk eggs with turmeric, cumin, and salt.","Sauté onion, chilli, and tomato in butter 2 min.","Pour eggs over, scatter coriander, fold omelette.","Slide onto plate, dust with chaat masala, serve immediately."],
    color:"#fff0c8",
  },
];

const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const MEALS = ["Breakfast","Lunch","Dinner"];

const TAG_COLORS = {
  Vegetarian:   { bg:"#d4f0c0", color:"#2d5a1b" },
  Vegan:        { bg:"#c8f0d8", color:"#1b5a3a" },
  "High-Protein":{ bg:"#ffd9b8", color:"#7a3010" },
  "Gluten-Free":{ bg:"#c8e8ff", color:"#1a4a7a" },
  "Low-Carb":   { bg:"#f0c8f0", color:"#5a1a7a" },
  Quick:        { bg:"#fff0b8", color:"#7a5a00" },
  Breakfast:    { bg:"#ffe8c8", color:"#7a4010" },
  "Meal Prep":  { bg:"#e8d8f8", color:"#4a1a7a" },
  "Comfort Food":{ bg:"#ffd8d8", color:"#7a1a1a" },
  "High-Fiber": { bg:"#d8f8e8", color:"#1a5a3a" },
  Light:        { bg:"#d8f0f8", color:"#1a4a5a" },
  "Dairy-Free": { bg:"#f8e8d0", color:"#7a4a10" },
  Swiss:        { bg:"#e8f0f8", color:"#1a3a5a" },
  Korean:       { bg:"#ffd8e8", color:"#7a1a3a" },
  Mexican:      { bg:"#fff0d0", color:"#7a4a00" },
  Vietnamese:   { bg:"#d8f8f0", color:"#0a5a3a" },
  Brazilian:    { bg:"#e8f8d0", color:"#2a5a0a" },
};

function MacroBar({ protein, carbs, fat, cal }) {
  const total = protein + carbs + fat;
  return (
    <div>
      <div style={{ display:"flex", gap:6, marginBottom:6 }}>
        {[["Protein",protein,"#3a5a40"],["Carbs",carbs,"#c0522a"],["Fat",fat,"#8b6248"]].map(([l,v,c])=>(
          <div key={l} style={{ flex:1, fontSize:10, fontFamily:"'Cabinet Grotesk',sans-serif", fontWeight:700, color:"#888", textTransform:"uppercase", letterSpacing:"0.5px" }}>
            <div style={{ color:c, fontWeight:800, fontSize:13 }}>{v}g</div>
            {l}
          </div>
        ))}
      </div>
      <div style={{ display:"flex", gap:3, height:6, borderRadius:100, overflow:"hidden" }}>
        {[["#3a5a40",protein],["#c0522a",carbs],["#b89b72",fat]].map(([c,v],i)=>(
          <div key={i} style={{ background:c, borderRadius:100, flex:v/total, transition:"flex 0.6s ease" }} />
        ))}
      </div>
      <div style={{ marginTop:6, fontSize:11, fontFamily:"'Cabinet Grotesk',sans-serif", color:"#aaa", fontWeight:600 }}>{cal} kcal</div>
    </div>
  );
}

// ── Recipe Card ───────────────────────────────────────────────────────────────
function RecipeCard({ recipe, onClick, delay=0, compact=false }) {
  const [saved, setSaved] = useState(false);
  return (
    <div className="recipe-card fade-up" style={{ animationDelay:`${delay}ms` }} onClick={onClick}>
      {/* Image block */}
      <div style={{
        height: compact ? 120 : 160,
        background: `radial-gradient(ellipse at 40% 50%, ${recipe.color} 0%, #f0e8d8 100%)`,
        display:"flex", alignItems:"center", justifyContent:"center",
        position:"relative", fontSize: compact ? 48 : 64,
      }}>
        <span style={{ filter:"drop-shadow(0 6px 16px rgba(0,0,0,0.15))", animation:"floatBob 3s ease-in-out infinite" }}>
          {recipe.emoji}
        </span>
        {/* Save btn */}
        <button
          onClick={e=>{ e.stopPropagation(); setSaved(s=>!s); }}
          style={{
            position:"absolute", top:10, right:10,
            width:30, height:30, borderRadius:"50%",
            background: saved ? "var(--green)" : "rgba(255,255,255,0.8)",
            border:"none", cursor:"pointer",
            display:"flex", alignItems:"center", justifyContent:"center",
            fontSize:14, color: saved ? "#fff" : "var(--brown2)",
            transition:"all 0.2s",
          }}
        >{saved?"♥":"♡"}</button>
        {/* Time badge */}
        <div style={{
          position:"absolute", bottom:10, left:10,
          background:"rgba(255,255,255,0.88)",
          borderRadius:100, padding:"3px 10px",
          fontFamily:"'Cabinet Grotesk',sans-serif",
          fontSize:11, fontWeight:700, color:"var(--brown)",
          display:"flex", alignItems:"center", gap:4,
        }}>⏱ {recipe.time}m</div>
      </div>

      {/* Content */}
      <div style={{ padding: compact ? "12px" : "16px" }}>
        {/* Tags */}
        {!compact && (
          <div style={{ display:"flex", gap:4, flexWrap:"wrap", marginBottom:10 }}>
            {recipe.tags.slice(0,2).map(t => {
              const tc = TAG_COLORS[t] || { bg:"var(--parch)", color:"var(--brown)" };
              return <span key={t} className="tag" style={{ background:tc.bg, color:tc.color }}>{t}</span>;
            })}
          </div>
        )}
        <h3 style={{
          fontFamily:"'Cormorant Garamond',serif",
          fontSize: compact ? 17 : 20, fontWeight:600,
          color:"var(--ink)", marginBottom: compact ? 4 : 8, lineHeight:1.2,
        }}>{recipe.name}</h3>
        {!compact && (
          <p style={{
            fontFamily:"'Cabinet Grotesk',sans-serif",
            fontSize:12, color:"#999", lineHeight:1.6, marginBottom:14,
          }}>{recipe.desc.slice(0,80)}…</p>
        )}
        {!compact && <MacroBar {...recipe} />}
        {compact && (
          <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:11, color:"#aaa" }}>
            {recipe.cal} kcal · {recipe.servings} servings
          </p>
        )}
        {/* Cuisine + difficulty */}
        <div style={{ display:"flex", justifyContent:"space-between", marginTop: compact ? 6 : 14, alignItems:"center" }}>
          <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:11, color:"var(--sand)", fontWeight:700, letterSpacing:"0.5px", textTransform:"uppercase" }}>
            {recipe.cuisine}
          </span>
          <span style={{
            fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:10, fontWeight:700,
            letterSpacing:"0.5px", textTransform:"uppercase",
            color: recipe.difficulty==="Easy" ? "var(--green)" : recipe.difficulty==="Medium" ? "var(--rust)" : "var(--brown)",
          }}>{recipe.difficulty}</span>
        </div>
      </div>
    </div>
  );
}

// ── Recipe Detail Modal ───────────────────────────────────────────────────────
function RecipeModal({ recipe, onClose, onAddToMeal }) {
  const [tab, setTab] = useState("ingredients");
  if (!recipe) return null;
  return (
    <div
      style={{
        position:"fixed", inset:0, zIndex:1000,
        background:"rgba(30,20,16,0.6)",
        backdropFilter:"blur(8px)",
        display:"flex", alignItems:"center", justifyContent:"center",
        padding:20, animation:"fadeIn 0.2s ease",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background:"var(--cream)",
          borderRadius:28, maxWidth:600, width:"100%",
          maxHeight:"88vh", overflow:"auto",
          animation:"scaleIn 0.3s ease",
          border:"1.5px solid var(--parch)",
        }}
        onClick={e=>e.stopPropagation()}
      >
        {/* Hero */}
        <div style={{
          height:200,
          background:`radial-gradient(ellipse at 40% 60%, ${recipe.color} 0%, #f0e8d8 100%)`,
          display:"flex", alignItems:"center", justifyContent:"center",
          position:"relative", fontSize:80, borderRadius:"26px 26px 0 0",
        }}>
          <span style={{ filter:"drop-shadow(0 10px 30px rgba(0,0,0,0.18))" }}>{recipe.emoji}</span>
          <button onClick={onClose} style={{
            position:"absolute", top:16, right:16,
            width:36, height:36, borderRadius:"50%",
            background:"rgba(255,255,255,0.8)", border:"none",
            cursor:"pointer", fontSize:18, color:"var(--brown)",
            display:"flex", alignItems:"center", justifyContent:"center",
          }}>✕</button>
          <div style={{
            position:"absolute", bottom:16, left:20,
            display:"flex", gap:8,
          }}>
            {recipe.tags.map(t => {
              const tc = TAG_COLORS[t] || { bg:"var(--parch)", color:"var(--brown)" };
              return <span key={t} className="tag" style={{ background:tc.bg, color:tc.color, fontSize:10 }}>{t}</span>;
            })}
          </div>
        </div>

        {/* Content */}
        <div style={{ padding:"28px 28px 32px" }}>
          <h2 style={{
            fontFamily:"'Cormorant Garamond',serif",
            fontSize:34, fontWeight:700, color:"var(--ink)",
            marginBottom:6, lineHeight:1.1,
          }}>{recipe.name}</h2>
          <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:13, color:"#999", lineHeight:1.7, marginBottom:20 }}>
            {recipe.desc}
          </p>

          {/* Stats row */}
          <div style={{ display:"flex", gap:16, marginBottom:24, padding:"16px", background:"#fff", borderRadius:14, border:"1px solid var(--parch)" }}>
            {[["⏱",`${recipe.time} min`],["🍽",`${recipe.servings} servings`],["📊",recipe.difficulty],["🌍",recipe.cuisine]].map(([icon,val])=>(
              <div key={val} style={{ flex:1, textAlign:"center" }}>
                <div style={{ fontSize:18, marginBottom:3 }}>{icon}</div>
                <div style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:11, fontWeight:700, color:"var(--brown2)", textTransform:"uppercase", letterSpacing:"0.5px" }}>{val}</div>
              </div>
            ))}
          </div>

          {/* Macros */}
          <div style={{ marginBottom:24 }}><MacroBar {...recipe} /></div>

          {/* Tabs */}
          <div style={{ display:"flex", gap:0, borderBottom:"2px solid var(--parch)", marginBottom:20 }}>
            {["ingredients","steps"].map(t=>(
              <button key={t} onClick={()=>setTab(t)} style={{
                fontFamily:"'Cabinet Grotesk',sans-serif",
                fontSize:12, fontWeight:700,
                letterSpacing:"1px", textTransform:"uppercase",
                padding:"10px 20px", cursor:"pointer",
                background:"none", border:"none",
                borderBottom: tab===t ? "2px solid var(--green)" : "2px solid transparent",
                marginBottom:-2, color: tab===t ? "var(--green)" : "var(--brown2)",
                transition:"all 0.2s",
              }}>{t}</button>
            ))}
          </div>

          {tab==="ingredients" && (
            <ul style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:8 }}>
              {recipe.ingredients.map((ing,i)=>(
                <li key={i} style={{ display:"flex", alignItems:"center", gap:12,
                  fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:14, color:"var(--ink)",
                  padding:"8px 0", borderBottom:"1px solid var(--cream2)",
                }}>
                  <span style={{ width:24, height:24, borderRadius:"50%",
                    background:"var(--green3)", display:"flex", alignItems:"center",
                    justifyContent:"center", fontSize:11, color:"var(--green)", fontWeight:700,
                    flexShrink:0
                  }}>{i+1}</span>
                  {ing}
                </li>
              ))}
            </ul>
          )}

          {tab==="steps" && (
            <ol style={{ listStyle:"none", display:"flex", flexDirection:"column", gap:14 }}>
              {recipe.steps.map((step,i)=>(
                <li key={i} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <span style={{
                    width:28, height:28, borderRadius:"50%",
                    background:"var(--green)", color:"#fff",
                    display:"flex", alignItems:"center", justifyContent:"center",
                    fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:12, fontWeight:800,
                    flexShrink:0,
                  }}>{i+1}</span>
                  <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:14, color:"var(--ink)", lineHeight:1.7, paddingTop:3 }}>{step}</p>
                </li>
              ))}
            </ol>
          )}

          {/* CTA */}
          <button onClick={()=>{ onAddToMeal(recipe); onClose(); }} style={{
            marginTop:28, width:"100%",
            background:"var(--green)", color:"#fff",
            border:"none", borderRadius:14, padding:"15px",
            fontFamily:"'Cabinet Grotesk',sans-serif",
            fontWeight:800, fontSize:13, letterSpacing:"1px",
            textTransform:"uppercase", cursor:"pointer",
            transition:"opacity 0.2s",
          }}>+ Add to Meal Plan</button>
        </div>
      </div>
    </div>
  );
}

// ── Meal Planner ──────────────────────────────────────────────────────────────
function MealPlanner({ recipes, onAddRecipe }) {
  const [plan, setPlan] = useState({});
  const [picking, setPicking] = useState(null); // {day, meal}
  const [pickQuery, setPickQuery] = useState("");

  const filtered = recipes.filter(r => r.name.toLowerCase().includes(pickQuery.toLowerCase()));

  function assignRecipe(recipe) {
    if (!picking) return;
    setPlan(p => ({ ...p, [`${picking.day}-${picking.meal}`]: recipe }));
    setPicking(null);
    setPickQuery("");
  }

  function removeSlot(day, meal) {
    const key = `${day}-${meal}`;
    setPlan(p => { const n={...p}; delete n[key]; return n; });
  }

  // Weekly nutrition totals
  const totals = Object.values(plan).reduce((acc, r) => ({
    cal: acc.cal + r.cal, protein: acc.protein + r.protein,
    carbs: acc.carbs + r.carbs, fat: acc.fat + r.fat,
  }), { cal:0, protein:0, carbs:0, fat:0 });

  return (
    <div>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:28 }}>
        <div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:38, fontWeight:700, color:"var(--ink)", lineHeight:1 }}>
            Weekly Planner
          </h2>
          <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:13, color:"#999", marginTop:6 }}>
            {Object.keys(plan).length} of 21 meals planned
          </p>
        </div>
        <button onClick={()=>setPlan({})} className="pill-btn" style={{
          borderColor:"var(--parch)", color:"var(--brown2)", background:"transparent",
        }}>Clear All</button>
      </div>

      {/* Weekly nutrition summary */}
      {Object.keys(plan).length > 0 && (
        <div style={{
          background:"#fff", borderRadius:18, padding:"20px 24px",
          border:"1.5px solid var(--parch)", marginBottom:28,
          display:"flex", gap:24, alignItems:"center",
        }}>
          <div style={{ flex:1 }}>
            <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:10, fontWeight:700, color:"#bbb", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:10 }}>
              Weekly Nutrition Total
            </p>
            <MacroBar {...totals} />
          </div>
          <div style={{ textAlign:"right" }}>
            <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28, fontWeight:700, color:"var(--green)" }}>
              {totals.cal.toLocaleString()}
            </p>
            <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:10, color:"#bbb", textTransform:"uppercase", letterSpacing:"1px" }}>kcal / week</p>
          </div>
        </div>
      )}

      {/* Grid */}
      <div style={{ overflowX:"auto", paddingBottom:8 }}>
        <div style={{ minWidth:700 }}>
          {/* Day headers */}
          <div style={{ display:"grid", gridTemplateColumns:"80px repeat(7, 1fr)", gap:6, marginBottom:6 }}>
            <div />
            {DAYS.map(d => (
              <div key={d} style={{
                textAlign:"center", fontFamily:"'Cabinet Grotesk',sans-serif",
                fontSize:11, fontWeight:800, color:"var(--brown2)",
                letterSpacing:"1px", textTransform:"uppercase", padding:"6px 0",
              }}>{d}</div>
            ))}
          </div>

          {/* Meal rows */}
          {MEALS.map(meal => (
            <div key={meal} style={{ display:"grid", gridTemplateColumns:"80px repeat(7, 1fr)", gap:6, marginBottom:6 }}>
              <div style={{
                display:"flex", alignItems:"center",
                fontFamily:"'Cabinet Grotesk',sans-serif",
                fontSize:10, fontWeight:800, color:"var(--sand)",
                letterSpacing:"1px", textTransform:"uppercase",
              }}>{meal}</div>
              {DAYS.map(day => {
                const key = `${day}-${meal}`;
                const r = plan[key];
                return (
                  <div key={day} className={`meal-slot${r?" filled":""}`} style={{ position:"relative" }}>
                    {r ? (
                      <div style={{ padding:"8px", width:"100%", textAlign:"center" }}>
                        <div style={{ fontSize:22, marginBottom:2 }}>{r.emoji}</div>
                        <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:9, fontWeight:700, color:"var(--brown)", lineHeight:1.2 }}>
                          {r.name.length > 12 ? r.name.slice(0,12)+"…" : r.name}
                        </p>
                        <button onClick={()=>removeSlot(day,meal)} style={{
                          position:"absolute", top:4, right:4,
                          background:"none", border:"none",
                          color:"var(--parch)", cursor:"pointer", fontSize:12,
                          transition:"color 0.15s",
                        }}
                          onMouseEnter={e=>e.target.style.color="var(--rust)"}
                          onMouseLeave={e=>e.target.style.color="var(--parch)"}
                        >✕</button>
                      </div>
                    ) : (
                      <span
                        onClick={()=>setPicking({day,meal})}
                        style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:18, color:"var(--parch)", userSelect:"none" }}
                      >+</span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Recipe picker modal */}
      {picking && (
        <div style={{
          position:"fixed", inset:0, zIndex:900,
          background:"rgba(30,20,16,0.5)", backdropFilter:"blur(6px)",
          display:"flex", alignItems:"center", justifyContent:"center",
          padding:20, animation:"fadeIn 0.2s ease",
        }}
          onClick={()=>{ setPicking(null); setPickQuery(""); }}
        >
          <div style={{
            background:"var(--cream)", borderRadius:24, width:"100%", maxWidth:480,
            maxHeight:"70vh", overflow:"hidden", display:"flex", flexDirection:"column",
            border:"1.5px solid var(--parch)", animation:"scaleIn 0.25s ease",
          }} onClick={e=>e.stopPropagation()}>
            <div style={{ padding:"20px 20px 12px" }}>
              <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:22, fontWeight:600, color:"var(--ink)", marginBottom:12 }}>
                Pick for {picking.day} {picking.meal}
              </p>
              <input
                type="text"
                placeholder="Search recipes…"
                value={pickQuery}
                onChange={e=>setPickQuery(e.target.value)}
                autoFocus
                style={{
                  width:"100%", padding:"10px 16px",
                  border:"1.5px solid var(--parch)", borderRadius:100,
                  fontFamily:"'Cabinet Grotesk',sans-serif",
                  fontSize:13, background:"#fff",
                  color:"var(--ink)", outline:"none",
                }}
              />
            </div>
            <div style={{ overflowY:"auto", padding:"0 12px 16px", display:"flex", flexDirection:"column", gap:6 }}>
              {filtered.map(r=>(
                <div key={r.id}
                  onClick={()=>assignRecipe(r)}
                  style={{
                    display:"flex", alignItems:"center", gap:12,
                    padding:"10px 12px", borderRadius:12, cursor:"pointer",
                    background:"#fff", border:"1.5px solid var(--parch)",
                    transition:"all 0.15s",
                  }}
                  onMouseEnter={e=>{ e.currentTarget.style.borderColor="var(--green2)"; e.currentTarget.style.background="var(--green3)22"; }}
                  onMouseLeave={e=>{ e.currentTarget.style.borderColor="var(--parch)"; e.currentTarget.style.background="#fff"; }}
                >
                  <span style={{ fontSize:28 }}>{r.emoji}</span>
                  <div>
                    <p style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:16, fontWeight:600, color:"var(--ink)" }}>{r.name}</p>
                    <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:11, color:"#aaa" }}>{r.cal} kcal · {r.time} min</p>
                  </div>
                  <span style={{ marginLeft:"auto", fontSize:18, color:"var(--parch)" }}>→</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Saved Recipes page ────────────────────────────────────────────────────────
function GroceryList({ recipes }) {
  const [checked, setChecked] = useState({});
  const allIngredients = recipes.flatMap(r => r.ingredients.map(ing => ({ ing, recipe: r.name, emoji: r.emoji })));

  const toggle = key => setChecked(c => ({ ...c, [key]: !c[key] }));

  if (allIngredients.length === 0) return (
    <div style={{ textAlign:"center", padding:"80px 20px" }}>
      <div style={{ fontSize:64, marginBottom:20 }}>🛒</div>
      <h3 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:28, color:"var(--ink)", marginBottom:8 }}>No ingredients yet</h3>
      <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:13, color:"#aaa" }}>Browse recipes and save a few to generate your grocery list.</p>
    </div>
  );

  return (
    <div style={{ maxWidth:560, margin:"0 auto" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-end", marginBottom:28 }}>
        <div>
          <h2 style={{ fontFamily:"'Cormorant Garamond',serif", fontSize:38, fontWeight:700, color:"var(--ink)", lineHeight:1 }}>Grocery List</h2>
          <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:13, color:"#999", marginTop:6 }}>
            Based on {recipes.length} saved recipe{recipes.length!==1?"s":""}
          </p>
        </div>
        <button onClick={()=>setChecked({})} className="pill-btn" style={{ borderColor:"var(--parch)", color:"var(--brown2)", background:"transparent" }}>
          Reset
        </button>
      </div>

      <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
        {allIngredients.map((item, i) => {
          const key = `${item.recipe}-${item.ing}`;
          return (
            <div key={i}
              onClick={()=>toggle(key)}
              style={{
                display:"flex", alignItems:"center", gap:14,
                padding:"14px 16px",
                background: checked[key] ? "var(--cream2)" : "#fff",
                borderRadius:14,
                border:`1.5px solid ${checked[key] ? "var(--parch)" : "var(--parch)"}`,
                cursor:"pointer", transition:"all 0.2s",
                opacity: checked[key] ? 0.5 : 1,
              }}
            >
              <div style={{
                width:22, height:22, borderRadius:"50%",
                border:`2px solid ${checked[key] ? "var(--green)" : "var(--parch)"}`,
                background: checked[key] ? "var(--green)" : "transparent",
                display:"flex", alignItems:"center", justifyContent:"center",
                flexShrink:0, transition:"all 0.2s",
              }}>
                {checked[key] && <span style={{ color:"#fff", fontSize:11 }}>✓</span>}
              </div>
              <span style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:14, color:"var(--ink)", flex:1,
                textDecoration: checked[key] ? "line-through" : "none" }}>
                {item.ing}
              </span>
              <span style={{ fontSize:14 }} title={item.recipe}>{item.emoji}</span>
            </div>
          );
        })}
      </div>

      <p style={{ textAlign:"center", marginTop:20, fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:11, color:"#ccc", letterSpacing:"1px", textTransform:"uppercase" }}>
        {Object.values(checked).filter(Boolean).length} of {allIngredients.length} checked
      </p>
    </div>
  );
}

// ── Main App ──────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("discover");
  const [selected, setSelected] = useState(null);
  const [savedIds, setSavedIds] = useState([1,3,7,17,22,25]);
  const [filter, setFilter] = useState("All");
  const [sort, setSort] = useState("default");
  const [mealToAdd, setMealToAdd] = useState(null);

  const allTags = ["All", ...new Set(RECIPES.flatMap(r=>r.tags))];
  const savedRecipes = RECIPES.filter(r=>savedIds.includes(r.id));

  let displayed = filter==="All" ? [...RECIPES] : RECIPES.filter(r=>r.tags.includes(filter));
  if (sort==="cal-asc")  displayed.sort((a,b)=>a.cal-b.cal);
  if (sort==="cal-desc") displayed.sort((a,b)=>b.cal-a.cal);
  if (sort==="time")     displayed.sort((a,b)=>a.time-b.time);

  function toggleSave(id) { setSavedIds(ids => ids.includes(id) ? ids.filter(i=>i!==id) : [...ids, id]); }

  return (
    <div style={{ minHeight:"100vh", background:"var(--cream)", color:"var(--ink)" }}>
      <style>{CSS}</style>

      {/* ── Navbar ── */}
      <nav style={{
        position:"sticky", top:0, zIndex:100,
        background:"rgba(245,240,232,0.9)", backdropFilter:"blur(16px)",
        borderBottom:"1.5px solid var(--parch)",
        padding:"0 40px", display:"flex",
        alignItems:"center", justifyContent:"space-between",
        height:60,
      }}>
        {/* Logo */}
        <div style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer" }} onClick={()=>setTab("discover")}>
          <span style={{ fontSize:22 }}>🍽</span>
          <span style={{
            fontFamily:"'Cormorant Garamond',serif",
            fontSize:22, fontWeight:700, color:"var(--ink)",
            letterSpacing:"-0.5px",
          }}>Plateful</span>
        </div>

        {/* Nav items */}
        <div style={{ display:"flex", gap:4 }}>
          {[["discover","Discover"],["planner","Meal Plan"],["grocery","Grocery"]].map(([id,label])=>(
            <button key={id} className={`nav-item${tab===id?" active":""}`}
              onClick={()=>setTab(id)}
              style={{ padding:"8px 16px" }}
            >{label}</button>
          ))}
        </div>

        {/* Saved count */}
        <div style={{
          display:"flex", alignItems:"center", gap:6,
          fontFamily:"'Cabinet Grotesk',sans-serif",
          fontSize:12, fontWeight:700, color:"var(--brown2)",
          cursor:"pointer",
        }} onClick={()=>setTab("grocery")}>
          <span style={{ fontSize:16 }}>♥</span>
          <span>{savedIds.length} saved</span>
        </div>
      </nav>

      <div style={{ maxWidth:1200, margin:"0 auto", padding:"40px 40px 80px" }}>

        {/* ── DISCOVER TAB ── */}
        {tab==="discover" && (
          <div>
            {/* Hero */}
            <div style={{ marginBottom:40, position:"relative" }}>
              <p style={{
                fontFamily:"'Cabinet Grotesk',sans-serif",
                fontSize:11, fontWeight:700,
                letterSpacing:"3px", textTransform:"uppercase",
                color:"var(--green2)", marginBottom:10,
              }}>🌿 Fresh & Seasonal</p>
              <h1 style={{
                fontFamily:"'Cormorant Garamond',serif",
                fontSize:"clamp(40px,5vw,68px)",
                fontWeight:700, color:"var(--ink)",
                lineHeight:1.0, letterSpacing:"-1px",
                marginBottom:14,
              }}>
                What are we<br/>
                <em style={{ color:"var(--rust)", fontStyle:"italic" }}>cooking today?</em>
              </h1>
              <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:14, color:"#999", maxWidth:420, lineHeight:1.7 }}>
                {RECIPES.length} hand-curated recipes. Filter by diet, sort by calories, and plan your whole week.
              </p>
            </div>

            {/* Controls */}
            <div style={{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center", marginBottom:32, paddingBottom:24, borderBottom:"1.5px solid var(--parch)" }}>
              <div style={{ display:"flex", gap:6, flexWrap:"wrap", flex:1 }}>
                {allTags.slice(0,10).map(t=>(
                  <button key={t} className={`pill-btn${filter===t?" active":""}`}
                    onClick={()=>setFilter(t)}
                    style={{
                      background: filter===t ? "var(--green)" : "transparent",
                      borderColor: filter===t ? "var(--green)" : "var(--parch)",
                      color: filter===t ? "#fff" : "var(--brown2)",
                      fontSize:11, padding:"6px 14px",
                    }}
                  >{t}</button>
                ))}
              </div>
              <select value={sort} onChange={e=>setSort(e.target.value)} style={{
                background:"#fff", border:"1.5px solid var(--parch)",
                borderRadius:100, padding:"8px 16px",
                color:"var(--brown2)", fontSize:11, outline:"none", cursor:"pointer",
              }}>
                <option value="default">Sort: Featured</option>
                <option value="cal-asc">Calories: Low → High</option>
                <option value="cal-desc">Calories: High → Low</option>
                <option value="time">Quickest First</option>
              </select>
            </div>

            <p style={{ fontFamily:"'Cabinet Grotesk',sans-serif", fontSize:11, color:"#bbb", letterSpacing:"1.5px", textTransform:"uppercase", marginBottom:20 }}>
              {displayed.length} recipes
            </p>

            {/* Grid */}
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))", gap:20 }}>
              {displayed.map((r,i)=>(
                <RecipeCard key={r.id} recipe={r} delay={i*35}
                  onClick={()=>setSelected(r)}
                />
              ))}
            </div>
          </div>
        )}

        {/* ── PLANNER TAB ── */}
        {tab==="planner" && (
          <MealPlanner recipes={RECIPES} onAddRecipe={r=>setSavedIds(ids=>ids.includes(r.id)?ids:[...ids,r.id])} />
        )}

        {/* ── GROCERY TAB ── */}
        {tab==="grocery" && <GroceryList recipes={savedRecipes} />}
      </div>

      {/* Recipe modal */}
      <RecipeModal
        recipe={selected}
        onClose={()=>setSelected(null)}
        onAddToMeal={r=>{ setTab("planner"); }}
      />
    </div>
  );
}