import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Coins,
  Egg,
  Home,
  RotateCcw,
  ShoppingBag,
  Sprout,
  Star,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  ANIMALS,
  CROPS,
  CUSTOMER_PATIENCE_MS,
  CUSTOMER_PROFILES,
  GAME_SAVE_KEY,
  INGREDIENTS,
  MAX_CUSTOMERS,
  RECIPES,
  RECIPE_LIST,
  canCookRecipe,
  createNewGameState,
  getLevelInfo,
} from './data/farmCatalog.ts';
import type {
  AnimalId,
  CropId,
  FarmTab,
  GameSaveState,
  IngredientId,
  RecipeId,
} from './types/farm.ts';
import { GardenSection } from './components/GardenSection.tsx';
import { CoopSection } from './components/CoopSection.tsx';
import { KitchenSection } from './components/KitchenSection.tsx';
import { ShopSection } from './components/ShopSection.tsx';
import { PantryStrip } from './components/PantryStrip.tsx';
import {
  playCoinSound,
  playCookStartSound,
  playErrorSound,
  playHarvestSound,
  playHatchSound,
  playPlantSound,
  playWaterSound,
} from './utils/farmAudio.ts';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'good' | 'info' | 'warn';
}

function loadSavedGame(): GameSaveState {
  try {
    const raw = localStorage.getItem(GAME_SAVE_KEY);
    if (!raw) return createNewGameState();
    const parsed = JSON.parse(raw) as Partial<GameSaveState>;
    const fallback = createNewGameState();
    if (
      typeof parsed.coins !== 'number' ||
      !Array.isArray(parsed.plots) ||
      !Array.isArray(parsed.coopSlots) ||
      !Array.isArray(parsed.stoves)
    ) {
      return fallback;
    }
    return {
      ...fallback,
      ...parsed,
      inventory: { ...fallback.inventory, ...(parsed.inventory || {}) },
      seeds: { ...fallback.seeds, ...(parsed.seeds || {}) },
      eggsToHatch: { ...fallback.eggsToHatch, ...(parsed.eggsToHatch || {}) },
      readyDishes: { ...fallback.readyDishes, ...(parsed.readyDishes || {}) },
    };
  } catch {
    return createNewGameState();
  }
}

