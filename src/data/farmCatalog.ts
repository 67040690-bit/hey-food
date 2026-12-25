import type {
  AnimalId,
  AnimalMeta,
  CropId,
  CropMeta,
  CustomerProfile,
  GameSaveState,
  IngredientId,
  IngredientMeta,
  RecipeId,
  RecipeMeta,
} from '../types/farm.ts';

export const GAME_SAVE_KEY = 'happy_farm_kitchen_save_v1';

export const INGREDIENTS: Record<IngredientId, IngredientMeta> = {
  tomato: { id: 'tomato', name: 'มะเขือเทศ', buyPrice: 12, category: 'crop' },
  lettuce: { id: 'lettuce', name: 'ผักกาดหอม', buyPrice: 10, category: 'crop' },
  carrot: { id: 'carrot', name: 'แครอท', buyPrice: 14, category: 'crop' },
  rice: { id: 'rice', name: 'ข้าวหอม', buyPrice: 16, category: 'crop' },
  chickenEgg: { id: 'chickenEgg', name: 'ไข่ไก่สด', buyPrice: 15, category: 'animal' },
  duckEgg: { id: 'duckEgg', name: 'ไข่เป็ด', buyPrice: 22, category: 'animal' },
  quailEgg: { id: 'quailEgg', name: 'ไข่นกกระทา', buyPrice: 16, category: 'animal' },
  bread: { id: 'bread', name: 'ขนมปัง', buyPrice: 12, category: 'pantry' },
  milk: { id: 'milk', name: 'นมสด', buyPrice: 14, category: 'pantry' },
};

export const INGREDIENT_LIST: IngredientMeta[] = Object.values(INGREDIENTS);

export const CROPS: Record<CropId, CropMeta> = {
  lettuce: {
    id: 'lettuce',
    name: 'ผักกาดหอม',
    seedName: 'เมล็ดผักกาดหอม',
    seedPrice: 8,
    growSeconds: 6,
    harvestYield: 2,
    harvestItem: 'lettuce',
    accentBg: 'bg-[#DCFCE7]',
    accentText: 'text-[#15803D]',
  },
  tomato: {
    id: 'tomato',
    name: 'มะเขือเทศ',
    seedName: 'เมล็ดมะเขือเทศ',
    seedPrice: 10,
    growSeconds: 7,
    harvestYield: 2,
    harvestItem: 'tomato',
    accentBg: 'bg-[#FFE4E6]',
    accentText: 'text-[#BE123C]',
  },
  carrot: {
    id: 'carrot',
    name: 'แครอท',
    seedName: 'เมล็ดแครอท',
    seedPrice: 12,
    growSeconds: 8,
    harvestYield: 2,
    harvestItem: 'carrot',
    accentBg: 'bg-[#FFEDD5]',
    accentText: 'text-[#C2410C]',
  },
  rice: {
    id: 'rice',
    name: 'ข้าวหอม',
    seedName: 'เมล็ดข้าวหอม',
    seedPrice: 14,
    growSeconds: 9,
    harvestYield: 2,
    harvestItem: 'rice',
    accentBg: 'bg-[#FEF3C7]',
    accentText: 'text-[#B45309]',
  },
};

export const CROP_LIST: CropMeta[] = Object.values(CROPS);

export const ANIMALS: Record<AnimalId, AnimalMeta> = {
  chicken: {
    id: 'chicken',
    name: 'แม่ไก่ใจดี',
    eggName: 'ไข่ไก่ฟัก',
    eggPrice: 25,
    hatchSeconds: 6,
    produceSeconds: 8,
    produceYield: 1,
    produceItem: 'chickenEgg',
    imageUrl: '/src/assets/images/farm_chicken_icon_1798197370760.jpg',
    accentBg: 'bg-[#FFF8EA]',
    accentText: 'text-[#B45309]',
  },
  quail: {
    id: 'quail',
    name: 'นกกระทาจิ๋ว',
    eggName: 'ไข่นกกระทาฟัก',
    eggPrice: 35,
    hatchSeconds: 7,
    produceSeconds: 8,
    produceYield: 2,
    produceItem: 'quailEgg',
    imageUrl: '/src/assets/images/farm_quail_icon_1798197371361.jpg',
    accentBg: 'bg-[#FEFCE8]',
    accentText: 'text-[#A16207]',
  },
  duck: {
    id: 'duck',
    name: 'เป็ดน้อยจอมซน',
    eggName: 'ไข่เป็ดฟัก',
    eggPrice: 45,
    hatchSeconds: 8,
    produceSeconds: 10,
    produceYield: 1,
    produceItem: 'duckEgg',
    imageUrl: '/src/assets/images/farm_duck_icon_1798197370649.jpg',
    accentBg: 'bg-[#E0F2FE]',
    accentText: 'text-[#0369A1]',
  },
};

