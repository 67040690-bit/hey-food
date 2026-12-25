import { Check, ChefHat, Flame, ShoppingBag, Users } from 'lucide-react';
import {
  CUSTOMER_PROFILES,
  INGREDIENTS,
  RECIPES,
  RECIPE_LIST,
  canCookRecipe,
} from '../data/farmCatalog.ts';
import type {
  CustomerOrder,
  IngredientId,
  RecipeId,
  StoveSlotState,
} from '../types/farm.ts';
import { CustomerAvatar, IngredientIcon, RecipeIcon } from './FarmIcons.tsx';

interface KitchenSectionProps {
  customers: CustomerOrder[];
  stoves: StoveSlotState[];
  inventory: Record<IngredientId, number>;
  readyDishes: Record<RecipeId, number>;
  now: number;
  onStartCook: (recipeId: RecipeId) => void;
  onCollectDish: (stoveId: number) => void;
  onServeCustomer: (customerId: string) => void;
  onOpenShop: () => void;
}

export function KitchenSection({
  customers,
  stoves,
  inventory,
  readyDishes,
  now,
  onStartCook,
  onCollectDish,
  onServeCustomer,
  onOpenShop,
}: KitchenSectionProps) {
  const hasEmptyStove = stoves.some((s) => s.stage === 'empty');

  return (
    <section className="space-y-6">
      {/* 1. Customer Queue */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFE4E6] text-[#E11D48]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-display text-xl font-semibold text-[#3F2E1E]">
                คิวลูกค้าหน้าร้าน
              </h2>
              <p className="text-xs text-[#76614D] tabular-nums">
                รอรับอาหาร {customers.length} คน · เสิร์ฟให้ไวรับเหรียญเลย!
              </p>
            </div>
          </div>
        </div>

        {customers.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#EAE0CE] bg-white p-6 text-center text-sm text-[#76614D]">
            ลูกค้ากำลังเดินเข้าร้านอีกสักครู่… ลองปลูกผักหรือเก็บไข่รอได้เลยนะ!
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {customers.map((order) => {
              const profile =
                CUSTOMER_PROFILES.find((p) => p.id === order.profileId) || CUSTOMER_PROFILES[0];
              const recipe = RECIPES[order.recipeId];
              const hasReady = (readyDishes[order.recipeId] || 0) > 0;
              const canCook = canCookRecipe(inventory, order.recipeId);
              const isCookingThis = stoves.some(
                (s) => s.stage === 'cooking' && s.recipeId === order.recipeId
              );
              const totalMs = Math.max(1000, order.expiresAt - order.createdAt);
              const leftMs = Math.max(0, order.expiresAt - now);
              const patiencePct = Math.round((leftMs / totalMs) * 100);
              const patienceColor =
                patiencePct > 45
                  ? 'bg-[#16A34A]'
                  : patiencePct > 20
                    ? 'bg-[#F59E0B]'
                    : 'bg-[#E11D48]';

              return (
                <article
                  key={order.id}
                  className="animate-farm-pop-in flex flex-col justify-between gap-3 rounded-3xl border-2 border-[#EAE0CE] bg-white p-4"
                >
                  {/* Customer Header */}
                  <div className="flex items-center gap-3">
                    <CustomerAvatar
                      bg={profile.avatarColor}
                      hair={profile.hairColor}
                      className="h-12 w-12 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="truncate text-sm font-bold text-[#3F2E1E]">
                          {profile.name}
                        </p>
                        <span className="font-display text-sm font-bold text-[#D97706] tabular-nums whitespace-nowrap">
                          +{order.rewardCoins}฿
                        </span>
                      </div>
                      <p className="truncate text-xs text-[#76614D]">{profile.greeting}</p>
                    </div>
                  </div>

                  {/* Requested Dish */}
                  <div className={`flex items-center gap-3 rounded-2xl p-2.5 ${recipe.accentBg}`}>
                    <RecipeIcon id={recipe.id} className="h-12 w-12 shrink-0" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium text-[#76614D]">อยากทาน</p>
                      <p className="truncate text-sm font-bold text-[#3F2E1E]">
                        {recipe.name}
                      </p>
                    </div>
                  </div>

                  {/* Patience Meter */}
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[#F3E6D3]">
                    <div
                      className={`h-full rounded-full transition-[width] duration-200 ${patienceColor}`}
                      style={{ width: `${patiencePct}%` }}
                    />
                  </div>

                  {/* Action Button */}
                  {hasReady ? (
                    <button
                      type="button"
                      onClick={() => onServeCustomer(order.id)}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-2xl bg-[#16A34A] px-3 py-2 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#15803D] active:scale-[0.98]"
                    >
                      <Check className="h-4 w-4 shrink-0" />
                      <span>เสิร์ฟเลย! +{order.rewardCoins}฿</span>
                    </button>
                  ) : isCookingThis ? (
                    <div className="flex min-h-[46px] items-center justify-center rounded-2xl bg-[#FEF3C7] text-xs font-semibold text-[#92400E]">
                      กำลังปรุงอยู่บนเตา…
                    </div>
                  ) : canCook && hasEmptyStove ? (
                    <button
                      type="button"
                      onClick={() => onStartCook(order.recipeId)}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-2xl bg-[#E11D48] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#BE123C] active:scale-[0.98]"
                    >
                      <ChefHat className="h-4 w-4 shrink-0" />
                      <span>ปรุงเมนูนี้</span>
                    </button>
                  ) : !hasEmptyStove ? (
                    <div className="flex min-h-[46px] items-center justify-center rounded-2xl bg-[#F3E6D3] text-xs font-medium text-[#76614D]">
                      เตาเต็ม รอสักครู่นะ
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenShop}
                      className="inline-flex min-h-[46px] w-full items-center justify-center gap-1.5 rounded-2xl border-2 border-[#EAE0CE] bg-[#FFF8EC] px-3 py-2 text-xs font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7]"
                    >
                      <ShoppingBag className="h-4 w-4 shrink-0" />
                      <span>ของไม่พอ · ไปร้านค้า</span>
                    </button>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* 2. Stove Burners */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#FFEDD5] text-[#EA580C]">
            <Flame className="h-5 w-5" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#3F2E1E]">
            เตาทำอาหาร (3 เตา)
          </h3>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {stoves.map((stove) => {
            const recipe = stove.recipeId ? RECIPES[stove.recipeId] : null;
            let progressPct = 0;
            let secsLeft = 0;
            if (stove.stage === 'cooking' && stove.startedAt && stove.readyAt) {
              const totalMs = Math.max(1000, stove.readyAt - stove.startedAt);
              const elapsed = Math.max(0, now - stove.startedAt);
              progressPct = Math.min(100, Math.round((elapsed / totalMs) * 100));
              secsLeft = Math.max(0, Math.ceil((stove.readyAt - now) / 1000));
            }

            return (
              <div
                key={stove.id}
                className={`flex min-h-[126px] flex-col items-center justify-between gap-2 rounded-3xl border-2 p-4 text-center ${
                  stove.stage === 'ready'
                    ? 'border-[#16A34A] bg-[#F0FDF4]'
                    : stove.stage === 'cooking'
                      ? 'border-[#FB923C] bg-[#FFF7ED]'
                      : 'border-dashed border-[#D9C7A8] bg-white/80'
                }`}
              >
                {stove.stage === 'empty' && (
                  <div className="my-auto text-xs font-medium text-[#76614D]">
                    เตาว่าง #{stove.id + 1} · กดเลือกเมนูด้านล่าง
                  </div>
                )}

                {stove.stage === 'cooking' && recipe && (
                  <>
                    <div className="relative">
                      <span
                        className="animate-farm-steam absolute -top-2 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#FDBA74]/60"
                        aria-hidden="true"
                      />
                      <RecipeIcon id={recipe.id} className="h-12 w-12" />
                    </div>
                    <p className="text-xs font-bold text-[#9A3412]">{recipe.name}</p>
                    <div className="w-full space-y-1">
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#FED7AA]">
                        <div
                          className="h-full rounded-full bg-[#EA580C] transition-[width] duration-150"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <p className="text-[11px] font-medium text-[#9A3412] tabular-nums">
                        สุกใน {secsLeft} วิ
                      </p>
                    </div>
                  </>
                )}

                {stove.stage === 'ready' && recipe && (
                  <>
                    <div className="animate-farm-bounce-soft">
                      <RecipeIcon id={recipe.id} className="h-12 w-12" />
                    </div>
                    <p className="text-xs font-bold text-[#15803D]">
                      {recipe.name} เสร็จแล้ว!
                    </p>
                    <button
                      type="button"
                      onClick={() => onCollectDish(stove.id)}
                      className="min-h-[44px] w-full rounded-2xl bg-[#16A34A] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#15803D]"
                    >
                      เก็บใส่ถาดเสิร์ฟ
                    </button>
                  </>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Full Menu Cookbook */}
      <div className="space-y-3">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#3F2E1E]">
            เลือกเมนูทำอาหาร
          </h3>
          <span className="text-xs text-[#76614D]">ของพร้อมเสิร์ฟอยู่ในถาด</span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {RECIPE_LIST.map((recipe) => {
            const enough = canCookRecipe(inventory, recipe.id);
            const trayCount = readyDishes[recipe.id] || 0;

            return (
              <article
                key={recipe.id}
                className="flex flex-col justify-between gap-3 rounded-3xl border-2 border-[#EAE0CE] bg-white p-4"
              >
                <div className="flex items-start gap-3">
                  <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl ${recipe.accentBg}`}>
                    <RecipeIcon id={recipe.id} className="h-12 w-12" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="truncate text-sm font-bold text-[#3F2E1E]">
                        {recipe.name}
                      </h4>
                      <span className="font-display text-sm font-bold text-[#D97706] tabular-nums whitespace-nowrap">
                        {recipe.sellPrice}฿
                      </span>
                    </div>
                    <p className="text-xs text-[#76614D]">
                      {recipe.cookSeconds} วิ
                      {trayCount > 0 && (
                        <span className="ml-1.5 font-semibold text-[#15803D] tabular-nums">
                          · พร้อมเสิร์ฟ {trayCount}
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Ingredient Checklist */}
                <div className="flex flex-wrap gap-2">
                  {Object.entries(recipe.ingredients).map(([itemId, need]) => {
                    const id = itemId as IngredientId;
                    const meta = INGREDIENTS[id];
                    const have = inventory[id] || 0;
                    const ok = have >= (need || 0);
                    return (
                      <div
                        key={id}
                        className={`flex items-center gap-1.5 rounded-xl px-2 py-1 text-xs font-medium tabular-nums ${
                          ok
                            ? 'bg-[#F0FDF4] text-[#15803D]'
                            : 'bg-[#FFE4E6] text-[#BE123C]'
                        }`}
                      >
                        <IngredientIcon id={id} className="h-5 w-5 shrink-0" />
                        <span>
                          {meta.name} {have}/{need}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => onStartCook(recipe.id)}
                  disabled={!enough || !hasEmptyStove}
                  className="min-h-[44px] w-full rounded-2xl bg-[#E11D48] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#BE123C] disabled:cursor-not-allowed disabled:bg-[#EAE0CE] disabled:text-[#76614D]"
                >
                  {!hasEmptyStove
                    ? 'เตาเต็ม รอสักครู่'
                    : enough
                      ? `ทำ${recipe.name}`
                      : 'วัตถุดิบยังไม่พอ'}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