export default function App() {
  const [game, setGame] = useState<GameSaveState>(() => loadSavedGame());
  const [activeTab, setActiveTab] = useState<FarmTab>('overview');
  const [selectedSeed, setSelectedSeed] = useState<CropId>('tomato');
  const [selectedAnimal, setSelectedAnimal] = useState<AnimalId>('chicken');
  const [now, setNow] = useState<number>(() => Date.now());
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const toastIdRef = useRef(1);
  const lastSpawnAtRef = useRef<number>(Date.now());
  const mutedRef = useRef(game.muted);
  mutedRef.current = game.muted;

  const showToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'good') => {
      const id = toastIdRef.current++;
      setToast({ id, text, tone });
      window.setTimeout(() => {
        setToast((prev) => (prev && prev.id === id ? null : prev));
      }, 2400);
    },
    []
  );

  // Auto-save to localStorage whenever game state updates
  useEffect(() => {
    try {
      localStorage.setItem(
        GAME_SAVE_KEY,
        JSON.stringify({ ...game, lastSavedAt: Date.now() })
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [game]);

  // Real-time game loop tick (250ms) for timers, hatching, cooking, and customer spawning
  useEffect(() => {
    const timer = window.setInterval(() => {
      const currentNow = Date.now();
      setNow(currentNow);

      setGame((prev) => {
        let changed = false;
        let hatchedNotice = false;
        let dishReadyNotice = false;

        // 1. Update plots
        const nextPlots = prev.plots.map((plot) => {
          if (plot.stage === 'growing' && plot.readyAt && currentNow >= plot.readyAt) {
            changed = true;
            return { ...plot, stage: 'ready' as const };
          }
          return plot;
        });

        // 2. Update animal coop nests
        const nextCoop = prev.coopSlots.map((slot) => {
          if (!slot.animalId || !slot.readyAt || currentNow < slot.readyAt) return slot;
          const animal = ANIMALS[slot.animalId];
          if (slot.stage === 'hatching') {
            changed = true;
            hatchedNotice = true;
            return {
              ...slot,
              stage: 'producing' as const,
              startedAt: currentNow,
              readyAt: currentNow + animal.produceSeconds * 1000,
            };
          }
          if (slot.stage === 'producing') {
            changed = true;
            return { ...slot, stage: 'ready' as const };
          }
          return slot;
        });

        // 3. Update stoves
        const nextStoves = prev.stoves.map((stove) => {
          if (stove.stage === 'cooking' && stove.readyAt && currentNow >= stove.readyAt) {
            changed = true;
            dishReadyNotice = true;
            return { ...stove, stage: 'ready' as const };
          }
          return stove;
        });

        // 4. Remove expired customers gently
        let nextCustomers = prev.customers.filter((c) => currentNow < c.expiresAt);
        if (nextCustomers.length !== prev.customers.length) {
          changed = true;
        }

        // 5. Spawn new customer if queue has room
        const spawnDelay = nextCustomers.length === 0 ? 2500 : 7500;
        if (
          nextCustomers.length < MAX_CUSTOMERS &&
          currentNow - lastSpawnAtRef.current >= spawnDelay
        ) {
          lastSpawnAtRef.current = currentNow;
          const usedProfiles = new Set(nextCustomers.map((c) => c.profileId));
          const availableProfiles = CUSTOMER_PROFILES.filter((p) => !usedProfiles.has(p.id));
          const profile =
            availableProfiles[Math.floor(Math.random() * availableProfiles.length)] ||
            CUSTOMER_PROFILES[Math.floor(Math.random() * CUSTOMER_PROFILES.length)];
          const recipe = RECIPE_LIST[Math.floor(Math.random() * RECIPE_LIST.length)];
          nextCustomers = [
            ...nextCustomers,
            {
              id: `c-${currentNow}-${Math.random().toString(36).slice(2, 6)}`,
              profileId: profile.id,
              recipeId: recipe.id,
              rewardCoins: recipe.sellPrice,
              createdAt: currentNow,
              expiresAt: currentNow + CUSTOMER_PATIENCE_MS,
            },
          ];
          changed = true;
        }

        if (!changed) return prev;

        if (hatchedNotice) {
          playHatchSound(mutedRef.current);
        } else if (dishReadyNotice) {
          playHarvestSound(mutedRef.current);
        }

        return {
          ...prev,
          plots: nextPlots,
          coopSlots: nextCoop,
          stoves: nextStoves,
          customers: nextCustomers,
          hatchedCount: hatchedNotice ? prev.hatchedCount + 1 : prev.hatchedCount,
        };
      });
    }, 250);

    return () => window.clearInterval(timer);
  }, []);

  // --- Economy & Shop Handlers ---
  const handleBuySeed = useCallback(
    (cropId: CropId) => {
      const crop = CROPS[cropId];
      if (game.coins < crop.seedPrice) {
        playErrorSound(game.muted);
        showToast('เงินไม่พอซื้อเมล็ด! ลองเสิร์ฟลูกค้าก่อนนะ', 'warn');
        return;
      }
      playCoinSound(game.muted);
      setGame((prev) => {
        if (prev.coins < crop.seedPrice) return prev;
        return {
          ...prev,
          coins: prev.coins - crop.seedPrice,
          seeds: { ...prev.seeds, [cropId]: (prev.seeds[cropId] || 0) + 1 },
        };
      });
      showToast(`ซื้อ${crop.seedName} +1 ซองเรียบร้อย!`);
    },
    [game.coins, game.muted, showToast]
  );

  const handleBuyEgg = useCallback(
    (animalId: AnimalId) => {
      const animal = ANIMALS[animalId];
      if (game.coins < animal.eggPrice) {
        playErrorSound(game.muted);
        showToast('เงินไม่พอซื้อไข่ฟัก! ลองเสิร์ฟอาหารเก็บเหรียญเพิ่มนะ', 'warn');
        return;
      }
      playCoinSound(game.muted);
      setGame((prev) => {
        if (prev.coins < animal.eggPrice) return prev;
        return {
          ...prev,
          coins: prev.coins - animal.eggPrice,
          eggsToHatch: {
            ...prev.eggsToHatch,
            [animalId]: (prev.eggsToHatch[animalId] || 0) + 1,
          },
        };
      });
      showToast(`ซื้อ${animal.eggName} +1 ฟองเรียบร้อย!`);
    },
    [game.coins, game.muted, showToast]
  );

  const handleBuyIngredient = useCallback(
    (id: IngredientId) => {
      const meta = INGREDIENTS[id];
      if (game.coins < meta.buyPrice) {
        playErrorSound(game.muted);
        showToast('เงินไม่พอเติมวัตถุดิบ!', 'warn');
        return;
      }
      playCoinSound(game.muted);
      setGame((prev) => {
        if (prev.coins < meta.buyPrice) return prev;
        return {
          ...prev,
          coins: prev.coins - meta.buyPrice,
          inventory: { ...prev.inventory, [id]: (prev.inventory[id] || 0) + 1 },
        };
      });
      showToast(`เติม${meta.name} +1 เข้าคลังแล้ว!`);
    },
    [game.coins, game.muted, showToast]
  );

  // --- Garden Handlers ---
  const handlePlant = useCallback(
    (plotId: number, cropId: CropId) => {
      const crop = CROPS[cropId];
      const hasSeed = (game.seeds[cropId] || 0) > 0;
      if (!hasSeed && game.coins < crop.seedPrice) {
        playErrorSound(game.muted);
        showToast(`เมล็ดหมดและเงินไม่พอซื้อ${crop.seedName}`, 'warn');
        return;
      }
      playPlantSound(game.muted);
      const t = Date.now();
      setGame((prev) => {
        const useSeed = (prev.seeds[cropId] || 0) > 0;
        if (!useSeed && prev.coins < crop.seedPrice) return prev;
        return {
          ...prev,
          coins: useSeed ? prev.coins : prev.coins - crop.seedPrice,
          seeds: useSeed
            ? { ...prev.seeds, [cropId]: prev.seeds[cropId] - 1 }
            : prev.seeds,
          plots: prev.plots.map((p) =>
            p.id === plotId && p.stage === 'empty'
              ? {
                  ...p,
                  cropId,
                  stage: 'needsWater',
                  plantedAt: t,
                  wateredAt: null,
                  readyAt: null,
                }
              : p
          ),
        };
      });
      showToast(`ปลูก${crop.name}แล้ว! อย่าลืมกดรดน้ำนะ`, 'info');
    },
    [game.coins, game.muted, game.seeds, showToast]
  );

  const handleWater = useCallback(
    (plotId: number) => {
      playWaterSound(game.muted);
      const t = Date.now();
      setGame((prev) => ({
        ...prev,
        plots: prev.plots.map((p) => {
          if (p.id !== plotId || p.stage !== 'needsWater' || !p.cropId) return p;
          const crop = CROPS[p.cropId];
          return {
            ...p,
            stage: 'growing',
            wateredAt: t,
            readyAt: t + crop.growSeconds * 1000,
          };
        }),
      }));
    },
    [game.muted]
  );

  const handleHarvest = useCallback(
    (plotId: number) => {
      const target = game.plots.find((p) => p.id === plotId);
      if (!target || target.stage !== 'ready' || !target.cropId) return;
      const crop = CROPS[target.cropId];
      playHarvestSound(game.muted);
      setGame((prev) => ({
        ...prev,
        xp: prev.xp + 5,
        harvestedCount: prev.harvestedCount + crop.harvestYield,
        inventory: {
          ...prev.inventory,
          [crop.harvestItem]: (prev.inventory[crop.harvestItem] || 0) + crop.harvestYield,
        },
        plots: prev.plots.map((p) =>
          p.id === plotId
            ? {
                ...p,
                cropId: null,
                stage: 'empty',
                plantedAt: null,
                wateredAt: null,
                readyAt: null,
              }
            : p
        ),
      }));
      showToast(`เก็บ${crop.name} +${crop.harvestYield} เข้าคลังแล้ว!`);
    },
    [game.muted, game.plots, showToast]
  );

  // --- Coop Handlers ---
  const handlePlaceEgg = useCallback(
    (slotId: number, animalId: AnimalId) => {
      const animal = ANIMALS[animalId];
      const hasEgg = (game.eggsToHatch[animalId] || 0) > 0;
      if (!hasEgg && game.coins < animal.eggPrice) {
        playErrorSound(game.muted);
        showToast(`เงินไม่พอซื้อ${animal.eggName}!`, 'warn');
        return;
      }
      playPlantSound(game.muted);
      const t = Date.now();
      setGame((prev) => {
        const useOwned = (prev.eggsToHatch[animalId] || 0) > 0;
        if (!useOwned && prev.coins < animal.eggPrice) return prev;
        return {
          ...prev,
          coins: useOwned ? prev.coins : prev.coins - animal.eggPrice,
          eggsToHatch: useOwned
            ? { ...prev.eggsToHatch, [animalId]: prev.eggsToHatch[animalId] - 1 }
            : prev.eggsToHatch,
          coopSlots: prev.coopSlots.map((s) =>
            s.id === slotId && s.stage === 'empty'
              ? {
                  ...s,
                  animalId,
                  stage: 'hatching',
                  startedAt: t,
                  readyAt: t + animal.hatchSeconds * 1000,
                }
              : s
          ),
        };
      });
      showToast(`วาง${animal.eggName}ฟักแล้ว! อีก ${animal.hatchSeconds} วิจะฟัก`, 'info');
    },
    [game.coins, game.eggsToHatch, game.muted, showToast]
  );

  const handleCollectProduct = useCallback(
    (slotId: number) => {
      const slot = game.coopSlots.find((s) => s.id === slotId);
      if (!slot || slot.stage !== 'ready' || !slot.animalId) return;
      const animal = ANIMALS[slot.animalId];
      const itemMeta = INGREDIENTS[animal.produceItem];
      const t = Date.now();
      playHarvestSound(game.muted);
      setGame((prev) => ({
        ...prev,
        xp: prev.xp + 6,
        inventory: {
          ...prev.inventory,
          [animal.produceItem]:
            (prev.inventory[animal.produceItem] || 0) + animal.produceYield,
        },
        coopSlots: prev.coopSlots.map((s) =>
          s.id === slotId
            ? {
                ...s,
                stage: 'producing',
                startedAt: t,
                readyAt: t + animal.produceSeconds * 1000,
              }
            : s
        ),
      }));
      showToast(`เก็บ${itemMeta.name} +${animal.produceYield} จาก${animal.name}!`);
    },
    [game.coopSlots, game.muted, showToast]
  );

  // --- Kitchen & Customer Handlers ---
  const handleStartCook = useCallback(
    (recipeId: RecipeId) => {
      const freeStove = game.stoves.find((s) => s.stage === 'empty');
      if (!freeStove) {
        playErrorSound(game.muted);
        showToast('เตาเต็มหมดแล้ว รออาหารสุกก่อนนะ!', 'warn');
        return;
      }
      if (!canCookRecipe(game.inventory, recipeId)) {
        playErrorSound(game.muted);
        showToast('วัตถุดิบยังไม่พอ! ไปปลูก เก็บไข่ หรือซื้อที่ร้านค้าได้นะ', 'warn');
        return;
      }
      const recipe = RECIPES[recipeId];
      const t = Date.now();
      playCookStartSound(game.muted);
      setGame((prev) => {
        if (!canCookRecipe(prev.inventory, recipeId)) return prev;
        const idx = prev.stoves.findIndex((s) => s.stage === 'empty');
        if (idx === -1) return prev;
        const nextInv = { ...prev.inventory };
        for (const [itemId, qty] of Object.entries(recipe.ingredients)) {
          nextInv[itemId as IngredientId] = Math.max(
            0,
            (nextInv[itemId as IngredientId] || 0) - (qty || 0)
          );
        }
        return {
          ...prev,
          inventory: nextInv,
          stoves: prev.stoves.map((s, i) =>
            i === idx
              ? {
                  ...s,
                  recipeId,
                  stage: 'cooking',
                  startedAt: t,
                  readyAt: t + recipe.cookSeconds * 1000,
                }
              : s
          ),
        };
      });
      showToast(`กำลังปรุง${recipe.name} (${recipe.cookSeconds} วิ)`, 'info');
    },
    [game.inventory, game.muted, game.stoves, showToast]
  );

  const handleCollectDish = useCallback(
    (stoveId: number) => {
      const stove = game.stoves.find((s) => s.id === stoveId);
      if (!stove || stove.stage !== 'ready' || !stove.recipeId) return;
      const recipe = RECIPES[stove.recipeId];
      playHarvestSound(game.muted);
      setGame((prev) => ({
        ...prev,
        readyDishes: {
          ...prev.readyDishes,
          [recipe.id]: (prev.readyDishes[recipe.id] || 0) + 1,
        },
        stoves: prev.stoves.map((s) =>
          s.id === stoveId
            ? { ...s, recipeId: null, stage: 'empty', startedAt: null, readyAt: null }
            : s
        ),
      }));
      showToast(`${recipe.name} พร้อมเสิร์ฟลูกค้าแล้ว!`);
    },
    [game.muted, game.stoves, showToast]
  );

  const handleServeCustomer = useCallback(
    (customerId: string) => {
      const order = game.customers.find((c) => c.id === customerId);
      if (!order) return;
      const dishCount = game.readyDishes[order.recipeId] || 0;
      if (dishCount <= 0) {
        playErrorSound(game.muted);
        showToast('ยังไม่มีอาหารจานนี้ในถาดเสิร์ฟ!', 'warn');
        return;
      }
      const recipe = RECIPES[order.recipeId];
      const profile =
        CUSTOMER_PROFILES.find((p) => p.id === order.profileId) || CUSTOMER_PROFILES[0];
      playCoinSound(game.muted);
      setGame((prev) => ({
        ...prev,
        coins: prev.coins + order.rewardCoins,
        xp: prev.xp + recipe.xpReward,
        servedCount: prev.servedCount + 1,
        readyDishes: {
          ...prev.readyDishes,
          [order.recipeId]: Math.max(0, (prev.readyDishes[order.recipeId] || 0) - 1),
        },
        customers: prev.customers.filter((c) => c.id !== customerId),
      }));
      showToast(`เสิร์ฟ${profile.name}แล้ว! รับ +${order.rewardCoins}฿`);
    },
    [game.customers, game.muted, game.readyDishes, showToast]
  );

  const handleResetGame = () => {
    const fresh = createNewGameState();
    setGame(fresh);
    setConfirmReset(false);
    setActiveTab('overview');
    lastSpawnAtRef.current = Date.now();
    showToast('เริ่มฟาร์มใหม่เรียบร้อยแล้ว!', 'info');
  };

  // Badges for ready items on tabs
  const gardenBadge = game.plots.filter((p) => p.stage === 'ready' || p.stage === 'needsWater').length;
  const coopBadge = game.coopSlots.filter((s) => s.stage === 'ready').length;
  const kitchenBadge =
    game.stoves.filter((s) => s.stage === 'ready').length +
    game.customers.filter((c) => (game.readyDishes[c.recipeId] || 0) > 0).length;

  const levelInfo = getLevelInfo(game.xp);

  const navItems: Array<{ id: FarmTab; label: string; badge: number; icon: typeof Home }> = [
    { id: 'overview', label: 'ทั้งหมด', badge: 0, icon: Home },
    { id: 'garden', label: 'แปลงผัก', badge: gardenBadge, icon: Sprout },
    { id: 'coop', label: 'คอกสัตว์', badge: coopBadge, icon: Egg },
    { id: 'kitchen', label: 'ครัว', badge: kitchenBadge, icon: UtensilsCrossed },
    { id: 'shop', label: 'ร้านค้า', badge: 0, icon: ShoppingBag },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF7] pb-20 text-[#3F2E1E] md:pb-8">
      {/* Compact Sticky Top HUD */}
      <header className="sticky top-0 z-30 border-b-2 border-[#EAE0CE] bg-[#FFFDF7]/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => setActiveTab('overview')}
            className="flex min-w-0 items-center gap-2.5 text-left"
          >
            <img
              src="/src/assets/images/farm_chef_hero_1798197371278.jpg"
              alt="เชฟน้อยครัวฟาร์มหรรษา"
              referrerPolicy="no-referrer"
              className="h-9 w-9 shrink-0 rounded-full border-2 border-[#FDE68A] object-cover sm:h-10 sm:w-10"
            />
            <span className="truncate font-display text-lg font-bold text-[#3F2E1E] sm:text-xl whitespace-nowrap">
              ครัวฟาร์มหรรษา
            </span>
          </button>

          {/* Desktop Navigation Tabs */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="เมนูหลัก">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`relative inline-flex min-h-[40px] items-center gap-1.5 rounded-2xl px-3.5 py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#16A34A] text-white'
                      : 'text-[#76614D] hover:bg-[#FFF8EC] hover:text-[#3F2E1E]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                  {item.badge > 0 && (
                    <span
                      className={`ml-0.5 flex h-5 min-w-[20px] items-center justify-center rounded-full px-1 text-[11px] font-bold tabular-nums ${
                        active ? 'bg-white text-[#15803D]' : 'bg-[#E11D48] text-white'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Live Coins & Sound Controls */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 rounded-2xl border-2 border-[#FDE68A] bg-[#FEF3C7] px-3 py-1.5">
              <Coins className="h-4 w-4 text-[#D97706] shrink-0" />
              <span className="font-display text-sm font-bold text-[#92400E] tabular-nums sm:text-base">
                {game.coins}฿
              </span>
            </div>

            <button
              type="button"
              onClick={() => setGame((prev) => ({ ...prev, muted: !prev.muted }))}
              aria-label={game.muted ? 'เปิดเสียง' : 'ปิดเสียง'}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#EAE0CE] bg-white text-[#76614D] transition-colors hover:bg-[#FFF8EC] hover:text-[#3F2E1E]"
            >
              {game.muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              aria-label="เริ่มเกมใหม่"
              className="hidden h-10 w-10 items-center justify-center rounded-2xl border-2 border-[#EAE0CE] bg-white text-[#76614D] transition-colors hover:bg-[#FFE4E6] hover:text-[#E11D48] sm:flex"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Friendly Toast Banner */}
      {toast && (
        <div className="pointer-events-none fixed left-1/2 top-16 z-40 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 sm:top-20">
          <div
            role="status"
            className={`animate-farm-toast-in rounded-2xl border-2 px-4 py-2.5 text-center text-sm font-semibold shadow-lg ${
              toast.tone === 'warn'
                ? 'border-[#FDA4AF] bg-[#FFE4E6] text-[#9F1239]'
                : toast.tone === 'info'
                  ? 'border-[#7DD3FC] bg-[#E0F2FE] text-[#075985]'
                  : 'border-[#86EFAC] bg-[#DCFCE7] text-[#14532D]'
            }`}
          >
            {toast.text}
          </div>
        </div>
      )}

      {/* Inline Reset Confirmation Modal */}
      {confirmReset && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
          <div className="animate-farm-pop-in w-full max-w-sm rounded-3xl border-2 border-[#EAE0CE] bg-white p-6 text-center shadow-xl">
            <h3 className="font-display text-xl font-bold text-[#3F2E1E]">
              เริ่มฟาร์มใหม่ไหม?
            </h3>
            <p className="mt-2 text-sm text-[#76614D]">
              เหรียญ ผัก สัตว์เลี้ยง และอาหารที่บันทึกไว้จะถูกตั้งค่าเริ่มต้นใหม่ทั้งหมด
            </p>
            <div className="mt-5 flex gap-3">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[46px] flex-1 rounded-2xl border-2 border-[#EAE0CE] bg-white text-sm font-semibold text-[#3F2E1E] hover:bg-[#FFF8EC]"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleResetGame}
                className="min-h-[46px] flex-1 rounded-2xl bg-[#E11D48] text-sm font-bold text-white hover:bg-[#BE123C]"
              >
                เริ่มใหม่เลย
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Play Canvas */}
      <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-5 sm:px-6 sm:py-6">
        {/* Sunny Welcome Hero Banner (only on Overview so focused tabs jump straight to play) */}
        {activeTab === 'overview' && (
          <div className="relative overflow-hidden rounded-3xl border-2 border-[#EAE0CE] bg-white">
            <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
              <div className="relative min-h-[150px] md:col-span-7 md:min-h-[180px]">
                <img
                  src="/src/assets/images/farm_banner_scene_1798197371025.jpg"
                  alt="บรรยากาศร้านอาหารและฟาร์มหรรษา"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-center gap-3 p-5 sm:p-6 md:col-span-5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#B45309]">
                  <Star className="h-4 w-4 fill-[#F59E0B] text-[#D97706]" />
                  <span>
                    เลเวล {levelInfo.level} · {levelInfo.title}
                  </span>
                </div>
                <h1 className="font-display text-2xl font-bold leading-snug text-[#3F2E1E] sm:text-3xl">
                  ปลูกเอง เลี้ยงเอง ทำอาหารเสิร์ฟลูกค้า!
                </h1>
                <div className="space-y-1">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F3E6D3]">
                    <div
                      className="h-full rounded-full bg-[#16A34A] transition-[width] duration-300"
                      style={{ width: `${levelInfo.progressPct}%` }}
                    />
                  </div>
                  <p className="text-xs text-[#76614D] tabular-nums">
                    เสิร์ฟแล้ว {game.servedCount} จาน · เก็บผัก {game.harvestedCount} ชิ้น · ฟักไข่{' '}
                    {game.hatchedCount} ตัว
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Always-Visible Live Pantry Stock Strip */}
        <PantryStrip inventory={game.inventory} onOpenShop={() => setActiveTab('shop')} />

        {/* Overview Tab: Full Connected Farm-to-Table View */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <KitchenSection
              customers={game.customers}
              stoves={game.stoves}
              inventory={game.inventory}
              readyDishes={game.readyDishes}
              now={now}
              onStartCook={handleStartCook}
              onCollectDish={handleCollectDish}
              onServeCustomer={handleServeCustomer}
              onOpenShop={() => setActiveTab('shop')}
            />

            <div className="grid grid-cols-1 gap-8 xl:grid-cols-2">
              <GardenSection
                plots={game.plots}
                seeds={game.seeds}
                selectedSeed={selectedSeed}
                coins={game.coins}
                now={now}
                onSelectSeed={setSelectedSeed}
                onBuySeed={handleBuySeed}
                onPlant={handlePlant}
                onWater={handleWater}
                onHarvest={handleHarvest}
              />

              <CoopSection
                coopSlots={game.coopSlots}
                eggsToHatch={game.eggsToHatch}
                selectedAnimal={selectedAnimal}
                coins={game.coins}
                now={now}
                onSelectAnimal={setSelectedAnimal}
                onBuyEgg={handleBuyEgg}
                onPlaceEgg={handlePlaceEgg}
                onCollectProduct={handleCollectProduct}
              />
            </div>
          </div>
        )}

        {activeTab === 'garden' && (
          <GardenSection
            plots={game.plots}
            seeds={game.seeds}
            selectedSeed={selectedSeed}
            coins={game.coins}
            now={now}
            onSelectSeed={setSelectedSeed}
            onBuySeed={handleBuySeed}
            onPlant={handlePlant}
            onWater={handleWater}
            onHarvest={handleHarvest}
          />
        )}

        {activeTab === 'coop' && (
          <CoopSection
            coopSlots={game.coopSlots}
            eggsToHatch={game.eggsToHatch}
            selectedAnimal={selectedAnimal}
            coins={game.coins}
            now={now}
            onSelectAnimal={setSelectedAnimal}
            onBuyEgg={handleBuyEgg}
            onPlaceEgg={handlePlaceEgg}
            onCollectProduct={handleCollectProduct}
          />
        )}

        {activeTab === 'kitchen' && (
          <KitchenSection
            customers={game.customers}
            stoves={game.stoves}
            inventory={game.inventory}
            readyDishes={game.readyDishes}
            now={now}
            onStartCook={handleStartCook}
            onCollectDish={handleCollectDish}
            onServeCustomer={handleServeCustomer}
            onOpenShop={() => setActiveTab('shop')}
          />
        )}

        {activeTab === 'shop' && (
          <ShopSection
            coins={game.coins}
            inventory={game.inventory}
            seeds={game.seeds}
            eggsToHatch={game.eggsToHatch}
            onBuyEgg={handleBuyEgg}
            onBuySeed={handleBuySeed}
            onBuyIngredient={handleBuyIngredient}
          />
        )}
      </main>

      {/* Mobile Bottom Thumb-Zone Navigation Bar (strictly compact height) */}
      <nav
        aria-label="แท็บนำทางมือถือ"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t-2 border-[#EAE0CE] bg-[#FFFDF7]/95 backdrop-blur-md md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative flex min-h-[58px] flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-semibold transition-colors ${
                active ? 'text-[#16A34A]' : 'text-[#76614D]'
              }`}
            >
              <div className="relative">
                <Icon className={`h-5 w-5 ${active ? 'stroke-[2.5]' : ''}`} />
                {item.badge > 0 && (
                  <span className="absolute -right-2.5 -top-1.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E11D48] px-1 text-[10px] font-bold text-white tabular-nums">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="truncate whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