export const ANIMAL_LIST: AnimalMeta[] = Object.values(ANIMALS);

export const RECIPES: Record<RecipeId, RecipeMeta> = {
  freshSalad: {
    id: 'freshSalad',
    name: 'สลัดผักกรอบ',
    shortDesc: 'ผักสดจากแปลง กรอบอร่อย!',
    cookSeconds: 3,
    sellPrice: 38,
    xpReward: 12,
    ingredients: { lettuce: 1, tomato: 1 },
    accentBg: 'bg-[#F0FDF4]',
  },
  omeletRice: {
    id: 'omeletRice',
    name: 'ข้าวไข่เจียวฟาร์ม',
    shortDesc: 'หอมนุ่มไข่สดร้อนๆ',
    cookSeconds: 4,
    sellPrice: 45,
    xpReward: 15,
    ingredients: { rice: 1, chickenEgg: 1 },
    accentBg: 'bg-[#FFFBEB]',
  },
  eggSandwich: {
    id: 'eggSandwich',
    name: 'แซนด์วิชไข่ดาว',
    shortDesc: 'อิ่มกำลังดีสำหรับมื้อเช้า',
    cookSeconds: 5,
    sellPrice: 54,
    xpReward: 18,
    ingredients: { bread: 1, duckEgg: 1, lettuce: 1 },
    accentBg: 'bg-[#F0F9FF]',
  },
  carrotSoup: {
    id: 'carrotSoup',
    name: 'ซุปแครอทหวาน',
    shortDesc: 'อุ่นๆ ครีมมี่หอมนมสด',
    cookSeconds: 5,
    sellPrice: 52,
    xpReward: 18,
    ingredients: { carrot: 1, milk: 1 },
    accentBg: 'bg-[#FFF7ED]',
  },
  quailRiceBowl: {
    id: 'quailRiceBowl',
    name: 'ข้าวไข่นกกระทา',
    shortDesc: 'เมนูพิเศษยอดฮิตของร้าน',
    cookSeconds: 6,
    sellPrice: 66,
    xpReward: 24,
    ingredients: { rice: 1, quailEgg: 2, tomato: 1 },
    accentBg: 'bg-[#FEF2F2]',
  },
};

export const RECIPE_LIST: RecipeMeta[] = Object.values(RECIPES);

export const CUSTOMER_PROFILES: CustomerProfile[] = [
  { id: 'mali', name: 'น้องมะลิ', avatarColor: '#FCE7F3', hairColor: '#5C3A21', greeting: 'ขอมื้ออร่อยหน่อยนะคะ!' },
  { id: 'ton', name: 'น้องต้นกล้า', avatarColor: '#DCFCE7', hairColor: '#2B2118', greeting: 'หิวจังเลยครับ!' },
  { id: 'fah', name: 'พี่ฟ้าใส', avatarColor: '#E0F2FE', hairColor: '#4A2C2A', greeting: 'ผักฟาร์มนี้สดมาก!' },
  { id: 'pum', name: 'น้องปุ๊กปิ๊ก', avatarColor: '#FEF3C7', hairColor: '#6B4423', greeting: 'ขอแบบร้อนๆ เลยนะ!' },
  { id: 'kao', name: 'พี่ข้าวปั้น', avatarColor: '#FFEDD5', hairColor: '#3B2314', greeting: 'กลิ่นหอมถึงหน้าบ้าน!' },
  { id: 'nam', name: 'คุณน้าน้ำใจ', avatarColor: '#EDE9FE', hairColor: '#44322B', greeting: 'รอชิมเมนูเด็ดอยู่นะจ๊ะ' },
];

export const CUSTOMER_PATIENCE_MS = 95_000;
export const MAX_CUSTOMERS = 3;

