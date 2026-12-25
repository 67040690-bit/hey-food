export type IngredientId =
  | 'tomato'
  | 'lettuce'
  | 'carrot'
  | 'rice'
  | 'chickenEgg'
  | 'duckEgg'
  | 'quailEgg'
  | 'bread'
  | 'milk';

export type CropId = 'tomato' | 'lettuce' | 'carrot' | 'rice';

export type AnimalId = 'chicken' | 'duck' | 'quail';

export type RecipeId =
  | 'omeletRice'
  | 'freshSalad'
  | 'eggSandwich'
  | 'carrotSoup'
  | 'quailRiceBowl';

export type FarmTab = 'overview' | 'garden' | 'coop' | 'kitchen' | 'shop';

export interface IngredientMeta {
  id: IngredientId;
  name: string;
  buyPrice: number;
  category: 'crop' | 'animal' | 'pantry';
}

export interface CropMeta {
  id: CropId;
  name: string;
  seedName: string;
  seedPrice: number;
  growSeconds: number;
  harvestYield: number;
  harvestItem: IngredientId;
  accentBg: string;
  accentText: string;
}

export interface AnimalMeta {
  id: AnimalId;
  name: string;
  eggName: string;
  eggPrice: number;
  hatchSeconds: number;
  produceSeconds: number;
  produceYield: number;
  produceItem: IngredientId;
  imageUrl: string;
  accentBg: string;
  accentText: string;
}

export interface RecipeMeta {
  id: RecipeId;
  name: string;
  shortDesc: string;
  cookSeconds: number;
  sellPrice: number;
  xpReward: number;
  ingredients: Partial<Record<IngredientId, number>>;
  accentBg: string;
}

export interface CustomerProfile {
  id: string;
  name: string;
  avatarColor: string;
  hairColor: string;
  greeting: string;
}

export interface PlotState {
  id: number;
  cropId: CropId | null;
  stage: 'empty' | 'needsWater' | 'growing' | 'ready';
  plantedAt: number | null;
  wateredAt: number | null;
  readyAt: number | null;
}

export interface CoopSlotState {
  id: number;
  animalId: AnimalId | null;
  stage: 'empty' | 'hatching' | 'producing' | 'ready';
  startedAt: number | null;
  readyAt: number | null;
}

export interface StoveSlotState {
  id: number;
  recipeId: RecipeId | null;
  stage: 'empty' | 'cooking' | 'ready';
  startedAt: number | null;
  readyAt: number | null;
}

export interface CustomerOrder {
  id: string;
  profileId: string;
  recipeId: RecipeId;
  rewardCoins: number;
  createdAt: number;
  expiresAt: number;
}

export interface GameSaveState {
  coins: number;
  xp: number;
  servedCount: number;
  harvestedCount: number;
  hatchedCount: number;
  inventory: Record<IngredientId, number>;
  seeds: Record<CropId, number>;
  eggsToHatch: Record<AnimalId, number>;
  readyDishes: Record<RecipeId, number>;
  plots: PlotState[];
  coopSlots: CoopSlotState[];
  stoves: StoveSlotState[];
  customers: CustomerOrder[];
  muted: boolean;
  lastSavedAt: number;
}
