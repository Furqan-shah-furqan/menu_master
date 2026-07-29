(() => {
  'use strict';

  const STORAGE_KEY = 'menumaster_local_v1';
  const EDIT_WINDOW_MS = 2 * 60 * 60 * 1000;
  const READY_WINDOW_MS = 60 * 60 * 1000;

  const IMAGES = {
    tomYum: "assets/images/menu/spicy-tonkotsu-ramen.webp",
    skewers: "assets/images/menu/seekh-kebab-platter.webp",
    ramen: "assets/images/menu/seafood-miso-ramen.webp",
    sandwich: "assets/images/menu/triple-club-sandwich.webp",
    shawarma: "assets/images/menu/crispy-chicken-wrap.webp",
    mixedGrill: "assets/images/menu/seekh-kebab-platter.webp",
    burgerFeast: "assets/images/menu/triple-smash-burger.webp",
    waffles: "assets/images/menu/golden-onion-rings.webp",
    iceCream: "assets/images/menu/crispy-chicken-salad-burger.webp",
    sundae: "assets/images/menu/bacon-onion-ring-burger.webp",
    cola: 'assets/images/generated/classic-cola.webp'
  };

  const LEGACY_IMAGE_MAP = {
    'assets/images/artisan-pizza.jpg': "assets/images/menu/pepperoni-pizza-slice.webp",
    'assets/images/classic-burger.jpg': "assets/images/menu/classic-cheeseburger.webp",
    'assets/images/creamy-pasta.jpg': "assets/images/menu/spicy-tonkotsu-ramen.webp",
    'assets/images/fresh-salad.jpg': "assets/images/menu/teriyaki-salmon-rice.webp",
    'assets/images/salmon-salad.jpg': "assets/images/menu/salmon-sashimi-rice-bowl.webp",
    'assets/images/grilled-steak.jpg': "assets/images/menu/seekh-kebab-platter.webp",
    'assets/images/roasted-soup.jpg': "assets/images/menu/seafood-miso-ramen.webp",
    'assets/images/berry-pancakes.jpg': "assets/images/menu/golden-onion-rings.webp"
  };

  const IMAGE_OPTIONS = ["assets/images/menu/spicy-tonkotsu-ramen.webp", "assets/images/menu/salmon-sashimi-rice-bowl.webp", "assets/images/menu/shabu-shabu-beef-platter.webp", "assets/images/menu/pan-seared-gyoza.webp", "assets/images/menu/korean-chilli-chicken.webp", "assets/images/menu/kimchi-noodle-bowl.webp", "assets/images/menu/seafood-miso-ramen.webp", "assets/images/menu/black-pepper-beef-bowl.webp", "assets/images/menu/teriyaki-salmon-rice.webp", "assets/images/menu/dim-sum-collection.webp", "assets/images/menu/crispy-zinger-burger.webp", "assets/images/menu/classic-cheeseburger.webp", "assets/images/menu/triple-smash-burger.webp", "assets/images/menu/grilled-chicken-burger.webp", "assets/images/menu/garden-beef-burger.webp", "assets/images/menu/double-bbq-cheeseburger.webp", "assets/images/menu/jalapeno-crunch-burger.webp", "assets/images/menu/mushroom-swiss-burger.webp", "assets/images/menu/bacon-onion-ring-burger.webp", "assets/images/menu/crispy-chicken-salad-burger.webp", "assets/images/menu/golden-french-fries.webp", "assets/images/menu/classic-loaded-hot-dog.webp", "assets/images/menu/pepperoni-pizza-slice.webp", "assets/images/menu/crispy-chicken-bucket.webp", "assets/images/menu/crispy-chicken-wrap.webp", "assets/images/menu/beef-street-tacos.webp", "assets/images/menu/triple-club-sandwich.webp", "assets/images/menu/chicken-nuggets.webp", "assets/images/menu/mozzarella-sticks.webp", "assets/images/menu/golden-onion-rings.webp", "assets/images/menu/chicken-biryani.webp", "assets/images/menu/chicken-karahi.webp", "assets/images/menu/mutton-karahi.webp", "assets/images/menu/beef-nihari.webp", "assets/images/menu/chapli-kebab.webp", "assets/images/menu/seekh-kebab-platter.webp", "assets/images/menu/spicy-chicken-boti.webp", "assets/images/menu/tandoori-chicken.webp", "assets/images/menu/malai-boti.webp", "assets/images/menu/beef-pulao.webp", "assets/images/generated/classic-cola.webp"];

  const defaultData = {
    version: 6,
    profile: {
      name: 'MenuMaster Red Table',
      tagline: 'Reserve the moment. We prepare the meal.',
      description: 'Book your table, build the full order and follow the live serving clock from one calm workspace.',
      storyTitle: 'A red-table dining experience built around the guest’s time.',
      storyText: 'MenuMaster combines a visual red-and-white menu with advance table booking, complete meal ordering and precise serving countdowns.',
      phone: '+1 (555) 014-2789',
      email: 'hello@menumaster.demo',
      address: '24 Market Street, Downtown',
      serviceRate: 0.05
    },
    hours: {
      Monday: '11:00 AM – 10:00 PM', Tuesday: '11:00 AM – 10:00 PM', Wednesday: '11:00 AM – 10:00 PM', Thursday: '11:00 AM – 10:00 PM', Friday: '11:00 AM – 11:00 PM', Saturday: '10:00 AM – 11:00 PM', Sunday: '10:00 AM – 9:00 PM'
    },
    categories: [
      { id: 'asian-bowls', name: 'Asian bowls' },
      { id: 'sushi-dim-sum', name: 'Sushi & dim sum' },
      { id: 'burgers', name: 'Burgers' },
      { id: 'fast-food', name: 'Fast food' },
      { id: 'pakistani-mains', name: 'Pakistani mains' },
      { id: 'pakistani-grill', name: 'Pakistani grill' }
    ],
    items: [
      { id: "spicy-tonkotsu-ramen", name: "Spicy Tonkotsu Ramen", categoryId: "asian-bowls", price: 16, description: "Slow-cooked chilli broth with noodles, roast chicken, egg and spring onion.", ingredients: "Noodles, roast chicken, egg, chilli broth, spring onion", image: "assets/images/menu/spicy-tonkotsu-ramen.webp", badge: "Fresh today", prep: 8, calories: 280, protein: 8, carbs: 15, fat: 6, featured: true, available: true },
      { id: "salmon-sashimi-rice-bowl", name: "Salmon Sashimi Rice Bowl", categoryId: "sushi-dim-sum", price: 20, description: "Fresh salmon, tuna and prawns arranged over seasoned rice with soy and pickled ginger.", ingredients: "Salmon, tuna, prawns, rice, soy, ginger, wasabi", image: "assets/images/menu/salmon-sashimi-rice-bowl.webp", badge: "Chef pick", prep: 11, calories: 327, protein: 15, carbs: 26, fat: 11, featured: false, available: true },
      { id: "shabu-shabu-beef-platter", name: "Shabu-Shabu Beef Platter", categoryId: "sushi-dim-sum", price: 19, description: "Thinly sliced premium beef presented with scallions for a delicate hot-pot experience.", ingredients: "Beef, scallion, sesame, hot-pot seasoning", image: "assets/images/menu/shabu-shabu-beef-platter.webp", badge: "Table favorite", prep: 14, calories: 374, protein: 22, carbs: 37, fat: 16, featured: false, available: true },
      { id: "pan-seared-gyoza", name: "Pan-Seared Gyoza", categoryId: "sushi-dim-sum", price: 11, description: "Golden dumplings filled with seasoned chicken and vegetables, served with greens.", ingredients: "Dumpling pastry, chicken, cabbage, garlic, sesame", image: "assets/images/menu/pan-seared-gyoza.webp", badge: "Made to order", prep: 17, calories: 421, protein: 29, carbs: 48, fat: 21, featured: false, available: true },
      { id: "korean-chilli-chicken", name: "Korean Chilli Chicken", categoryId: "asian-bowls", price: 15, description: "Crispy glazed chicken tossed in a sweet, spicy Korean chilli sauce.", ingredients: "Chicken, gochujang, garlic, sesame, chilli", image: "assets/images/menu/korean-chilli-chicken.webp", badge: "Fresh today", prep: 20, calories: 468, protein: 36, carbs: 59, fat: 26, featured: false, available: true },
      { id: "kimchi-noodle-bowl", name: "Kimchi Noodle Bowl", categoryId: "asian-bowls", price: 14, description: "Springy noodles with kimchi, crisp vegetables and a warming red broth.", ingredients: "Noodles, kimchi, carrots, cucumber, chilli broth", image: "assets/images/menu/kimchi-noodle-bowl.webp", badge: "Chef pick", prep: 23, calories: 515, protein: 43, carbs: 70, fat: 31, featured: false, available: true },
      { id: "seafood-miso-ramen", name: "Seafood Miso Ramen", categoryId: "asian-bowls", price: 18, description: "A deep miso bowl with prawns, mushrooms, noodles, herbs and red chilli.", ingredients: "Prawns, noodles, miso, mushrooms, herbs, chilli", image: "assets/images/menu/seafood-miso-ramen.webp", badge: "Table favorite", prep: 26, calories: 562, protein: 50, carbs: 81, fat: 36, featured: false, available: true },
      { id: "black-pepper-beef-bowl", name: "Black Pepper Beef Bowl", categoryId: "asian-bowls", price: 17, description: "Sizzling beef and peppers coated in a glossy black-pepper sauce.", ingredients: "Beef, bell pepper, onion, black pepper, soy", image: "assets/images/menu/black-pepper-beef-bowl.webp", badge: "Made to order", prep: 29, calories: 609, protein: 57, carbs: 92, fat: 41, featured: false, available: true },
      { id: "teriyaki-salmon-rice", name: "Teriyaki Salmon Rice", categoryId: "sushi-dim-sum", price: 19, description: "Glazed salmon over rice with broccoli, pickled vegetables and lemon.", ingredients: "Salmon, rice, broccoli, teriyaki, lemon", image: "assets/images/menu/teriyaki-salmon-rice.webp", badge: "Fresh today", prep: 32, calories: 656, protein: 64, carbs: 103, fat: 6, featured: false, available: true },
      { id: "dim-sum-collection", name: "Dim Sum Collection", categoryId: "sushi-dim-sum", price: 18, description: "A mixed platter of steamed dumplings and buns with three dipping sauces.", ingredients: "Dumplings, buns, vegetables, soy, chilli sauce", image: "assets/images/menu/dim-sum-collection.webp", badge: "Chef pick", prep: 10, calories: 703, protein: 13, carbs: 24, fat: 11, featured: false, available: true },
      { id: "crispy-zinger-burger", name: "Crispy Zinger Burger", categoryId: "burgers", price: 12, description: "Crunchy chicken fillet, cheddar, lettuce and creamy pepper sauce.", ingredients: "Chicken fillet, brioche bun, cheddar, lettuce, pepper sauce", image: "assets/images/menu/crispy-zinger-burger.webp", badge: "Table favorite", prep: 13, calories: 750, protein: 20, carbs: 35, fat: 16, featured: false, available: true },
      { id: "classic-cheeseburger", name: "Classic Cheeseburger", categoryId: "burgers", price: 13, description: "Grilled beef, melted cheddar, pickles, tomato, onion and crisp lettuce.", ingredients: "Beef, brioche bun, cheddar, pickles, tomato, onion, lettuce", image: "assets/images/menu/classic-cheeseburger.webp", badge: "Made to order", prep: 16, calories: 797, protein: 27, carbs: 46, fat: 21, featured: false, available: true },
      { id: "triple-smash-burger", name: "Triple Smash Burger", categoryId: "burgers", price: 17, description: "Three lacy-edged beef patties layered with cheddar and house pickles.", ingredients: "Beef patties, cheddar, pickles, brioche bun, house sauce", image: "assets/images/menu/triple-smash-burger.webp", badge: "Fresh today", prep: 19, calories: 844, protein: 34, carbs: 57, fat: 26, featured: true, available: true },
      { id: "grilled-chicken-burger", name: "Grilled Chicken Burger", categoryId: "burgers", price: 13, description: "Char-grilled chicken, cheddar, tomato, lettuce and herb mayonnaise.", ingredients: "Chicken, brioche bun, cheddar, tomato, lettuce, herb mayo", image: "assets/images/menu/grilled-chicken-burger.webp", badge: "Chef pick", prep: 22, calories: 891, protein: 41, carbs: 68, fat: 31, featured: false, available: true },
      { id: "garden-beef-burger", name: "Garden Beef Burger", categoryId: "burgers", price: 14, description: "A juicy beef patty stacked with fresh salad, pickles and cheddar.", ingredients: "Beef, bun, cheddar, tomato, onion, lettuce, pickles", image: "assets/images/menu/garden-beef-burger.webp", badge: "Table favorite", prep: 25, calories: 938, protein: 48, carbs: 79, fat: 36, featured: false, available: true },
      { id: "double-bbq-cheeseburger", name: "Double BBQ Cheeseburger", categoryId: "burgers", price: 16, description: "Two beef patties with smoky barbecue glaze, cheddar and pickles.", ingredients: "Beef, cheddar, barbecue sauce, pickles, brioche bun", image: "assets/images/menu/double-bbq-cheeseburger.webp", badge: "Made to order", prep: 28, calories: 985, protein: 55, carbs: 90, fat: 41, featured: false, available: true },
      { id: "jalapeno-crunch-burger", name: "Jalapeño Crunch Burger", categoryId: "burgers", price: 15, description: "Beef, pepper cheese, jalapeños and a crisp savoury topping.", ingredients: "Beef, pepper cheese, jalapeño, crispy onions, lettuce", image: "assets/images/menu/jalapeno-crunch-burger.webp", badge: "Fresh today", prep: 31, calories: 1032, protein: 62, carbs: 101, fat: 6, featured: false, available: true },
      { id: "mushroom-swiss-burger", name: "Mushroom Swiss Burger", categoryId: "burgers", price: 16, description: "Grilled beef covered with buttery mushrooms and melted Swiss cheese.", ingredients: "Beef, mushrooms, Swiss cheese, brioche bun, garlic mayo", image: "assets/images/menu/mushroom-swiss-burger.webp", badge: "Chef pick", prep: 9, calories: 319, protein: 11, carbs: 22, fat: 11, featured: false, available: true },
      { id: "bacon-onion-ring-burger", name: "Bacon Onion Ring Burger", categoryId: "burgers", price: 18, description: "A loaded beef burger with smoky bacon, onion rings, cheddar and barbecue sauce.", ingredients: "Beef, bacon, onion rings, cheddar, barbecue sauce", image: "assets/images/menu/bacon-onion-ring-burger.webp", badge: "Table favorite", prep: 12, calories: 366, protein: 18, carbs: 33, fat: 16, featured: false, available: true },
      { id: "crispy-chicken-salad-burger", name: "Crispy Chicken Salad Burger", categoryId: "burgers", price: 14, description: "Crispy chicken with cucumber, tomato, red onion and cooling herb sauce.", ingredients: "Chicken, bun, cucumber, tomato, onion, herb sauce", image: "assets/images/menu/crispy-chicken-salad-burger.webp", badge: "Made to order", prep: 15, calories: 413, protein: 25, carbs: 44, fat: 21, featured: false, available: true },
      { id: "golden-french-fries", name: "Golden French Fries", categoryId: "fast-food", price: 7, description: "Hot, crisp fries finished with fine salt.", ingredients: "Potato, vegetable oil, salt", image: "assets/images/menu/golden-french-fries.webp", badge: "Fresh today", prep: 18, calories: 460, protein: 32, carbs: 55, fat: 26, featured: false, available: true },
      { id: "classic-loaded-hot-dog", name: "Classic Loaded Hot Dog", categoryId: "fast-food", price: 9, description: "Grilled sausage with mustard, ketchup, relish and chopped onion.", ingredients: "Sausage, bun, mustard, ketchup, relish, onion", image: "assets/images/menu/classic-loaded-hot-dog.webp", badge: "Chef pick", prep: 21, calories: 507, protein: 39, carbs: 66, fat: 31, featured: false, available: true },
      { id: "pepperoni-pizza-slice", name: "Pepperoni Pizza Slice", categoryId: "fast-food", price: 8, description: "A generous slice with mozzarella, tomato sauce and crisp pepperoni.", ingredients: "Pizza dough, mozzarella, tomato sauce, pepperoni", image: "assets/images/menu/pepperoni-pizza-slice.webp", badge: "Table favorite", prep: 24, calories: 554, protein: 46, carbs: 77, fat: 36, featured: true, available: true },
      { id: "crispy-chicken-bucket", name: "Crispy Chicken Bucket", categoryId: "fast-food", price: 16, description: "A shareable bucket of golden, crunchy chicken pieces.", ingredients: "Chicken, seasoned flour, spices, vegetable oil", image: "assets/images/menu/crispy-chicken-bucket.webp", badge: "Made to order", prep: 27, calories: 601, protein: 53, carbs: 88, fat: 41, featured: false, available: true },
      { id: "crispy-chicken-wrap", name: "Crispy Chicken Wrap", categoryId: "fast-food", price: 11, description: "Toasted flatbread filled with crispy chicken, lettuce, tomato and cheese.", ingredients: "Chicken, flatbread, lettuce, tomato, cheese, mayo", image: "assets/images/menu/crispy-chicken-wrap.webp", badge: "Fresh today", prep: 30, calories: 648, protein: 60, carbs: 99, fat: 6, featured: false, available: true },
      { id: "beef-street-tacos", name: "Beef Street Tacos", categoryId: "fast-food", price: 12, description: "Two crunchy tacos loaded with seasoned beef, lettuce, tomato and cheese.", ingredients: "Beef, taco shells, lettuce, tomato, cheddar", image: "assets/images/menu/beef-street-tacos.webp", badge: "Chef pick", prep: 8, calories: 695, protein: 9, carbs: 20, fat: 11, featured: false, available: true },
      { id: "triple-club-sandwich", name: "Triple Club Sandwich", categoryId: "fast-food", price: 13, description: "Three toasted layers packed with chicken, cheese, tomato and lettuce.", ingredients: "Bread, chicken, cheese, tomato, lettuce, mayo", image: "assets/images/menu/triple-club-sandwich.webp", badge: "Table favorite", prep: 11, calories: 742, protein: 16, carbs: 31, fat: 16, featured: false, available: true },
      { id: "chicken-nuggets", name: "Chicken Nuggets", categoryId: "fast-food", price: 8, description: "Bite-size chicken nuggets served with tangy red sauce.", ingredients: "Chicken, seasoned crumb, dipping sauce", image: "assets/images/menu/chicken-nuggets.webp", badge: "Made to order", prep: 14, calories: 789, protein: 23, carbs: 42, fat: 21, featured: false, available: true },
      { id: "mozzarella-sticks", name: "Mozzarella Sticks", categoryId: "fast-food", price: 8, description: "Crisp crumbed mozzarella with warm tomato dip.", ingredients: "Mozzarella, breadcrumbs, tomato dip", image: "assets/images/menu/mozzarella-sticks.webp", badge: "Fresh today", prep: 17, calories: 836, protein: 30, carbs: 53, fat: 26, featured: false, available: true },
      { id: "golden-onion-rings", name: "Golden Onion Rings", categoryId: "fast-food", price: 7, description: "Crunchy onion rings served with creamy pepper dip.", ingredients: "Onion, seasoned batter, pepper dip", image: "assets/images/menu/golden-onion-rings.webp", badge: "Chef pick", prep: 20, calories: 883, protein: 37, carbs: 64, fat: 31, featured: false, available: true },
      { id: "chicken-biryani", name: "Chicken Biryani", categoryId: "pakistani-mains", price: 22, description: "Fragrant basmati rice layered with spiced chicken, herbs and lemon.", ingredients: "Basmati rice, chicken, yoghurt, spices, mint, lemon", image: "assets/images/menu/chicken-biryani.webp", badge: "Table favorite", prep: 23, calories: 930, protein: 44, carbs: 75, fat: 36, featured: true, available: true },
      { id: "chicken-karahi", name: "Chicken Karahi", categoryId: "pakistani-mains", price: 21, description: "Wok-cooked chicken with tomatoes, green chilli, ginger and coriander.", ingredients: "Chicken, tomato, ginger, green chilli, coriander", image: "assets/images/menu/chicken-karahi.webp", badge: "Made to order", prep: 26, calories: 977, protein: 51, carbs: 86, fat: 41, featured: false, available: true },
      { id: "mutton-karahi", name: "Mutton Karahi", categoryId: "pakistani-mains", price: 25, description: "Tender mutton simmered with tomatoes, ginger, chilli and roasted spices.", ingredients: "Mutton, tomato, ginger, chilli, coriander, spices", image: "assets/images/menu/mutton-karahi.webp", badge: "Fresh today", prep: 29, calories: 1024, protein: 58, carbs: 97, fat: 6, featured: false, available: true },
      { id: "beef-nihari", name: "Beef Nihari", categoryId: "pakistani-mains", price: 24, description: "Slow-cooked beef in a silky, deeply spiced gravy with ginger and lemon.", ingredients: "Beef, wheat flour, ginger, lemon, nihari spices", image: "assets/images/menu/beef-nihari.webp", badge: "Chef pick", prep: 32, calories: 311, protein: 65, carbs: 18, fat: 11, featured: false, available: true },
      { id: "chapli-kebab", name: "Chapli Kebab", categoryId: "pakistani-grill", price: 15, description: "Rustic beef patties with tomato, chilli, coriander and crushed spices.", ingredients: "Beef mince, tomato, chilli, coriander, spices", image: "assets/images/menu/chapli-kebab.webp", badge: "Table favorite", prep: 10, calories: 358, protein: 14, carbs: 29, fat: 16, featured: false, available: true },
      { id: "seekh-kebab-platter", name: "Seekh Kebab Platter", categoryId: "pakistani-grill", price: 19, description: "Charred seekh kebabs with onion, tomato, lemon and green chutney.", ingredients: "Beef mince, onion, herbs, spices, green chutney", image: "assets/images/menu/seekh-kebab-platter.webp", badge: "Made to order", prep: 13, calories: 405, protein: 21, carbs: 40, fat: 21, featured: true, available: true },
      { id: "spicy-chicken-boti", name: "Spicy Chicken Boti", categoryId: "pakistani-grill", price: 18, description: "Smoky chilli-marinated chicken boti with onions, lemon and mint chutney.", ingredients: "Chicken, chilli, yoghurt, lemon, onion, mint", image: "assets/images/menu/spicy-chicken-boti.webp", badge: "Fresh today", prep: 16, calories: 452, protein: 28, carbs: 51, fat: 26, featured: false, available: true },
      { id: "tandoori-chicken", name: "Tandoori Chicken", categoryId: "pakistani-grill", price: 21, description: "Tandoor-roasted chicken marinated in yoghurt, lemon and red spices.", ingredients: "Chicken, yoghurt, lemon, tandoori spices", image: "assets/images/menu/tandoori-chicken.webp", badge: "Chef pick", prep: 19, calories: 499, protein: 35, carbs: 62, fat: 31, featured: false, available: true },
      { id: "malai-boti", name: "Malai Boti", categoryId: "pakistani-grill", price: 19, description: "Creamy, delicately spiced chicken skewers grilled until lightly charred.", ingredients: "Chicken, cream, yoghurt, green chilli, white pepper", image: "assets/images/menu/malai-boti.webp", badge: "Table favorite", prep: 22, calories: 546, protein: 42, carbs: 73, fat: 36, featured: false, available: true },
      { id: "beef-pulao", name: "Beef Pulao", categoryId: "pakistani-mains", price: 23, description: "Aromatic basmati rice cooked in beef stock with tender beef and whole spices.", ingredients: "Basmati rice, beef, stock, whole spices, mint", image: "assets/images/menu/beef-pulao.webp", badge: "Made to order", prep: 25, calories: 593, protein: 49, carbs: 84, fat: 41, featured: false, available: true }
    ],
    orders: [],
    draft: null
  };

  const state = {
    data: loadData(),
    route: 'home',
    detailItemId: null,
    menuCategory: 'all',
    menuSearch: '',
    orderSearch: '',
    orderStatus: 'all',
    adminTab: 'overview',
    adminMenuSearch: '',
    builder: null,
    builderSearch: '',
    builderEditingReservation: false,
    modalCleanup: null,
    revealObserver: null,
    pendingHistoryScrollTarget: null
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
  const dateLong = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
  const dateShort = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });
  const timeFmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function escapeHtml(value = '') {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function uid(prefix = 'id') {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
  }

  function slugify(value) {
    return String(value).toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || uid('item');
  }

  function loadData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return clone(defaultData);
      return mergeData(JSON.parse(raw));
    } catch (error) {
      console.warn('MenuMaster local data could not be loaded.', error);
      return clone(defaultData);
    }
  }

  function mergeData(saved = {}) {
    const base = clone(defaultData);
    const useFreshCatalog = Number(saved.version || 0) < 6;
    const rawItems = useFreshCatalog
      ? base.items
      : (Array.isArray(saved.items) && saved.items.length ? saved.items : base.items);
    const items = rawItems.map((item, index) => ({
      ...base.items[index % base.items.length],
      ...item,
      id: item.id || uid('dish'),
      image: LEGACY_IMAGE_MAP[item.image] || item.image || IMAGE_OPTIONS[index % IMAGE_OPTIONS.length],
      available: item.available !== false
    }));

    const validOrders = (Array.isArray(saved.orders) ? saved.orders : [])
      .map(migrateOrder)
      .filter(Boolean);

    return {
      ...base,
      ...saved,
      version: 6,
      profile: { ...base.profile, ...(saved.profile || {}) },
      hours: { ...base.hours, ...(saved.hours || {}) },
      categories: useFreshCatalog ? base.categories : (Array.isArray(saved.categories) && saved.categories.length ? saved.categories : base.categories),
      items,
      orders: validOrders,
      draft: useFreshCatalog ? null : normalizeDraft(saved.draft)
    };
  }

  function migrateOrder(order) {
    if (!order || !order.id) return null;
    if (order.reservation && order.requestedAt && Array.isArray(order.items)) {
      return {
        ...order,
        items: order.items.map((line, index) => {
          const mappedImage = LEGACY_IMAGE_MAP[line.image] || line.image || IMAGE_OPTIONS[index % IMAGE_OPTIONS.length];
          const catalogItem = defaultData.items.find(item => item.id === line.itemId)
            || defaultData.items.find(item => item.image === mappedImage)
            || defaultData.items[index % defaultData.items.length];
          return {
            ...line,
            itemId: catalogItem.id,
            name: catalogItem.name,
            price: Number(catalogItem.price),
            quantity: Math.max(1, Number(line.quantity || 1)),
            image: catalogItem.image
          };
        }),
        statusOverride: order.statusOverride || (['pending', 'ready', 'completed', 'cancelled'].includes(order.status) ? order.status : 'auto'),
        createdAt: order.createdAt || new Date().toISOString(),
        subtotal: Number(order.subtotal || 0),
        service: Number(order.service || 0),
        total: Number(order.total || 0)
      };
    }

    // Older checkout orders are preserved with a practical fallback reservation.
    if (Array.isArray(order.items)) {
      const created = new Date(order.date || order.createdAt || Date.now());
      const target = new Date(created.getTime() + 3 * 60 * 60 * 1000);
      const reservation = {
        name: order.customer?.name || order.name || 'Guest',
        phone: order.customer?.phone || order.phone || 'Not provided',
        guests: Number(order.guests || 2),
        date: toDateInput(target),
        time: toTimeInput(target),
        table: 'Any table',
        notes: order.notes || ''
      };
      const migratedItems = order.items.map(line => {
        const item = stateSafeItem(line.itemId || line.id);
        return {
          itemId: line.itemId || line.id || item?.id || uid('line'),
          name: line.name || item?.name || 'Menu item',
          price: Number(line.price || item?.price || 0),
          quantity: Number(line.quantity || line.qty || 1),
          image: LEGACY_IMAGE_MAP[line.image] || line.image || item?.image || IMAGES.tomYum
        };
      });
      const subtotal = migratedItems.reduce((sum, line) => sum + line.price * line.quantity, 0);
      const service = subtotal * Number(defaultData.profile.serviceRate);
      return {
        id: order.id,
        createdAt: created.toISOString(),
        requestedAt: target.toISOString(),
        reservation,
        items: migratedItems,
        subtotal,
        service,
        total: subtotal + service,
        statusOverride: 'auto'
      };
    }
    return null;
  }

  function stateSafeItem(id) {
    return defaultData.items.find(item => item.id === id);
  }

  function normalizeDraft(draft) {
    if (!draft || !draft.reservation || !Array.isArray(draft.items)) return null;
    return {
      reservation: draft.reservation,
      items: draft.items.map(line => ({ itemId: line.itemId, quantity: Math.max(1, Number(line.quantity || 1)) })),
      createdAt: draft.createdAt || new Date().toISOString()
    };
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.data));
  }

  function itemById(id) {
    return state.data.items.find(item => item.id === id);
  }

  function categoryName(id) {
    return state.data.categories.find(category => category.id === id)?.name || 'Menu';
  }

  function formatMoney(value) {
    return money.format(Number(value || 0));
  }

  function combineDateTime(date, time) {
    return new Date(`${date}T${time}:00`);
  }

  function toDateInput(date) {
    const d = new Date(date);
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  function toTimeInput(date) {
    const d = new Date(date);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  function nextBookingDate() {
    const d = new Date(Date.now() + 60 * 60 * 1000);
    d.setMinutes(Math.ceil(d.getMinutes() / 15) * 15, 0, 0);
    return d;
  }

  function formatDuration(ms) {
    const safe = Math.max(0, Number(ms || 0));
    const totalSeconds = Math.floor(safe / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600) + days * 24;
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    return [hours, minutes, seconds].map(value => String(value).padStart(2, '0')).join(':');
  }

  function orderStatus(order, now = Date.now()) {
    const override = order.statusOverride || 'auto';
    if (override !== 'auto') return override;
    const target = new Date(order.requestedAt).getTime();
    if (now < target) return 'pending';
    if (now < target + READY_WINDOW_MS) return 'ready';
    return 'completed';
  }

  function orderClock(order, now = Date.now()) {
    const status = orderStatus(order, now);
    if (status !== 'pending') return '00:00:00';
    return formatDuration(new Date(order.requestedAt).getTime() - now);
  }

  function editLockAt(order) {
    return new Date(order.createdAt).getTime() + EDIT_WINDOW_MS;
  }

  function canCustomerEdit(order, now = Date.now()) {
    const status = orderStatus(order, now);
    return now < editLockAt(order) && !['completed', 'cancelled'].includes(status);
  }

  function orderTotals(lines) {
    const subtotal = lines.reduce((sum, line) => {
      const item = itemById(line.itemId);
      return sum + Number(item?.price || line.price || 0) * Number(line.quantity || 0);
    }, 0);
    const service = subtotal * Number(state.data.profile.serviceRate || 0);
    return { subtotal, service, total: subtotal + service };
  }

  function snapshotLines(lines) {
    return lines.map(line => {
      const item = itemById(line.itemId);
      return {
        itemId: line.itemId,
        name: item?.name || line.name || 'Menu item',
        price: Number(item?.price ?? line.price ?? 0),
        quantity: Number(line.quantity || 1),
        image: item?.image || line.image || IMAGES.tomYum
      };
    });
  }

  function draftItemCount() {
    return (state.data.draft?.items || []).reduce((sum, line) => sum + Number(line.quantity || 0), 0);
  }

  function draftTotals() {
    return orderTotals(state.data.draft?.items || []);
  }

  function toast(title, message = '', type = 'success') {
    const stack = $('#toastStack');
    const node = document.createElement('div');
    node.className = `toast ${type}`;
    node.innerHTML = `<span>${type === 'error' ? '!' : '✓'}</span><div><strong>${escapeHtml(title)}</strong><small>${escapeHtml(message)}</small></div>`;
    stack.appendChild(node);
    setTimeout(() => {
      node.style.opacity = '0';
      node.style.translate = '20px 0';
      setTimeout(() => node.remove(), 250);
    }, 3400);
  }

  function renderAll() {
    renderProfile();
    renderCategories();
    renderMenu();
    renderDraftUI();
    renderOrders();
    updateOrdersCount();
    updateOpenStatus();
    if (state.detailItemId) renderDetailPage(state.detailItemId);
  }

  function renderProfile() {
    const p = state.data.profile;
    if ($('#profileTagline')) $('#profileTagline').textContent = p.tagline;
    if ($('#profileDescription')) $('#profileDescription').textContent = p.description;
    $('#storyTitle').textContent = p.storyTitle;
    $('#storyText').textContent = p.storyText;
    $('#contactName').textContent = p.name;
    $('#contactAddress').textContent = p.address;
    $('#contactPhone').textContent = p.phone;
    $('#contactPhone').href = `tel:${p.phone.replace(/[^+\d]/g, '')}`;
    $('#contactEmail').textContent = p.email;
    $('#contactEmail').href = `mailto:${p.email}`;

    const featured = state.data.items.find(item => item.featured && item.available) || state.data.items.find(item => item.available);
    if (featured) {
      if ($('#heroFoodMain')) { $('#heroFoodMain').src = featured.image; $('#heroFoodMain').alt = featured.name; }
      if ($('#heroPrice')) $('#heroPrice').textContent = formatMoney(featured.price);
      if ($('#heroQuickOrder')) $('#heroQuickOrder').dataset.itemId = featured.id;
    }
  }

  function updateOpenStatus() {
    const day = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(new Date());
    const hours = state.data.hours[day] || 'Hours unavailable';
    if ($('#todayHoursText')) $('#todayHoursText').textContent = hours;
    if ($('#openStatusText')) $('#openStatusText').textContent = hours.toLowerCase().includes('closed') ? 'Closed today' : 'Open today';
  }

  function renderCategories() {
    const host = $('#categoryPills');
    host.innerHTML = [
      `<button class="${state.menuCategory === 'all' ? 'active' : ''}" data-category="all">All dishes</button>`,
      ...state.data.categories.map(category => `<button class="${state.menuCategory === category.id ? 'active' : ''}" data-category="${escapeHtml(category.id)}">${escapeHtml(category.name)}</button>`)
    ].join('');
  }

  function filteredMenuItems() {
    const query = state.menuSearch.trim().toLowerCase();
    return state.data.items.filter(item => {
      const categoryMatch = state.menuCategory === 'all' || item.categoryId === state.menuCategory;
      const searchMatch = !query || [item.name, item.description, item.ingredients, categoryName(item.categoryId)].join(' ').toLowerCase().includes(query);
      return categoryMatch && searchMatch;
    });
  }

  function renderMenu() {
    const items = filteredMenuItems();
    const grid = $('#menuGrid');
    const empty = $('#menuEmpty');
    grid.innerHTML = items.map(item => `
      <article class="menu-card ${item.available ? '' : 'menu-card-unavailable'}" data-menu-item="${escapeHtml(item.id)}" tabindex="0" role="button" aria-label="Open ${escapeHtml(item.name)}">
        <div class="menu-card-media">
          <div class="menu-card-glow" aria-hidden="true"></div>
          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" loading="lazy" />
        </div>
        <div class="menu-card-copy">
          <span class="menu-card-category">${escapeHtml(categoryName(item.categoryId))}</span>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.description)}</p>
          <div class="menu-card-meta">
            <strong>${formatMoney(item.price)}</strong>
            <span class="menu-card-time"><img src="assets/icons/3d-clock.svg" alt=""/>${escapeHtml(String(item.prep || 20))} min</span>
            <span><img src="assets/icons/3d-flame.svg" alt=""/>${escapeHtml(String(item.calories || 0))} kcal</span>
          </div>
        </div>
      </article>
    `).join('');
    empty.classList.toggle('hidden', items.length > 0);
    requestAnimationFrame(applyMagicEffects);
  }

  function renderDraftUI() {
    const count = draftItemCount();
    $('#draftCount').textContent = count;
    const dock = $('#draftDock');
    if (!state.data.draft?.reservation) {
      dock.classList.add('hidden');
      return;
    }
    dock.classList.remove('hidden');
    const res = state.data.draft.reservation;
    $('#draftDockTitle').textContent = `${res.name || 'Guest'} · ${dateShort.format(combineDateTime(res.date, res.time))} at ${timeFmt.format(combineDateTime(res.date, res.time))}`;
    $('#draftDockMeta').textContent = `${count} ${count === 1 ? 'item' : 'items'} · ${formatMoney(draftTotals().total)}`;
  }

  function updateOrdersCount() {
    $('#ordersNavCount').textContent = state.data.orders.length;
  }

  function renderOrders() {
    const grid = $('#ordersGrid');
    if (!grid) return;
    const query = state.orderSearch.trim().toLowerCase();
    const now = Date.now();
    const orders = [...state.data.orders]
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .filter(order => {
        const status = orderStatus(order, now);
        const statusMatch = state.orderStatus === 'all' || status === state.orderStatus;
        const searchMatch = !query || [order.id, order.reservation?.name, order.reservation?.phone].join(' ').toLowerCase().includes(query);
        return statusMatch && searchMatch;
      });

    grid.innerHTML = orders.map(order => {
      const status = orderStatus(order, now);
      const target = new Date(order.requestedAt);
      const images = order.items.slice(0, 3).map(line => `<img src="${escapeHtml(line.image || itemById(line.itemId)?.image || IMAGES.tomYum)}" alt="" />`).join('');
      const qty = order.items.reduce((sum, line) => sum + Number(line.quantity || 0), 0);
      return `
        <article class="order-card" data-view-order="${escapeHtml(order.id)}">
          <div class="order-card-head">
            <div><div class="order-id">${escapeHtml(order.id)}</div><div class="order-customer">${escapeHtml(order.reservation.name)} · ${escapeHtml(order.reservation.phone)}</div></div>
            <span class="status-chip ${status}" data-status-chip="${escapeHtml(order.id)}">${escapeHtml(status)}</span>
          </div>
          <div class="order-card-body">
            <div>
              <div class="order-time-label" data-clock-label="${escapeHtml(order.id)}">${status === 'pending' ? 'Serving countdown' : status === 'ready' ? 'Ready now' : status === 'cancelled' ? 'Order cancelled' : 'Order completed'}</div>
              <div class="order-clock ${status}" data-order-clock="${escapeHtml(order.id)}">${orderClock(order, now)}</div>
              <div class="order-date">${dateLong.format(target)} · ${timeFmt.format(target)} · ${escapeHtml(String(order.reservation.guests))} guests</div>
            </div>
            <div class="order-food-stack">${images}</div>
          </div>
          <div class="order-card-foot">
            <div><span>${qty} ${qty === 1 ? 'item' : 'items'}</span><span>${formatMoney(order.total)}</span></div>
            <button data-view-order="${escapeHtml(order.id)}">View details →</button>
          </div>
        </article>
      `;
    }).join('');

    $('#ordersEmpty').classList.toggle('hidden', orders.length > 0);
    requestAnimationFrame(applyMagicEffects);
  }

  function routeFromLocation() {
    const rawRoute = location.hash.replace('#', '');
    if (rawRoute.startsWith('detail/')) {
      const itemId = decodeURIComponent(rawRoute.slice('detail/'.length));
      return { route: 'detail', itemId: itemById(itemId) ? itemId : state.data.items.find(item => item.available)?.id };
    }
    return { route: ['home', 'orders', 'about'].includes(rawRoute) ? rawRoute : 'home', itemId: null };
  }

  function setRouteClasses(route) {
    const isDetail = route === 'detail';
    document.documentElement.classList.toggle('detail-route', isDetail);
    document.body.classList.toggle('detail-route', isDetail);
    document.documentElement.dataset.route = route;
  }

  function applyRoute(route, scrollTarget = null) {
    if (route === 'orders') renderOrders();
    if (route === 'detail') renderDetailPage(state.detailItemId);

    state.route = route;
    setRouteClasses(route);
    $$('.view').forEach(view => view.classList.toggle('active', view.dataset.view === route));
    $$('.nav-link').forEach(link => {
      const isMenuScroll = link.dataset.scrollTarget;
      link.classList.toggle('active', link.dataset.route === route && !isMenuScroll);
    });

    if (scrollTarget && $(`#${scrollTarget}`)) {
      const target = $(`#${scrollTarget}`);
      const top = Math.max(0, target.getBoundingClientRect().top + window.scrollY - 18);
      window.scrollTo({ top, left: 0, behavior: 'auto' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }
  }

  function runRouteTransition(update, direction = 'forward', animate = true) {
    const main = $('#appMain');
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    document.documentElement.dataset.navDirection = direction;

    if (!animate || reducedMotion || !main) {
      update();
      return Promise.resolve();
    }

    if (typeof document.startViewTransition === 'function') {
      try {
        const transition = document.startViewTransition(() => update());
        return transition.finished.finally(() => {
          delete document.documentElement.dataset.navDirection;
        });
      } catch (error) {
        console.warn('View transition fallback used.', error);
      }
    }

    main.dataset.transitionDirection = direction;
    main.classList.remove('route-transition-in', 'route-transition-in-active');
    main.classList.add('route-transition-out');

    return new Promise(resolve => {
      window.setTimeout(() => {
        update();
        main.classList.remove('route-transition-out');
        main.classList.add('route-transition-in');
        requestAnimationFrame(() => requestAnimationFrame(() => main.classList.add('route-transition-in-active')));
        window.setTimeout(() => {
          main.classList.remove('route-transition-in', 'route-transition-in-active');
          delete main.dataset.transitionDirection;
          delete document.documentElement.dataset.navDirection;
          resolve();
        }, 460);
      }, 170);
    });
  }

  function updateBrowserHistory(mode, payload, hash) {
    if (mode === 'none') return;
    const method = mode === 'replace' ? 'replaceState' : 'pushState';
    try {
      history[method](payload, '', hash);
      return;
    } catch (error) {
      // Local file URLs can reject History API writes in some browsers.
      // Updating only the hash keeps the standalone build fully navigable.
      try {
        if (mode === 'replace' && typeof location.replace === 'function') location.replace(hash);
        else location.hash = hash;
      } catch (hashError) {
        console.warn('MenuMaster route URL could not be updated.', hashError || error);
      }
    }
  }

  function navigate(route, scrollTarget = null, options = {}) {
    if (!['home', 'detail', 'orders', 'about'].includes(route)) route = 'home';

    const previousRoute = state.route;
    const previousItemId = state.detailItemId;
    if (route === 'detail' && options.itemId) state.detailItemId = options.itemId;

    const sameDestination = previousRoute === route && (route !== 'detail' || previousItemId === state.detailItemId);
    if (sameDestination && !options.force) {
      setSidebarOpen(false);
      if (scrollTarget && $(`#${scrollTarget}`)) {
        $(`#${scrollTarget}`).scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      return;
    }

    const direction = options.direction || (route === 'detail' ? 'forward' : previousRoute === 'detail' ? 'back' : 'forward');
    const hash = route === 'detail' && state.detailItemId ? `#detail/${encodeURIComponent(state.detailItemId)}` : `#${route}`;
    const historyMode = options.historyMode || (options.initial ? 'replace' : 'push');
    const historyPayload = {
      menuMaster: true,
      route,
      itemId: route === 'detail' ? state.detailItemId : null,
      fromRoute: previousRoute,
      scrollTarget,
      canGoBack: historyMode === 'push'
    };

    updateBrowserHistory(historyMode, historyPayload, hash);

    setSidebarOpen(false);
    runRouteTransition(() => applyRoute(route, scrollTarget), direction, options.animate !== false)
      .then(() => {
        refreshReveal();
        requestAnimationFrame(applyMagicEffects);
      });
  }

  function openItemPage(itemId) {
    const item = itemById(itemId);
    if (!item || !item.available) {
      toast('Dish unavailable', 'The admin has temporarily disabled this menu item.', 'error');
      return;
    }
    state.detailItemId = itemId;
    navigate('detail', null, { itemId });
  }

  function startItemFlow(itemId) {
    openItemPage(itemId);
  }

  function startAddFlow(itemId) {
    const item = itemById(itemId);
    if (!item || !item.available) {
      toast('Dish unavailable', 'The admin has temporarily disabled this menu item.', 'error');
      return;
    }
    if (!state.data.draft?.reservation) {
      openBookingModal(itemId);
      return;
    }
    openItemDetail(itemId);
  }

  function renderDetailPage(itemId) {
    const host = $('#itemDetailPage');
    const relatedHost = $('#relatedItems');
    if (!host) return;
    const item = itemById(itemId) || state.data.items.find(entry => entry.available);
    if (!item) return;
    state.detailItemId = item.id;
    const booked = Boolean(state.data.draft?.reservation);
    host.innerHTML = `
      <article class="product-detail-shell reveal visible">
        <section class="product-visual-panel">
          <div class="product-red-ribbon" aria-hidden="true"></div>
          <button class="detail-back detail-back-inside" data-route="home" data-scroll-target="menuSection" data-history-back="true" data-nav-direction="back" type="button" aria-label="Back to menu">← <span>Back to menu</span></button>
          <div class="product-float-chip"><img src="assets/icons/3d-star.svg" alt=""/><span>${escapeHtml(item.badge || 'Fresh today')}</span></div>
          <img class="product-main-image" src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" />
          <div class="product-page-number">${String(state.data.items.findIndex(entry => entry.id === item.id) + 1).padStart(2, '0')}</div>
        </section>
        <section class="product-copy-panel">
          <div class="product-copy-top"><span>${escapeHtml(categoryName(item.categoryId))}</span><strong>${formatMoney(item.price)}</strong></div>
          <h1>${escapeHtml(item.name)}</h1>
          <p class="product-description">${escapeHtml(item.description)}</p>
          <div class="product-info-pills">
            <div><img src="assets/icons/3d-clock.svg" alt=""/><span><strong>${escapeHtml(String(item.prep || 20))} min</strong><small>Preparation</small></span></div>
            <div><img src="assets/icons/3d-flame.svg" alt=""/><span><strong>${escapeHtml(String(item.calories || 0))}</strong><small>Calories</small></span></div>
            <div><img src="assets/icons/3d-star.svg" alt=""/><span><strong>${escapeHtml(String(item.protein || 0))}g</strong><small>Protein</small></span></div>
          </div>
          <div class="product-ingredients"><span>Ingredients</span><p>${escapeHtml(item.ingredients)}</p></div>
          <div class="product-nutrition-row">
            <div><strong>${escapeHtml(String(item.carbs || 0))}g</strong><span>Carbs</span></div>
            <div><strong>${escapeHtml(String(item.fat || 0))}g</strong><span>Fat</span></div>
            <div><strong>${escapeHtml(String(item.protein || 0))}g</strong><span>Protein</span></div>
          </div>
          <div class="product-action-row">
            <button class="product-add-button" data-add-item="${escapeHtml(item.id)}"><img src="assets/icons/3d-bag.svg" alt=""/><span>${booked ? 'Choose quantity' : 'Book table & add'}</span><b>${formatMoney(item.price)}</b></button>
            <button class="product-soft-action" data-route="home" data-scroll-target="menuSection" data-nav-direction="back">Keep exploring</button>
          </div>
          <p class="product-booking-note">${booked ? `Your table is booked for ${escapeHtml(state.data.draft.reservation.date)} at ${escapeHtml(state.data.draft.reservation.time)}.` : 'You can explore freely. Table booking begins only when you add a dish.'}</p>
        </section>
      </article>`;

    const related = state.data.items.filter(entry => entry.available && entry.id !== item.id && (entry.categoryId === item.categoryId || entry.featured)).slice(0, 4);
    if (relatedHost) relatedHost.innerHTML = related.map(entry => `
      <button class="related-dish" data-open-item="${escapeHtml(entry.id)}" type="button">
        <img src="${escapeHtml(entry.image)}" alt="${escapeHtml(entry.name)}" />
        <span><strong>${escapeHtml(entry.name)}</strong><small>${formatMoney(entry.price)} · ${escapeHtml(String(entry.prep || 20))} min</small></span>
        <img class="related-arrow" src="assets/icons/3d-arrow.svg" alt=""/>
      </button>`).join('');
    requestAnimationFrame(applyMagicEffects);
  }

  function openBookingModal(selectedItemId = null) {
    const existing = state.data.draft?.reservation;
    const next = nextBookingDate();
    const values = existing || {
      name: '', phone: '', guests: 2, date: toDateInput(next), time: toTimeInput(next), table: 'Any table', notes: ''
    };
    const selected = selectedItemId ? itemById(selectedItemId) : null;

    showModal({
      id: 'bookingModal',
      title: 'First, book your table.',
      subtitle: 'Your date and serving time are required before food can be added.',
      size: '',
      body: `
        <div class="booking-steps"><span class="active"></span><span></span><span></span></div>
        ${selected ? `<div class="booking-intro"><img src="${escapeHtml(selected.image)}" alt="${escapeHtml(selected.name)}" /><div><span class="kicker">Selected dish</span><h3>${escapeHtml(selected.name)}</h3><p>Complete the table booking and this dish will be added automatically.</p></div></div>` : ''}
        <form id="bookingForm" class="form-grid">
          <div class="form-field"><label for="bookingName">Customer name</label><input id="bookingName" name="name" required maxlength="60" value="${escapeHtml(values.name)}" placeholder="Your full name" /></div>
          <div class="form-field"><label for="bookingPhone">Phone number</label><input id="bookingPhone" name="phone" required maxlength="30" value="${escapeHtml(values.phone)}" placeholder="Phone number" /></div>
          <div class="form-field"><label for="bookingGuests">Guests</label><select id="bookingGuests" name="guests">${Array.from({ length: 12 }, (_, i) => `<option value="${i + 1}" ${Number(values.guests) === i + 1 ? 'selected' : ''}>${i + 1} ${i === 0 ? 'guest' : 'guests'}</option>`).join('')}</select></div>
          <div class="form-field"><label for="bookingTable">Table preference</label><select id="bookingTable" name="table"><option ${values.table === 'Any table' ? 'selected' : ''}>Any table</option><option ${values.table === 'Window table' ? 'selected' : ''}>Window table</option><option ${values.table === 'Quiet corner' ? 'selected' : ''}>Quiet corner</option><option ${values.table === 'Outdoor table' ? 'selected' : ''}>Outdoor table</option></select></div>
          <div class="form-field"><label for="bookingDate">Date</label><input id="bookingDate" name="date" type="date" min="${toDateInput(new Date())}" required value="${escapeHtml(values.date)}" /></div>
          <div class="form-field"><label for="bookingTime">Serving time</label><input id="bookingTime" name="time" type="time" required value="${escapeHtml(values.time)}" /></div>
          <div class="form-field full"><label for="bookingNotes">Special note</label><textarea id="bookingNotes" name="notes" maxlength="240" placeholder="Allergies, birthday setup or table note">${escapeHtml(values.notes || '')}</textarea><small class="form-hint">The order remains pending until this exact date and time.</small><div class="form-error hidden" id="bookingError"></div></div>
        </form>
      `,
      footer: `<span class="form-hint">Step 1 of 3 · Table booking</span><div class="modal-footer-actions"><button class="outline-btn" data-close-modal>Cancel</button><button class="primary-btn" id="saveBookingBtn">Continue to order <span>→</span></button></div>`,
      onMount: () => {
        $('#saveBookingBtn').addEventListener('click', () => $('#bookingForm').requestSubmit());
        $('#bookingForm').addEventListener('submit', event => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const reservation = {
            name: String(form.get('name') || '').trim(),
            phone: String(form.get('phone') || '').trim(),
            guests: Number(form.get('guests') || 1),
            table: String(form.get('table') || 'Any table'),
            date: String(form.get('date') || ''),
            time: String(form.get('time') || ''),
            notes: String(form.get('notes') || '').trim()
          };
          const target = combineDateTime(reservation.date, reservation.time);
          if (!reservation.name || !reservation.phone || Number.isNaN(target.getTime()) || target.getTime() <= Date.now()) {
            const error = $('#bookingError');
            error.textContent = 'Choose a valid future date and time and complete your contact details.';
            error.classList.remove('hidden');
            return;
          }
          if (!state.data.draft) state.data.draft = { reservation, items: [], createdAt: new Date().toISOString() };
          state.data.draft.reservation = reservation;
          if (selectedItemId) addLine(state.data.draft.items, selectedItemId, 1);
          saveData();
          renderDraftUI();
          closeModal();
          openOrderBuilder({ type: 'draft' });
        });
      }
    });
  }

  function openItemDetail(itemId) {
    const item = itemById(itemId);
    if (!item) return;
    let quantity = 1;
    showModal({
      id: 'itemDetailModal',
      title: item.name,
      subtitle: `${categoryName(item.categoryId)} · ${item.prep || 20} minute preparation`,
      size: 'modal-wide',
      bodyClass: 'modal-scroll-no-pad',
      body: `
        <div class="item-detail">
          <div class="item-detail-visual"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" /></div>
          <div class="item-detail-copy">
            <span class="kicker">${escapeHtml(item.badge || 'Fresh today')}</span>
            <h2>${escapeHtml(item.name)}</h2>
            <p>${escapeHtml(item.description)}</p>
            <div class="item-nutrition">
              <div><strong>${escapeHtml(String(item.calories || 0))}</strong><span>Calories</span></div>
              <div><strong>${escapeHtml(String(item.protein || 0))}g</strong><span>Protein</span></div>
              <div><strong>${escapeHtml(String(item.carbs || 0))}g</strong><span>Carbs</span></div>
              <div><strong>${escapeHtml(String(item.fat || 0))}g</strong><span>Fat</span></div>
            </div>
            <div class="ingredient-box"><strong>Ingredients</strong><br />${escapeHtml(item.ingredients)}</div>
            <div class="item-buy-row"><strong>${formatMoney(item.price)}</strong><div class="qty-stepper"><button type="button" id="itemQtyMinus">−</button><span id="itemQtyValue">1</span><button type="button" id="itemQtyPlus">+</button></div></div>
          </div>
        </div>
      `,
      footer: `<span class="form-hint">Table booked for ${escapeHtml(state.data.draft.reservation.date)} at ${escapeHtml(state.data.draft.reservation.time)}</span><div class="modal-footer-actions"><button class="outline-btn" data-close-modal>Keep browsing</button><button class="primary-btn" id="addItemBtn">Add to order</button></div>`,
      onMount: () => {
        const updateQty = () => { $('#itemQtyValue').textContent = quantity; $('#addItemBtn').textContent = `Add ${quantity} · ${formatMoney(item.price * quantity)}`; };
        $('#itemQtyMinus').addEventListener('click', () => { quantity = Math.max(1, quantity - 1); updateQty(); });
        $('#itemQtyPlus').addEventListener('click', () => { quantity = Math.min(20, quantity + 1); updateQty(); });
        $('#addItemBtn').addEventListener('click', () => {
          addLine(state.data.draft.items, itemId, quantity);
          saveData(); renderDraftUI(); closeModal();
          toast('Added to your order', `${quantity} × ${item.name}`);
        });
        updateQty();
      }
    });
  }

  function addLine(lines, itemId, quantity = 1) {
    const existing = lines.find(line => line.itemId === itemId);
    if (existing) existing.quantity = Math.min(99, Number(existing.quantity || 0) + Number(quantity || 1));
    else lines.push({ itemId, quantity: Math.max(1, Number(quantity || 1)) });
  }

  function openOrderBuilder(options = {}) {
    const type = options.type || 'draft';
    if (type === 'draft') {
      if (!state.data.draft?.reservation) {
        openBookingModal();
        return;
      }
      state.builder = { type: 'draft', admin: false, reservation: clone(state.data.draft.reservation), items: clone(state.data.draft.items) };
    } else {
      const order = state.data.orders.find(entry => entry.id === options.orderId);
      if (!order) return;
      if (!options.admin && !canCustomerEdit(order)) {
        toast('Order locked', 'The two-hour customer edit window has ended.', 'error');
        return;
      }
      state.builder = {
        type: 'edit', orderId: order.id, admin: Boolean(options.admin), reservation: clone(order.reservation),
        items: order.items.map(line => ({ itemId: line.itemId, quantity: line.quantity }))
      };
    }
    state.builderSearch = '';
    state.builderEditingReservation = false;

    showModal({
      id: 'orderBuilderModal',
      title: type === 'draft' ? 'Build your table order.' : `Edit ${options.orderId}`,
      subtitle: type === 'draft' ? 'Add everything you want before placing the order.' : options.admin ? 'Admin editing is not limited by the customer lock.' : 'Save your changes before the two-hour edit window closes.',
      size: 'modal-wide',
      bodyClass: 'modal-scroll-no-pad',
      body: `<div id="builderBody"></div>`,
      footer: `<div id="builderFooterTotal"></div><div class="modal-footer-actions"><button class="outline-btn" data-close-modal>Save for later</button><button class="primary-btn" id="submitBuilderBtn"></button></div>`,
      onMount: () => {
        renderBuilder();
        $('#submitBuilderBtn').addEventListener('click', submitBuilder);
      },
      onClose: () => {
        if (state.builder?.type === 'draft') syncBuilderDraft();
        state.builder = null;
      }
    });
  }

  function builderLines() {
    return state.builder?.items || [];
  }

  function syncBuilderDraft() {
    if (!state.builder || state.builder.type !== 'draft') return;
    state.data.draft = {
      reservation: clone(state.builder.reservation),
      items: clone(state.builder.items),
      createdAt: state.data.draft?.createdAt || new Date().toISOString()
    };
    saveData();
    renderDraftUI();
  }

  function renderBuilder() {
    if (!state.builder || !$('#builderBody')) return;
    const query = state.builderSearch.trim().toLowerCase();
    const items = state.data.items.filter(item => item.available && (!query || [item.name, item.description, categoryName(item.categoryId)].join(' ').toLowerCase().includes(query)));
    const res = state.builder.reservation;
    const lines = builderLines();
    const totals = orderTotals(lines);

    $('#builderBody').innerHTML = `
      <div class="builder-layout">
        <div class="builder-menu">
          <div class="builder-title-row"><div><span class="kicker">Step 2 of 3</span><h3>Add menu items</h3></div><label class="menu-search builder-search"><svg viewBox="0 0 24 24"><path d="m21 21-4.5-4.5m2-5.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"/></svg><input id="builderSearch" placeholder="Search menu" value="${escapeHtml(state.builderSearch)}" /></label></div>
          <div class="builder-items">
            ${items.map(item => `<div class="builder-item"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" /><div><strong>${escapeHtml(item.name)}</strong><small>${formatMoney(item.price)}</small></div><button data-builder-add="${escapeHtml(item.id)}">+</button></div>`).join('') || '<div class="builder-empty">No menu items match the search.</div>'}
          </div>
        </div>
        <aside class="builder-summary">
          ${state.builderEditingReservation ? builderReservationForm(res) : `
            <div class="reservation-summary">
              <div class="reservation-summary-head"><div><h4>${escapeHtml(res.name)}'s table</h4><p>${dateLong.format(combineDateTime(res.date, res.time))} · ${timeFmt.format(combineDateTime(res.date, res.time))}</p><p>${escapeHtml(String(res.guests))} guests · ${escapeHtml(res.table)}</p></div><button class="link-btn" id="changeReservationBtn">Change</button></div>
            </div>
          `}
          <div class="builder-title-row"><div><span class="kicker">Current order</span><h3>${lines.reduce((sum, line) => sum + Number(line.quantity || 0), 0)} items</h3></div></div>
          <div class="cart-lines">
            ${lines.length ? lines.map(line => {
              const item = itemById(line.itemId);
              if (!item) return '';
              return `<div class="cart-line"><img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.name)}" /><div><strong>${escapeHtml(item.name)}</strong><small>${formatMoney(item.price * line.quantity)}</small></div><div class="cart-line-actions"><div class="cart-mini-step"><button data-builder-minus="${escapeHtml(item.id)}">−</button><b>${line.quantity}</b><button data-builder-plus="${escapeHtml(item.id)}">+</button></div><button class="remove-line" data-builder-remove="${escapeHtml(item.id)}">Remove</button></div></div>`;
            }).join('') : '<div class="builder-empty">Your order is empty. Add a dish from the menu.</div>'}
          </div>
          <div class="order-totals">
            <div class="order-total-row"><span>Subtotal</span><strong>${formatMoney(totals.subtotal)}</strong></div>
            <div class="order-total-row"><span>Service (${Math.round(Number(state.data.profile.serviceRate || 0) * 100)}%)</span><strong>${formatMoney(totals.service)}</strong></div>
            <div class="order-total-row grand"><span>Total</span><strong>${formatMoney(totals.total)}</strong></div>
          </div>
          <div class="lock-notice"><span>◷</span><span>After placement, the customer can edit or delete this order for exactly two hours. Admin access remains unrestricted.</span></div>
        </aside>
      </div>
    `;

    $('#builderFooterTotal').innerHTML = `<strong>${formatMoney(totals.total)}</strong><small style="display:block;color:var(--muted)">${lines.reduce((sum, line) => sum + Number(line.quantity || 0), 0)} items</small>`;
    $('#submitBuilderBtn').textContent = state.builder.type === 'draft' ? 'Place your order' : 'Save order changes';
    $('#submitBuilderBtn').disabled = lines.length === 0 || state.builderEditingReservation;

    $('#builderSearch')?.addEventListener('input', event => {
      const cursor = event.target.selectionStart;
      state.builderSearch = event.target.value;
      renderBuilder();
      const input = $('#builderSearch');
      input.focus();
      input.setSelectionRange(cursor, cursor);
    });
    $$('[data-builder-add]').forEach(button => button.addEventListener('click', () => {
      addLine(state.builder.items, button.dataset.builderAdd, 1);
      if (state.builder.type === 'draft') syncBuilderDraft();
      renderBuilder();
    }));
    $$('[data-builder-plus]').forEach(button => button.addEventListener('click', () => {
      addLine(state.builder.items, button.dataset.builderPlus, 1);
      if (state.builder.type === 'draft') syncBuilderDraft();
      renderBuilder();
    }));
    $$('[data-builder-minus]').forEach(button => button.addEventListener('click', () => {
      const line = state.builder.items.find(entry => entry.itemId === button.dataset.builderMinus);
      if (line) {
        line.quantity -= 1;
        if (line.quantity <= 0) state.builder.items = state.builder.items.filter(entry => entry.itemId !== line.itemId);
      }
      if (state.builder.type === 'draft') syncBuilderDraft();
      renderBuilder();
    }));
    $$('[data-builder-remove]').forEach(button => button.addEventListener('click', () => {
      state.builder.items = state.builder.items.filter(entry => entry.itemId !== button.dataset.builderRemove);
      if (state.builder.type === 'draft') syncBuilderDraft();
      renderBuilder();
    }));
    $('#changeReservationBtn')?.addEventListener('click', () => {
      state.builderEditingReservation = true;
      renderBuilder();
    });
    $('#cancelReservationEdit')?.addEventListener('click', () => {
      state.builderEditingReservation = false;
      renderBuilder();
    });
    $('#builderReservationForm')?.addEventListener('submit', event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const reservation = {
        ...state.builder.reservation,
        name: String(form.get('name') || '').trim(), phone: String(form.get('phone') || '').trim(),
        guests: Number(form.get('guests') || 1), date: String(form.get('date') || ''), time: String(form.get('time') || ''),
        table: String(form.get('table') || 'Any table'), notes: String(form.get('notes') || '').trim()
      };
      const target = combineDateTime(reservation.date, reservation.time);
      if (!reservation.name || !reservation.phone || Number.isNaN(target.getTime()) || target.getTime() <= Date.now()) {
        $('#builderReservationError').textContent = 'Choose a valid future date and time.';
        $('#builderReservationError').classList.remove('hidden');
        return;
      }
      state.builder.reservation = reservation;
      state.builderEditingReservation = false;
      if (state.builder.type === 'draft') syncBuilderDraft();
      renderBuilder();
    });
  }

  function builderReservationForm(res) {
    return `
      <form id="builderReservationForm" class="reservation-summary form-grid">
        <div class="form-field"><label>Name</label><input name="name" required value="${escapeHtml(res.name)}" /></div>
        <div class="form-field"><label>Phone</label><input name="phone" required value="${escapeHtml(res.phone)}" /></div>
        <div class="form-field"><label>Date</label><input name="date" type="date" min="${toDateInput(new Date())}" required value="${escapeHtml(res.date)}" /></div>
        <div class="form-field"><label>Time</label><input name="time" type="time" required value="${escapeHtml(res.time)}" /></div>
        <div class="form-field"><label>Guests</label><input name="guests" type="number" min="1" max="30" required value="${escapeHtml(String(res.guests))}" /></div>
        <div class="form-field"><label>Table</label><select name="table"><option ${res.table === 'Any table' ? 'selected' : ''}>Any table</option><option ${res.table === 'Window table' ? 'selected' : ''}>Window table</option><option ${res.table === 'Quiet corner' ? 'selected' : ''}>Quiet corner</option><option ${res.table === 'Outdoor table' ? 'selected' : ''}>Outdoor table</option></select></div>
        <div class="form-field full"><label>Note</label><textarea name="notes">${escapeHtml(res.notes || '')}</textarea><div class="form-error hidden" id="builderReservationError"></div></div>
        <div class="form-field full"><div class="modal-footer-actions"><button type="button" class="outline-btn" id="cancelReservationEdit">Cancel</button><button class="primary-btn" type="submit">Save booking</button></div></div>
      </form>
    `;
  }

  function submitBuilder() {
    if (!state.builder || !state.builder.items.length) return;
    const target = combineDateTime(state.builder.reservation.date, state.builder.reservation.time);
    if (Number.isNaN(target.getTime()) || target.getTime() <= Date.now()) {
      toast('Update the serving time', 'The booked date and time must still be in the future.', 'error');
      state.builderEditingReservation = true;
      renderBuilder();
      return;
    }

    const totals = orderTotals(state.builder.items);
    if (state.builder.type === 'draft') {
      const number = String(Date.now()).slice(-6);
      const order = {
        id: `MM-${number}`,
        createdAt: new Date().toISOString(),
        requestedAt: target.toISOString(),
        reservation: clone(state.builder.reservation),
        items: snapshotLines(state.builder.items),
        ...totals,
        statusOverride: 'auto'
      };
      state.data.orders.push(order);
      state.data.draft = null;
      saveData();
      renderAll();
      state.builder = null;
      closeModal(false);
      toast('Order placed', `${order.id} is now pending until ${timeFmt.format(target)}.`);
      navigate('orders');
      setTimeout(() => openOrderDetails(order.id), 450);
      return;
    }

    const order = state.data.orders.find(entry => entry.id === state.builder.orderId);
    if (!order) return;
    if (!state.builder.admin && !canCustomerEdit(order)) {
      toast('Order locked', 'The customer edit window ended while this form was open.', 'error');
      closeModal();
      return;
    }
    order.reservation = clone(state.builder.reservation);
    order.requestedAt = target.toISOString();
    order.items = snapshotLines(state.builder.items);
    order.subtotal = totals.subtotal;
    order.service = totals.service;
    order.total = totals.total;
    order.updatedAt = new Date().toISOString();
    saveData();
    renderOrders();
    if ($('#adminShell').classList.contains('open')) renderAdmin();
    closeModal();
    toast('Order updated', `${order.id} changes were saved locally.`);
  }

  function filteredOrdersForAdmin() {
    return [...state.data.orders].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function openOrderDetails(orderId, admin = false) {
    const order = state.data.orders.find(entry => entry.id === orderId);
    if (!order) return;
    const now = Date.now();
    const status = orderStatus(order, now);
    const editable = admin || canCustomerEdit(order, now);
    const target = new Date(order.requestedAt);

    showModal({
      id: 'orderDetailsModal',
      title: order.id,
      subtitle: `${order.reservation.name} · ${dateLong.format(target)} at ${timeFmt.format(target)}`,
      size: '',
      body: `
        <div class="order-detail-hero">
          <div class="order-countdown-panel">
            <small data-clock-label="${escapeHtml(order.id)}">${status === 'pending' ? 'Serving countdown' : status === 'ready' ? 'Ready now' : status === 'cancelled' ? 'Cancelled' : 'Completed'}</small>
            <strong data-order-clock="${escapeHtml(order.id)}">${orderClock(order, now)}</strong>
            <span class="status-chip ${status}" data-status-chip="${escapeHtml(order.id)}">${escapeHtml(status)}</span>
          </div>
          <div class="order-booking-panel">
            <h3>Table booking</h3>
            <div class="detail-info-grid">
              <div><small>Date</small><strong>${dateShort.format(target)}</strong></div>
              <div><small>Time</small><strong>${timeFmt.format(target)}</strong></div>
              <div><small>Guests</small><strong>${escapeHtml(String(order.reservation.guests))}</strong></div>
              <div><small>Table</small><strong>${escapeHtml(order.reservation.table)}</strong></div>
            </div>
          </div>
        </div>
        <div class="order-detail-lines">
          ${order.items.map(line => `<div class="order-detail-line"><img src="${escapeHtml(line.image || itemById(line.itemId)?.image || IMAGES.tomYum)}" alt="${escapeHtml(line.name)}" /><div><strong>${escapeHtml(line.name)}</strong><small>${line.quantity} × ${formatMoney(line.price)}</small></div><strong>${formatMoney(line.quantity * line.price)}</strong></div>`).join('')}
        </div>
        <div class="order-totals">
          <div class="order-total-row"><span>Subtotal</span><strong>${formatMoney(order.subtotal)}</strong></div>
          <div class="order-total-row"><span>Service</span><strong>${formatMoney(order.service)}</strong></div>
          <div class="order-total-row grand"><span>Total</span><strong>${formatMoney(order.total)}</strong></div>
        </div>
        ${order.reservation.notes ? `<div class="lock-notice"><span>✎</span><span>${escapeHtml(order.reservation.notes)}</span></div>` : ''}
        <div class="edit-lock-panel"><div><strong>${admin ? 'Admin control' : editable ? 'Customer changes are open' : 'Customer order is locked'}</strong><small>${admin ? 'Admin can edit, delete or override status at any time.' : editable ? 'Edit or delete until the two-hour window reaches zero.' : 'The two-hour edit and delete window has ended.'}</small></div><strong class="edit-lock-countdown" data-order-lock="${escapeHtml(order.id)}">${admin ? 'UNLOCKED' : editable ? formatDuration(editLockAt(order) - now) : 'LOCKED'}</strong></div>
      `,
      footer: `<span class="form-hint">Placed ${dateLong.format(new Date(order.createdAt))} at ${timeFmt.format(new Date(order.createdAt))}</span><div class="modal-footer-actions">${editable ? `<button class="danger-btn" id="deleteOrderBtn">Delete</button><button class="primary-btn" id="editOrderBtn">Edit order</button>` : `<button class="outline-btn" data-close-modal>Close</button>`}</div>`,
      onMount: () => {
        $('#editOrderBtn')?.addEventListener('click', () => { closeModal(); openOrderBuilder({ type: 'edit', orderId, admin }); });
        $('#deleteOrderBtn')?.addEventListener('click', () => {
          closeModal();
          openConfirm({
            title: `Delete ${order.id}?`,
            message: admin ? 'This permanently removes the order from local storage.' : 'This action is allowed only during the two-hour edit window and cannot be undone.',
            confirmText: 'Delete order',
            onConfirm: () => deleteOrder(order.id, admin)
          });
        });
      }
    });
  }

  function deleteOrder(orderId, admin = false) {
    const order = state.data.orders.find(entry => entry.id === orderId);
    if (!order) return;
    if (!admin && !canCustomerEdit(order)) {
      toast('Order locked', 'This order can no longer be deleted by the customer.', 'error');
      return;
    }
    state.data.orders = state.data.orders.filter(entry => entry.id !== orderId);
    saveData(); renderOrders(); updateOrdersCount();
    if ($('#adminShell').classList.contains('open')) renderAdmin();
    toast('Order deleted', `${orderId} was removed from local storage.`);
  }

  function updateDynamicTimes() {
    const now = Date.now();
    $$('[data-order-clock]').forEach(node => {
      const order = state.data.orders.find(entry => entry.id === node.dataset.orderClock);
      if (!order) return;
      const status = orderStatus(order, now);
      node.textContent = orderClock(order, now);
      node.className = node.className.replace(/\b(pending|ready|completed|cancelled)\b/g, '').trim() + ` ${status}`;
      $$(`[data-status-chip="${cssEscape(order.id)}"]`).forEach(chip => {
        chip.textContent = status;
        chip.className = `status-chip ${status}`;
      });
      $$(`[data-clock-label="${cssEscape(order.id)}"]`).forEach(label => {
        label.textContent = status === 'pending' ? 'Serving countdown' : status === 'ready' ? 'Ready now' : status === 'cancelled' ? 'Order cancelled' : 'Order completed';
      });
    });
    $$('[data-order-lock]').forEach(node => {
      const order = state.data.orders.find(entry => entry.id === node.dataset.orderLock);
      if (!order) return;
      node.textContent = canCustomerEdit(order, now) ? formatDuration(editLockAt(order) - now) : 'LOCKED';
    });
  }

  function cssEscape(value) {
    return window.CSS?.escape ? CSS.escape(value) : String(value).replace(/(["'\\])/g, '\\$1');
  }

  function showModal({ id = 'appModal', title = '', subtitle = '', size = '', body = '', footer = '', bodyClass = '', onMount = null, onClose = null }) {
    closeModal(false);
    state.modalCleanup = onClose;
    $('#modalHost').innerHTML = `
      <div class="modal-layer" id="${escapeHtml(id)}" role="presentation">
        <div class="modal-backdrop" data-close-modal></div>
        <section class="modal-panel ${escapeHtml(size)}" role="dialog" aria-modal="true" aria-label="${escapeHtml(title)}">
          <header class="modal-header"><div><h2>${escapeHtml(title)}</h2>${subtitle ? `<p>${escapeHtml(subtitle)}</p>` : ''}</div><button class="modal-close" data-close-modal aria-label="Close dialog">×</button></header>
          <div class="modal-scroll ${escapeHtml(bodyClass)}">${body}</div>
          ${footer ? `<footer class="modal-footer">${footer}</footer>` : ''}
        </section>
      </div>
    `;
    document.body.classList.add('modal-open');
    $$('[data-close-modal]', $('#modalHost')).forEach(button => button.addEventListener('click', () => closeModal()));
    const panel = $('.modal-panel', $('#modalHost'));
    panel?.focus?.();
    onMount?.();
  }

  function closeModal(runCleanup = true) {
    if (!$('#modalHost').innerHTML) return;
    const cleanup = state.modalCleanup;
    state.modalCleanup = null;
    $('#modalHost').innerHTML = '';
    document.body.classList.remove('modal-open');
    if (runCleanup) cleanup?.();
  }

  function openConfirm({ title, message, confirmText = 'Confirm', onConfirm }) {
    showModal({
      id: 'confirmModal', title: '', subtitle: '', size: 'modal-small',
      body: `<div class="confirm-copy"><div class="confirm-icon">!</div><h2>${escapeHtml(title)}</h2><p>${escapeHtml(message)}</p></div>`,
      footer: `<div class="modal-footer-actions" style="width:100%"><button class="outline-btn" data-close-modal style="flex:1">Cancel</button><button class="danger-btn" id="confirmActionBtn" style="flex:1">${escapeHtml(confirmText)}</button></div>`,
      onMount: () => $('#confirmActionBtn').addEventListener('click', () => { closeModal(); onConfirm?.(); })
    });
  }

  function openAdmin() {
    closeModal();
    $('#adminShell').classList.add('open');
    $('#adminShell').setAttribute('aria-hidden', 'false');
    document.body.classList.add('admin-open');
    state.adminTab = 'overview';
    renderAdmin();
  }

  function closeAdmin() {
    closeModal();
    $('#adminShell').classList.remove('open');
    $('#adminShell').setAttribute('aria-hidden', 'true');
    document.body.classList.remove('admin-open');
    renderAll();
  }

  function renderAdmin() {
    $$('#adminTabs button').forEach(button => button.classList.toggle('active', button.dataset.adminTab === state.adminTab));
    const titles = {
      overview: ['Dashboard', 'Overview'], menu: ['Restaurant management', 'Menu items'], orders: ['Live operations', 'Orders'],
      profile: ['Restaurant setup', 'Profile & hours'], data: ['Local storage', 'Data & backup']
    };
    $('#adminEyebrow').textContent = titles[state.adminTab][0];
    $('#adminTitle').textContent = titles[state.adminTab][1];
    if (state.adminTab === 'overview') renderAdminOverview();
    if (state.adminTab === 'menu') renderAdminMenu();
    if (state.adminTab === 'orders') renderAdminOrders();
    if (state.adminTab === 'profile') renderAdminProfile();
    if (state.adminTab === 'data') renderAdminData();
  }

  function renderAdminOverview() {
    const now = Date.now();
    const pending = state.data.orders.filter(order => orderStatus(order, now) === 'pending').length;
    const ready = state.data.orders.filter(order => orderStatus(order, now) === 'ready').length;
    const completed = state.data.orders.filter(order => orderStatus(order, now) === 'completed').length;
    const revenue = state.data.orders.filter(order => orderStatus(order, now) !== 'cancelled').reduce((sum, order) => sum + Number(order.total || 0), 0);
    const recent = filteredOrdersForAdmin().slice(0, 5);
    $('#adminContent').innerHTML = `
      <div class="admin-stats">
        ${adminStat('Total orders', state.data.orders.length, 'Stored locally')}
        ${adminStat('Pending', pending, 'Waiting for booked time')}
        ${adminStat('Ready now', ready, 'Inside the one-hour ready window')}
        ${adminStat('Order value', formatMoney(revenue), `${completed} completed`)}
      </div>
      <div class="admin-grid">
        <section class="admin-card"><div class="admin-card-head"><div><h3>Recent orders</h3><p>Automatic status and countdown overview.</p></div><button class="outline-btn" data-admin-jump="orders">Open all</button></div><div class="admin-list">${recent.length ? recent.map(order => {
          const status = orderStatus(order, now);
          return `<div class="admin-list-row"><div><strong>${escapeHtml(order.id)} · ${escapeHtml(order.reservation.name)}</strong><small>${dateShort.format(new Date(order.requestedAt))} at ${timeFmt.format(new Date(order.requestedAt))}</small></div><span class="status-chip ${status}">${status}</span></div>`;
        }).join('') : '<div class="builder-empty">No orders have been placed yet.</div>'}</div></section>
        <section class="admin-card"><div class="admin-card-head"><div><h3>Menu health</h3><p>Availability and pricing snapshot.</p></div></div><div class="admin-list">
          <div class="admin-list-row"><div><strong>${state.data.items.length} menu items</strong><small>${state.data.items.filter(item => item.available).length} currently available</small></div><span>◫</span></div>
          <div class="admin-list-row"><div><strong>${state.data.categories.length} categories</strong><small>Used by customer filters</small></div><span>⌗</span></div>
          <div class="admin-list-row"><div><strong>${state.data.draft ? 'Active customer draft' : 'No active draft'}</strong><small>${state.data.draft ? `${draftItemCount()} items waiting` : 'Customer basket is clear'}</small></div><span>◷</span></div>
        </div></section>
      </div>
    `;
    $$('[data-admin-jump]').forEach(button => button.addEventListener('click', () => { state.adminTab = button.dataset.adminJump; renderAdmin(); }));
  }

  function adminStat(label, value, note) {
    return `<div class="admin-stat"><span>${escapeHtml(label)}</span><strong>${escapeHtml(String(value))}</strong><small>${escapeHtml(note)}</small></div>`;
  }

  function renderAdminMenu() {
    const query = state.adminMenuSearch.trim().toLowerCase();
    const items = state.data.items.filter(item => !query || [item.name, categoryName(item.categoryId), item.description].join(' ').toLowerCase().includes(query));
    $('#adminContent').innerHTML = `
      <div class="admin-toolbar"><label class="menu-search"><svg viewBox="0 0 24 24"><path d="m21 21-4.5-4.5m2-5.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 0 1 15 0Z"/></svg><input id="adminMenuSearch" placeholder="Search menu items" value="${escapeHtml(state.adminMenuSearch)}" /></label><button class="primary-btn" id="addAdminItem">+ Add menu item</button></div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Menu item</th><th>Category</th><th>Price</th><th>Prep</th><th>Availability</th><th>Actions</th></tr></thead><tbody>${items.map(item => `
        <tr><td><div class="admin-food-cell"><img src="${escapeHtml(item.image)}" alt="" /><div><strong>${escapeHtml(item.name)}</strong><small>${escapeHtml(item.badge || '')}</small></div></div></td><td>${escapeHtml(categoryName(item.categoryId))}</td><td>${formatMoney(item.price)}</td><td>${escapeHtml(String(item.prep || 0))} min</td><td><label class="toggle-row"><span class="switch"><input type="checkbox" data-toggle-item="${escapeHtml(item.id)}" ${item.available ? 'checked' : ''} /><span></span></span><small>${item.available ? 'Available' : 'Hidden'}</small></label></td><td><div class="admin-actions"><button data-edit-admin-item="${escapeHtml(item.id)}">Edit</button><button class="delete" data-delete-admin-item="${escapeHtml(item.id)}">Delete</button></div></td></tr>
      `).join('')}</tbody></table></div>
    `;
    $('#adminMenuSearch').addEventListener('input', event => { state.adminMenuSearch = event.target.value; renderAdminMenu(); });
    $('#addAdminItem').addEventListener('click', () => openAdminItemEditor());
    $$('[data-toggle-item]').forEach(input => input.addEventListener('change', () => {
      const item = itemById(input.dataset.toggleItem); item.available = input.checked; saveData(); renderAdminMenu(); toast(item.name, input.checked ? 'Now available to customers.' : 'Hidden from customer ordering.');
    }));
    $$('[data-edit-admin-item]').forEach(button => button.addEventListener('click', () => openAdminItemEditor(button.dataset.editAdminItem)));
    $$('[data-delete-admin-item]').forEach(button => button.addEventListener('click', () => {
      const item = itemById(button.dataset.deleteAdminItem);
      openConfirm({ title: `Delete ${item.name}?`, message: 'Existing order snapshots remain, but this dish will be removed from the live menu.', confirmText: 'Delete item', onConfirm: () => {
        state.data.items = state.data.items.filter(entry => entry.id !== item.id);
        if (state.data.draft) state.data.draft.items = state.data.draft.items.filter(line => line.itemId !== item.id);
        saveData(); renderAdminMenu(); toast('Menu item deleted', item.name);
      }});
    }));
  }

  function openAdminItemEditor(itemId = null) {
    const existing = itemId ? itemById(itemId) : null;
    const item = existing || {
      name: '', categoryId: state.data.categories[0]?.id || 'mains', price: 0, description: '', ingredients: '', image: IMAGE_OPTIONS[0], badge: 'Fresh today', prep: 20,
      calories: 0, protein: 0, carbs: 0, fat: 0, featured: false, available: true
    };
    let selectedImage = item.image;

    showModal({
      id: 'adminItemModal', title: existing ? 'Edit menu item' : 'Add menu item', subtitle: 'This editor always opens above the admin page and stays inside the viewport.', size: '',
      body: `
        <form id="adminItemForm" class="form-grid">
          <div class="form-field"><label>Name</label><input name="name" required value="${escapeHtml(item.name)}" /></div>
          <div class="form-field"><label>Category</label><select name="categoryId">${state.data.categories.map(category => `<option value="${escapeHtml(category.id)}" ${category.id === item.categoryId ? 'selected' : ''}>${escapeHtml(category.name)}</option>`).join('')}</select></div>
          <div class="form-field"><label>Price</label><input name="price" type="number" min="0" step="0.01" required value="${escapeHtml(String(item.price))}" /></div>
          <div class="form-field"><label>Prep minutes</label><input name="prep" type="number" min="0" required value="${escapeHtml(String(item.prep || 0))}" /></div>
          <div class="form-field full"><label>Description</label><textarea name="description" required>${escapeHtml(item.description)}</textarea></div>
          <div class="form-field full"><label>Ingredients</label><textarea name="ingredients" required>${escapeHtml(item.ingredients)}</textarea></div>
          <div class="form-field"><label>Badge</label><input name="badge" value="${escapeHtml(item.badge || '')}" /></div>
          <div class="form-field"><label>Image URL or data URL</label><input name="imageUrl" id="adminImageUrl" value="${escapeHtml(item.image)}" /></div>
          <div class="form-field full"><label>Bundled transparent food images</label><div class="image-picker">${IMAGE_OPTIONS.map(image => `<button type="button" class="image-choice ${image === selectedImage ? 'active' : ''}" data-image-choice="${escapeHtml(image)}"><img src="${escapeHtml(image)}" alt="Food image option" /></button>`).join('')}</div></div>
          <div class="form-field"><label>Calories</label><input name="calories" type="number" min="0" value="${escapeHtml(String(item.calories || 0))}" /></div>
          <div class="form-field"><label>Protein (g)</label><input name="protein" type="number" min="0" value="${escapeHtml(String(item.protein || 0))}" /></div>
          <div class="form-field"><label>Carbs (g)</label><input name="carbs" type="number" min="0" value="${escapeHtml(String(item.carbs || 0))}" /></div>
          <div class="form-field"><label>Fat (g)</label><input name="fat" type="number" min="0" value="${escapeHtml(String(item.fat || 0))}" /></div>
          <div class="form-field full"><label class="toggle-row"><span class="switch"><input name="available" type="checkbox" ${item.available ? 'checked' : ''} /><span></span></span>Available to customers</label></div>
          <div class="form-field full"><label class="toggle-row"><span class="switch"><input name="featured" type="checkbox" ${item.featured ? 'checked' : ''} /><span></span></span>Use as featured hero dish</label></div>
        </form>
      `,
      footer: `<span class="form-hint">Saved instantly to browser local storage.</span><div class="modal-footer-actions"><button class="outline-btn" data-close-modal>Cancel</button><button class="primary-btn" id="saveAdminItem">Save menu item</button></div>`,
      onMount: () => {
        $$('.image-choice').forEach(button => button.addEventListener('click', () => {
          selectedImage = button.dataset.imageChoice;
          $('#adminImageUrl').value = selectedImage;
          $$('.image-choice').forEach(choice => choice.classList.toggle('active', choice === button));
        }));
        $('#saveAdminItem').addEventListener('click', () => $('#adminItemForm').requestSubmit());
        $('#adminItemForm').addEventListener('submit', event => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const data = {
            id: existing?.id || slugify(form.get('name')) + '-' + Math.random().toString(36).slice(2, 5),
            name: String(form.get('name') || '').trim(), categoryId: String(form.get('categoryId') || ''),
            price: Number(form.get('price') || 0), prep: Number(form.get('prep') || 0),
            description: String(form.get('description') || '').trim(), ingredients: String(form.get('ingredients') || '').trim(),
            badge: String(form.get('badge') || '').trim(), image: String(form.get('imageUrl') || selectedImage || IMAGE_OPTIONS[0]).trim(),
            calories: Number(form.get('calories') || 0), protein: Number(form.get('protein') || 0), carbs: Number(form.get('carbs') || 0), fat: Number(form.get('fat') || 0),
            available: form.get('available') === 'on', featured: form.get('featured') === 'on'
          };
          if (data.featured) state.data.items.forEach(entry => { if (entry.id !== data.id) entry.featured = false; });
          if (existing) Object.assign(existing, data); else state.data.items.push(data);
          saveData(); renderProfile(); renderMenu(); closeModal(); renderAdminMenu(); toast('Menu item saved', data.name);
        });
      }
    });
  }

  function renderAdminOrders() {
    const orders = filteredOrdersForAdmin();
    $('#adminContent').innerHTML = `
      <div class="admin-toolbar"><div><strong>${orders.length} total orders</strong><small style="display:block;color:var(--muted)">Auto status uses booked time, then completes one hour later.</small></div></div>
      <div class="admin-table-wrap"><table class="admin-table"><thead><tr><th>Order</th><th>Table time</th><th>Total</th><th>Status control</th><th>Customer lock</th><th>Actions</th></tr></thead><tbody>${orders.map(order => {
        const status = orderStatus(order);
        return `<tr><td><strong>${escapeHtml(order.id)}</strong><small style="display:block;color:var(--muted)">${escapeHtml(order.reservation.name)} · ${escapeHtml(order.reservation.phone)}</small></td><td>${dateShort.format(new Date(order.requestedAt))}<small style="display:block;color:var(--muted)">${timeFmt.format(new Date(order.requestedAt))} · ${escapeHtml(String(order.reservation.guests))} guests</small></td><td>${formatMoney(order.total)}</td><td><select class="admin-status-select" data-admin-order-status="${escapeHtml(order.id)}"><option value="auto" ${(order.statusOverride || 'auto') === 'auto' ? 'selected' : ''}>Auto (${status})</option><option value="pending" ${order.statusOverride === 'pending' ? 'selected' : ''}>Pending</option><option value="ready" ${order.statusOverride === 'ready' ? 'selected' : ''}>Ready</option><option value="completed" ${order.statusOverride === 'completed' ? 'selected' : ''}>Completed</option><option value="cancelled" ${order.statusOverride === 'cancelled' ? 'selected' : ''}>Cancelled</option></select></td><td><span class="status-chip ${canCustomerEdit(order) ? 'ready' : 'completed'}">${canCustomerEdit(order) ? 'open' : 'locked'}</span></td><td><div class="admin-actions"><button data-admin-view-order="${escapeHtml(order.id)}">View</button><button data-admin-edit-order="${escapeHtml(order.id)}">Edit</button><button class="delete" data-admin-delete-order="${escapeHtml(order.id)}">Delete</button></div></td></tr>`;
      }).join('')}</tbody></table></div>
      ${orders.length ? '' : '<div class="builder-empty">No customer orders yet.</div>'}
    `;
    $$('[data-admin-order-status]').forEach(select => select.addEventListener('change', () => {
      const order = state.data.orders.find(entry => entry.id === select.dataset.adminOrderStatus);
      order.statusOverride = select.value;
      saveData(); renderAdminOrders(); renderOrders(); toast('Order status updated', `${order.id} uses ${select.value === 'auto' ? 'automatic timing' : select.value}.`);
    }));
    $$('[data-admin-view-order]').forEach(button => button.addEventListener('click', () => openOrderDetails(button.dataset.adminViewOrder, true)));
    $$('[data-admin-edit-order]').forEach(button => button.addEventListener('click', () => openOrderBuilder({ type: 'edit', orderId: button.dataset.adminEditOrder, admin: true })));
    $$('[data-admin-delete-order]').forEach(button => button.addEventListener('click', () => {
      const id = button.dataset.adminDeleteOrder;
      openConfirm({ title: `Delete ${id}?`, message: 'Admin deletion permanently removes this order from local storage.', confirmText: 'Delete order', onConfirm: () => deleteOrder(id, true) });
    }));
  }

  function renderAdminProfile() {
    const p = state.data.profile;
    $('#adminContent').innerHTML = `
      <form id="adminProfileForm" class="admin-form-card form-grid">
        <div class="form-field"><label>Restaurant name</label><input name="name" required value="${escapeHtml(p.name)}" /></div>
        <div class="form-field"><label>Tagline</label><input name="tagline" required value="${escapeHtml(p.tagline)}" /></div>
        <div class="form-field full"><label>Home description</label><textarea name="description">${escapeHtml(p.description)}</textarea></div>
        <div class="form-field"><label>Phone</label><input name="phone" value="${escapeHtml(p.phone)}" /></div>
        <div class="form-field"><label>Email</label><input name="email" type="email" value="${escapeHtml(p.email)}" /></div>
        <div class="form-field full"><label>Address</label><input name="address" value="${escapeHtml(p.address)}" /></div>
        <div class="form-field full"><label>Story title</label><input name="storyTitle" value="${escapeHtml(p.storyTitle)}" /></div>
        <div class="form-field full"><label>Story text</label><textarea name="storyText">${escapeHtml(p.storyText)}</textarea></div>
        <div class="form-field"><label>Service rate (%)</label><input name="serviceRate" type="number" min="0" max="100" step="0.1" value="${escapeHtml(String(Number(p.serviceRate || 0) * 100))}" /></div>
        <div class="form-field"></div>
        ${Object.entries(state.data.hours).map(([day, hours]) => `<div class="form-field"><label>${escapeHtml(day)}</label><input name="hour_${escapeHtml(day)}" value="${escapeHtml(hours)}" /></div>`).join('')}
        <div class="form-field full"><button class="primary-btn" type="submit">Save restaurant profile</button></div>
      </form>
    `;
    $('#adminProfileForm').addEventListener('submit', event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      state.data.profile = {
        ...state.data.profile,
        name: String(form.get('name') || '').trim(), tagline: String(form.get('tagline') || '').trim(), description: String(form.get('description') || '').trim(),
        phone: String(form.get('phone') || '').trim(), email: String(form.get('email') || '').trim(), address: String(form.get('address') || '').trim(),
        storyTitle: String(form.get('storyTitle') || '').trim(), storyText: String(form.get('storyText') || '').trim(),
        serviceRate: Math.max(0, Number(form.get('serviceRate') || 0) / 100)
      };
      Object.keys(state.data.hours).forEach(day => { state.data.hours[day] = String(form.get(`hour_${day}`) || '').trim(); });
      saveData(); renderProfile(); updateOpenStatus(); toast('Restaurant profile saved', 'Public content and service settings were updated.');
    });
  }

  function renderAdminData() {
    $('#adminContent').innerHTML = `
      <div class="data-actions">
        <section class="data-action-card"><h3>Export backup</h3><p>Download all menu items, orders, draft data and restaurant settings as one JSON file.</p><button class="primary-btn" id="exportDataBtn">Export JSON</button></section>
        <section class="data-action-card"><h3>Import backup</h3><p>Restore a previously exported MenuMaster JSON file into this browser.</p><button class="outline-btn" id="importDataBtn">Choose JSON file</button></section>
        <section class="data-action-card"><h3>Reset demo</h3><p>Delete every local change and restore the original menu, profile and empty order history.</p><button class="danger-btn" id="resetDataBtn">Reset all data</button></section>
      </div>
      <div class="admin-card" style="margin-top:18px"><div class="admin-card-head"><div><h3>Storage summary</h3><p>Current information saved in localStorage.</p></div></div><div class="admin-list"><div class="admin-list-row"><strong>Menu items</strong><span>${state.data.items.length}</span></div><div class="admin-list-row"><strong>Orders</strong><span>${state.data.orders.length}</span></div><div class="admin-list-row"><strong>Active draft</strong><span>${state.data.draft ? 'Yes' : 'No'}</span></div><div class="admin-list-row"><strong>Schema version</strong><span>${state.data.version}</span></div></div></div>
    `;
    $('#exportDataBtn').addEventListener('click', exportData);
    $('#importDataBtn').addEventListener('click', () => $('#importDataInput').click());
    $('#resetDataBtn').addEventListener('click', () => openConfirm({ title: 'Reset MenuMaster?', message: 'All saved menu changes, orders and settings in this browser will be deleted.', confirmText: 'Reset everything', onConfirm: () => {
      state.data = clone(defaultData); saveData(); renderAll(); renderAdminData(); toast('MenuMaster reset', 'Original demo data has been restored.');
    }}));
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `menumaster-backup-${toDateInput(new Date())}.json`;
    anchor.click();
    URL.revokeObjectURL(url);
    toast('Backup exported', 'The JSON file contains all local MenuMaster data.');
  }

  function importData(event) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        state.data = mergeData(JSON.parse(reader.result));
        saveData(); renderAll(); renderAdmin(); toast('Backup imported', 'MenuMaster data was restored successfully.');
      } catch {
        toast('Import failed', 'The selected file is not a valid MenuMaster backup.', 'error');
      }
    };
    reader.readAsText(file);
  }


  function setSidebarOpen(open, remember = true) {
    const nav = $('#mainNav');
    const shell = $('#siteHeader');
    const button = $('#mobileMenuBtn');
    if (!nav || !shell || !button) return;
    nav.classList.toggle('open', open);
    shell.classList.toggle('nav-open', open);
    button.classList.toggle('active', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close side menu' : 'Open side menu');
    if (remember) { try { localStorage.setItem('menumaster_sidebar_open', String(open)); } catch {} }
  }

  function initLineSidebar() {
    const list = $('#mainNav');
    if (!list) return;
    const items = $$('.line-sidebar__item', list);
    const targets = new Array(items.length).fill(0);
    const current = new Array(items.length).fill(0);
    let raf = null;
    let last = performance.now();
    const smoothing = 460;

    const frame = now => {
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      const k = 1 - Math.exp(-dt / (smoothing / 1000));
      let moving = false;
      items.forEach((item, index) => {
        const active = item.classList.contains('active') ? 1 : 0;
        const target = Math.max(targets[index], active);
        const next = current[index] + (target - current[index]) * k;
        current[index] = Math.abs(target - next) < .0015 ? target : next;
        item.style.setProperty('--effect', current[index].toFixed(4));
        if (Math.abs(target - current[index]) >= .0015) moving = true;
      });
      raf = moving ? requestAnimationFrame(frame) : null;
    };
    const start = () => {
      if (raf !== null) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    list.addEventListener('pointermove', event => {
      const rect = list.getBoundingClientRect();
      const pointerY = event.clientY - rect.top;
      items.forEach((item, index) => {
        const center = item.offsetTop + item.offsetHeight / 2;
        targets[index] = Math.max(0, 1 - Math.abs(pointerY - center) / 110);
      });
      start();
    });
    list.addEventListener('pointerleave', () => {
      targets.fill(0);
      start();
    });
    start();
  }

  function initHeroCarousel() {
    const carousel = $('#heroCarousel');
    if (!carousel || carousel.dataset.ready === 'true') return;
    carousel.dataset.ready = 'true';
    const slides = $$('.carousel-slide', carousel);
    const dots = $$('[data-carousel-dot]', carousel);
    const prev = $('.carousel-prev', carousel);
    const next = $('.carousel-next', carousel);
    let index = 0;
    let hover = false;
    let timer = null;

    const setSlide = nextIndex => {
      const previousIndex = index;
      index = (nextIndex + slides.length) % slides.length;
      slides.forEach((slide, i) => {
        slide.classList.toggle('active', i === index);
        slide.classList.toggle('leaving', i === previousIndex && i !== index);
        slide.setAttribute('aria-hidden', i === index ? 'false' : 'true');
      });
      dots.forEach((dot, i) => dot.classList.toggle('active', i === index));
      window.setTimeout(() => slides.forEach(slide => slide.classList.remove('leaving')), 900);
    };

    const restart = () => {
      clearInterval(timer);
      timer = setInterval(() => { if (!hover) setSlide(index + 1); }, 3600);
    };
    prev?.addEventListener('click', () => { setSlide(index - 1); restart(); });
    next?.addEventListener('click', () => { setSlide(index + 1); restart(); });
    dots.forEach(dot => dot.addEventListener('click', () => { setSlide(Number(dot.dataset.carouselDot)); restart(); }));
    carousel.addEventListener('mouseenter', () => { hover = true; });
    carousel.addEventListener('mouseleave', () => { hover = false; });
    carousel.addEventListener('wheel', event => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) event.preventDefault();
    }, { passive: false });
    setSlide(0);
    restart();
  }

  function spawnMagicParticles(element, x, y) {
    const count = element.matches('button') ? 5 : 12;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement('span');
      particle.className = 'magic-particle';
      particle.style.left = `${x}px`;
      particle.style.top = `${y}px`;
      particle.style.setProperty('--tx', `${(Math.random() - .5) * 110}px`);
      particle.style.setProperty('--ty', `${(Math.random() - .5) * 110}px`);
      element.appendChild(particle);
      setTimeout(() => particle.remove(), 1600);
    }
  }

  function bindMagicSurface(element) {
    if (!element || element.dataset.magicBound === 'true') return;
    element.dataset.magicBound = 'true';
    element.classList.add('magic-surface');
    let particleTick = 0;
    element.addEventListener('pointermove', event => {
      if (window.innerWidth <= 768) return;
      const rect = element.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      element.style.setProperty('--glow-x', `${(x / rect.width) * 100}%`);
      element.style.setProperty('--glow-y', `${(y / rect.height) * 100}%`);
      element.style.setProperty('--glow-intensity', '1');
      const rx = ((y - rect.height / 2) / rect.height) * -5;
      const ry = ((x - rect.width / 2) / rect.width) * 6;
      const mx = ((x - rect.width / 2) / rect.width) * 3;
      const my = ((y - rect.height / 2) / rect.height) * 3;
      element.style.transform = `perspective(900px) translate3d(${mx}px,${my}px,0) rotateX(${rx}deg) rotateY(${ry}deg)`;
      const now = performance.now();
      if (now - particleTick > 160 && !element.matches('input, select, textarea')) {
        particleTick = now;
        spawnMagicParticles(element, x, y);
      }
    });
    element.addEventListener('pointerleave', () => {
      element.style.setProperty('--glow-intensity', '0');
      element.style.transform = '';
    });
    element.addEventListener('click', event => {
      const rect = element.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'magic-ripple';
      ripple.style.left = `${event.clientX - rect.left}px`;
      ripple.style.top = `${event.clientY - rect.top}px`;
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      element.appendChild(ripple);
      setTimeout(() => ripple.remove(), 800);
    });
  }

  function applyMagicEffects() {
    const selector = [
      '.related-dish', '.product-add-button', '.order-card',
      '.primary-btn', '.outline-btn', '.soft-btn', '.danger-btn',
      '.category-pills button', '.status-filter button', '.admin-item-row',
      '.admin-order-card', '.data-action-card', '.draft-dock'
    ].join(',');
    $$(selector).forEach(bindMagicSurface);
  }

  function bindEvents() {
    // Capture menu-card clicks before any decorative layer or delegated handler can
    // consume the event. This guarantees that clicking anywhere on a dish card
    // opens its dedicated detail page.
    document.addEventListener('click', event => {
      const menuCard = event.target.closest?.('#menuGrid .menu-card[data-menu-item]');
      if (!menuCard) return;
      event.preventDefault();
      event.stopPropagation();
      openItemPage(menuCard.dataset.menuItem);
    }, true);

    document.addEventListener('click', event => {
      const routeButton = event.target.closest('[data-route]');
      if (routeButton) {
        const scrollTarget = routeButton.dataset.scrollTarget || null;
        const direction = routeButton.dataset.navDirection || undefined;
        if (routeButton.dataset.historyBack === 'true') {
          if (history.state?.menuMaster && history.state?.canGoBack) {
            state.pendingHistoryScrollTarget = scrollTarget;
            history.back();
          } else {
            navigate(routeButton.dataset.route, scrollTarget, { direction: 'back', historyMode: 'replace' });
          }
        } else {
          navigate(routeButton.dataset.route, scrollTarget, { direction });
        }
        return;
      }
      const category = event.target.closest('[data-category]');
      if (category) {
        state.menuCategory = category.dataset.category;
        renderCategories(); renderMenu();
        return;
      }
      const addItemButton = event.target.closest('[data-add-item]');
      if (addItemButton) {
        event.stopPropagation(); startAddFlow(addItemButton.dataset.addItem);
        return;
      }
      const itemButton = event.target.closest('[data-open-item]');
      if (itemButton) {
        event.stopPropagation(); startItemFlow(itemButton.dataset.openItem);
        return;
      }
      const menuCard = event.target.closest('[data-menu-item]');
      if (menuCard) {
        startItemFlow(menuCard.dataset.menuItem);
        return;
      }
      const orderButton = event.target.closest('[data-view-order]');
      if (orderButton && !$('#adminShell').classList.contains('open')) {
        openOrderDetails(orderButton.dataset.viewOrder);
      }
    });

    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') {
        if ($('#modalHost').innerHTML) closeModal();
        else if ($('#adminShell').classList.contains('open')) closeAdmin();
      }
      const card = event.target.closest?.('#menuGrid .menu-card[data-menu-item]');
      if (card && (event.key === 'Enter' || event.key === ' ')) {
        event.preventDefault();
        event.stopPropagation();
        openItemPage(card.dataset.menuItem);
      }
    });

    $('#menuSearch').addEventListener('input', event => { state.menuSearch = event.target.value; renderMenu(); });
    $('#orderSearch').addEventListener('input', event => { state.orderSearch = event.target.value; renderOrders(); });
    $$('[data-status-filter]').forEach(button => button.addEventListener('click', () => {
      state.orderStatus = button.dataset.statusFilter;
      $$('[data-status-filter]').forEach(entry => entry.classList.toggle('active', entry === button));
      renderOrders();
    }));
    $('#searchFocusBtn').addEventListener('click', () => { navigate('home', 'menuSection'); setTimeout(() => $('#menuSearch').focus(), 500); });
    $('#heroMenuBtn').addEventListener('click', () => navigate('home', 'menuSection'));
    $('#heroBookBtn').addEventListener('click', () => openBookingModal());
    $('#aboutBookBtn').addEventListener('click', () => openBookingModal());
    $('#heroQuickOrder')?.addEventListener('click', event => {
      event.stopPropagation();
      startItemFlow($('#heroQuickOrder').dataset.itemId || $('#heroQuickOrder').dataset.openItem);
    });
    $('#openDraftBtn').addEventListener('click', () => state.data.draft?.reservation ? openOrderBuilder({ type: 'draft' }) : openBookingModal());
    $('#draftDockOpen').addEventListener('click', () => openOrderBuilder({ type: 'draft' }));
    $('#openAdminBtn').addEventListener('click', openAdmin);
    $('#closeAdminBtn').addEventListener('click', closeAdmin);
    $('#adminViewSiteBtn').addEventListener('click', closeAdmin);
    $('#adminHomeBtn').addEventListener('click', () => { state.adminTab = 'overview'; renderAdmin(); });
    $$('#adminTabs button').forEach(button => button.addEventListener('click', () => { state.adminTab = button.dataset.adminTab; renderAdmin(); }));
    $('#importDataInput').addEventListener('change', importData);
    window.addEventListener('scroll', () => $('#siteHeader').classList.toggle('scrolled', window.scrollY > 20), { passive: true });
    window.addEventListener('popstate', event => {
      const parsed = routeFromLocation();
      const target = state.pendingHistoryScrollTarget || event.state?.scrollTarget || null;
      state.pendingHistoryScrollTarget = null;
      if (parsed.route === 'detail') state.detailItemId = parsed.itemId;
      navigate(parsed.route, target, {
        itemId: parsed.itemId,
        direction: 'back',
        historyMode: 'none',
        force: true
      });
    });
  }

  function initReveal() {
    if ('IntersectionObserver' in window) {
      state.revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); state.revealObserver.unobserve(entry.target); } });
      }, { threshold: .12 });
      refreshReveal();
    } else {
      $$('.reveal').forEach(node => node.classList.add('visible'));
    }
  }

  function refreshReveal() {
    $$('.reveal:not(.visible)').forEach(node => state.revealObserver?.observe(node));
  }

  function init() {
    if ($('#year')) $('#year').textContent = new Date().getFullYear();
    renderAll();
    bindEvents();
    let savedSidebar = null;
    try { savedSidebar = localStorage.getItem('menumaster_sidebar_open'); } catch {}
    setSidebarOpen(savedSidebar === 'true', false);
    initLineSidebar();
    initHeroCarousel();
    initReveal();
    requestAnimationFrame(applyMagicEffects);
    const initialRoute = routeFromLocation();
    if (initialRoute.route === 'detail') state.detailItemId = initialRoute.itemId;
    navigate(initialRoute.route, null, {
      itemId: initialRoute.itemId,
      initial: true,
      historyMode: 'replace',
      animate: false,
      force: true
    });
    setInterval(updateDynamicTimes, 1000);
  }

  document.addEventListener('DOMContentLoaded', init);
})();