export function getLevelInfo(xp: number): {
  level: number;
  title: string;
  currentXp: number;
  neededXp: number;
  progressPct: number;
} {
  const levels = [
    { min: 0, title: 'เชฟฝึกหัด' },
    { min: 60, title: 'นักปลูกมือใหม่' },
    { min: 150, title: 'คนดูแลฟาร์มจิ๋ว' },
    { min: 270, title: 'ยอดเชฟครัวฟาร์ม' },
    { min: 420, title: 'ดาวเด่นประจำเมือง' },
    { min: 600, title: 'ตำนานฟาร์มหรรษา' },
  ];
  let idx = 0;
  for (let i = 0; i < levels.length; i++) {
    if (xp >= levels[i].min) idx = i;
  }
  const current = levels[idx];
  const next = levels[idx + 1];
  if (!next) {
    return {
      level: levels.length,
      title: current.title,
      currentXp: xp - current.min,
      neededXp: 100,
      progressPct: 100,
    };
  }
  const span = next.min - current.min;
  const into = xp - current.min;
  return {
    level: idx + 1,
    title: current.title,
    currentXp: into,
    neededXp: span,
    progressPct: Math.min(100, Math.round((into / span) * 100)),
  };
}

export function canCookRecipe(
  inventory: Record<IngredientId, number>,
  recipeId: RecipeId
): boolean {
  const recipe = RECIPES[recipeId];
  return Object.entries(recipe.ingredients).every(
    ([itemId, qty]) => (inventory[itemId as IngredientId] || 0) >= (qty || 0)
  );
}

export function createNewGameState(): GameSaveState {
  const now = Date.now();
  return {
    coins: 150,
    xp: 0,
    servedCount: 0,
    harvestedCount: 0,
    hatchedCount: 0,
    inventory: {
      tomato: 2,
      lettuce: 2,
      carrot: 1,
      rice: 2,
      chickenEgg: 2,
      duckEgg: 1,
      quailEgg: 2,
      bread: 2,
      milk: 2,
    },
    seeds: {
      tomato: 2,
      lettuce: 2,
      carrot: 1,
      rice: 1,
    },
    eggsToHatch: {
      chicken: 1,
      duck: 0,
      quail: 0,
    },
    readyDishes: {
      omeletRice: 0,
      freshSalad: 0,
      eggSandwich: 0,
      carrotSoup: 0,
      quailRiceBowl: 0,
    },
    plots: [
      { id: 0, cropId: 'tomato', stage: 'ready', plantedAt: now - 10_000, wateredAt: now - 9_000, readyAt: now },
      { id: 1, cropId: 'lettuce', stage: 'needsWater', plantedAt: now, wateredAt: null, readyAt: null },
      { id: 2, cropId: 'carrot', stage: 'growing', plantedAt: now - 2_000, wateredAt: now - 2_000, readyAt: now + 6_000 },
      { id: 3, cropId: null, stage: 'empty', plantedAt: null, wateredAt: null, readyAt: null },
      { id: 4, cropId: null, stage: 'empty', plantedAt: null, wateredAt: null, readyAt: null },
      { id: 5, cropId: null, stage: 'empty', plantedAt: null, wateredAt: null, readyAt: null },
    ],
    coopSlots: [
      { id: 0, animalId: 'chicken', stage: 'ready', startedAt: now - 9_000, readyAt: now },
      { id: 1, animalId: 'quail', stage: 'hatching', startedAt: now - 2_000, readyAt: now + 5_000 },
      { id: 2, animalId: null, stage: 'empty', startedAt: null, readyAt: null },
      { id: 3, animalId: null, stage: 'empty', startedAt: null, readyAt: null },
      { id: 4, animalId: null, stage: 'empty', startedAt: null, readyAt: null },
      { id: 5, animalId: null, stage: 'empty', startedAt: null, readyAt: null },
    ],
    stoves: [
      { id: 0, recipeId: null, stage: 'empty', startedAt: null, readyAt: null },
      { id: 1, recipeId: null, stage: 'empty', startedAt: null, readyAt: null },
      { id: 2, recipeId: null, stage: 'empty', startedAt: null, readyAt: null },
    ],
    customers: [
      {
        id: `c-${now}-1`,
        profileId: 'mali',
        recipeId: 'freshSalad',
        rewardCoins: RECIPES.freshSalad.sellPrice,
        createdAt: now,
        expiresAt: now + CUSTOMER_PATIENCE_MS,
      },
      {
        id: `c-${now}-2`,
        profileId: 'ton',
        recipeId: 'omeletRice',
        rewardCoins: RECIPES.omeletRice.sellPrice,
        createdAt: now,
        expiresAt: now + CUSTOMER_PATIENCE_MS + 10_000,
      },
    ],
    muted: false,
    lastSavedAt: now,
  };
}
