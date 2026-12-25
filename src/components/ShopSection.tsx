import { Egg, ShoppingBag, Sprout, UtensilsCrossed } from 'lucide-react';
import { ANIMAL_LIST, CROP_LIST, INGREDIENT_LIST } from '../data/farmCatalog.ts';
import type { AnimalId, CropId, IngredientId } from '../types/farm.ts';
import { IngredientIcon } from './FarmIcons.tsx';

interface ShopSectionProps {
  coins: number;
  inventory: Record<IngredientId, number>;
  seeds: Record<CropId, number>;
  eggsToHatch: Record<AnimalId, number>;
  onBuyEgg: (id: AnimalId) => void;
  onBuySeed: (id: CropId) => void;
  onBuyIngredient: (id: IngredientId) => void;
}

export function ShopSection({
  coins,
  inventory,
  seeds,
  eggsToHatch,
  onBuyEgg,
  onBuySeed,
  onBuyIngredient,
}: ShopSectionProps) {
  return (
    <section className="space-y-8">
      {/* 1. Buy Animal Eggs */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#B45309]">
            <Egg className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#3F2E1E]">
              ซื้อไข่สัตว์ไปฟักที่ฟาร์ม
            </h2>
            <p className="text-xs text-[#76614D]">ฟักครั้งเดียว ออกไข่สดให้เก็บได้ตลอดเลย!</p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {ANIMAL_LIST.map((animal) => (
            <div
              key={animal.id}
              className="flex flex-col justify-between gap-3 rounded-3xl border-2 border-[#EAE0CE] bg-white p-4"
            >
              <div className="flex items-center gap-3">
                <img
                  src={animal.imageUrl}
                  alt={animal.name}
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 shrink-0 rounded-2xl border border-[#EAE0CE] object-cover"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-bold text-[#3F2E1E]">{animal.eggName}</h3>
                  <p className="text-xs text-[#76614D]">
                    ฟัก {animal.hatchSeconds} วิ · ออกไข่ +{animal.produceYield}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-[#B45309] tabular-nums">
                    มีในตะกร้า: {eggsToHatch[animal.id] || 0} ฟอง
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onBuyEgg(animal.id)}
                disabled={coins < animal.eggPrice}
                className="min-h-[46px] w-full rounded-2xl bg-[#D97706] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#B45309] disabled:cursor-not-allowed disabled:bg-[#EAE0CE] disabled:text-[#76614D] tabular-nums"
              >
                ซื้อ {animal.eggPrice}฿
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 2. Buy Seeds */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#15803D]">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#3F2E1E]">
              ซื้อเมล็ดพันธุ์ผัก
            </h2>
            <p className="text-xs text-[#76614D]">ปลูก รดน้ำ แล้วเก็บได้ทีละ 2 ผล!</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CROP_LIST.map((crop) => (
            <div
              key={crop.id}
              className="flex flex-col items-center justify-between gap-3 rounded-3xl border-2 border-[#EAE0CE] bg-white p-4 text-center"
            >
              <div className={`flex h-14 w-14 items-center justify-center rounded-2xl ${crop.accentBg}`}>
                <IngredientIcon id={crop.harvestItem} className="h-10 w-10" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#3F2E1E]">{crop.seedName}</h3>
                <p className="text-xs text-[#76614D] tabular-nums">
                  โต {crop.growSeconds} วิ · มี {seeds[crop.id] || 0} ซอง
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBuySeed(crop.id)}
                disabled={coins < crop.seedPrice}
                className="min-h-[44px] w-full rounded-2xl bg-[#16A34A] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#15803D] disabled:cursor-not-allowed disabled:bg-[#EAE0CE] disabled:text-[#76614D] tabular-nums"
              >
                ซื้อ {crop.seedPrice}฿
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Direct Ingredient Restock */}
      <div className="space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0369A1]">
            <UtensilsCrossed className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#3F2E1E]">
              ร้านเติมวัตถุดิบทำอาหาร
            </h2>
            <p className="text-xs text-[#76614D]">
              ซื้อขนมปัง นมสด หรือเติมผักและไข่ด่วนเมื่อวัตถุดิบหมด!
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {INGREDIENT_LIST.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center justify-between gap-2.5 rounded-3xl border-2 border-[#EAE0CE] bg-white p-3.5 text-center"
            >
              <IngredientIcon id={item.id} className="h-11 w-11" />
              <div>
                <h3 className="text-sm font-bold text-[#3F2E1E]">{item.name}</h3>
                <p className="text-xs text-[#76614D] tabular-nums">
                  ในคลัง: {inventory[item.id] || 0}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onBuyIngredient(item.id)}
                disabled={coins < item.buyPrice}
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-1 rounded-2xl bg-[#0284C7] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[#0369A1] disabled:cursor-not-allowed disabled:bg-[#EAE0CE] disabled:text-[#76614D] tabular-nums"
              >
                <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                <span>{item.buyPrice}฿</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
