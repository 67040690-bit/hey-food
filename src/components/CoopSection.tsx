import { Egg, Plus, ShoppingBasket } from 'lucide-react';
import { ANIMALS, ANIMAL_LIST } from '../data/farmCatalog.ts';
import type { AnimalId, CoopSlotState } from '../types/farm.ts';
import { EggToHatchIcon, IngredientIcon } from './FarmIcons.tsx';

interface CoopSectionProps {
  coopSlots: CoopSlotState[];
  eggsToHatch: Record<AnimalId, number>;
  selectedAnimal: AnimalId;
  coins: number;
  now: number;
  onSelectAnimal: (id: AnimalId) => void;
  onBuyEgg: (id: AnimalId) => void;
  onPlaceEgg: (slotId: number, animalId: AnimalId) => void;
  onCollectProduct: (slotId: number) => void;
}

export function CoopSection({
  coopSlots,
  eggsToHatch,
  selectedAnimal,
  coins,
  now,
  onSelectAnimal,
  onBuyEgg,
  onPlaceEgg,
  onCollectProduct,
}: CoopSectionProps) {
  const activeAnimal = ANIMALS[selectedAnimal];
  const readyCount = coopSlots.filter((s) => s.stage === 'ready').length;

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FEF3C7] text-[#B45309]">
            <Egg className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#3F2E1E]">
              คอกสัตว์ฟาร์ม
            </h2>
            <p className="text-xs text-[#76614D] tabular-nums">
              ซื้อไข่มาฟัก รอสัตว์โต แล้วเก็บไข่สดใช้ทำอาหาร
              {readyCount > 0 && (
                <span className="ml-1 font-semibold text-[#B45309]">
                  (พร้อมเก็บ {readyCount})
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Animal Egg Selector Strip */}
      <div className="flex flex-wrap gap-2">
        {ANIMAL_LIST.map((animal) => {
          const owned = eggsToHatch[animal.id] || 0;
          const isSelected = selectedAnimal === animal.id;
          return (
            <div key={animal.id} className="flex items-center overflow-hidden rounded-2xl border-2 border-[#EAE0CE] bg-white">
              <button
                type="button"
                onClick={() => onSelectAnimal(animal.id)}
                className={`flex min-h-[46px] items-center gap-2 px-3 py-1.5 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#FEF3C7] text-[#92400E]'
                    : 'bg-white text-[#3F2E1E] hover:bg-[#FFF8EC]'
                }`}
              >
                <img
                  src={animal.imageUrl}
                  alt={animal.name}
                  referrerPolicy="no-referrer"
                  className="h-8 w-8 shrink-0 rounded-full border border-[#EAE0CE] object-cover"
                />
                <div className="leading-tight">
                  <div className="text-xs font-semibold whitespace-nowrap">{animal.name}</div>
                  <div className="text-[11px] text-[#76614D] tabular-nums whitespace-nowrap">
                    ไข่ฟัก x{owned}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onBuyEgg(animal.id)}
                disabled={coins < animal.eggPrice}
                title={`ซื้อ${animal.eggName} ${animal.eggPrice} บาท`}
                className="flex min-h-[46px] items-center gap-1 border-l border-[#EAE0CE] bg-[#FFF8EC] px-2.5 text-[11px] font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                <ShoppingBasket className="h-3.5 w-3.5 shrink-0" />
                <span className="tabular-nums">{animal.eggPrice}฿</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* 6 Animal Nest Slots */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {coopSlots.map((slot) => {
          const animal = slot.animalId ? ANIMALS[slot.animalId] : null;
          let progressPct = 0;
          let secsLeft = 0;

          if ((slot.stage === 'hatching' || slot.stage === 'producing') && slot.startedAt && slot.readyAt) {
            const totalMs = Math.max(1000, slot.readyAt - slot.startedAt);
            const elapsed = Math.max(0, now - slot.startedAt);
            progressPct = Math.min(100, Math.round((elapsed / totalMs) * 100));
            secsLeft = Math.max(0, Math.ceil((slot.readyAt - now) / 1000));
          }

          return (
            <div
              key={slot.id}
              className={`flex min-h-[178px] flex-col items-center justify-between rounded-3xl border-2 p-3 text-center transition-colors ${
                slot.stage === 'ready'
                  ? 'border-[#F59E0B] bg-[#FFFBEB]'
                  : slot.stage === 'hatching'
                    ? 'border-[#FCD34D] bg-[#FEFCE8]'
                    : slot.stage === 'producing'
                      ? 'border-[#E5D7BC] bg-white'
                      : 'border-dashed border-[#D9C7A8] bg-[#FFF8EC]/80'
              }`}
            >
              <div className="flex flex-1 flex-col items-center justify-center gap-1.5">
                {slot.stage === 'empty' && (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/90 text-[#B48C56]">
                      <Plus className="h-6 w-6" />
                    </div>
                    <p className="text-xs font-medium text-[#76614D]">รังว่าง</p>
                  </>
                )}

                {slot.stage === 'hatching' && animal && (
                  <>
                    <div className="animate-farm-wobble flex h-12 w-12 items-center justify-center">
                      <EggToHatchIcon id={animal.id} className="h-12 w-12" />
                    </div>
                    <p className="text-xs font-semibold text-[#92400E]">
                      กำลังฟัก{animal.eggName}
                    </p>
                    <div className="w-full max-w-[120px] space-y-1">
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#FDE68A]/70">
                        <div
                          className="h-full rounded-full bg-[#D97706] transition-[width] duration-150"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <p className="text-[11px] font-medium text-[#76614D] tabular-nums">
                        ฟักใน {secsLeft} วิ
                      </p>
                    </div>
                  </>
                )}

                {slot.stage === 'producing' && animal && (
                  <>
                    <img
                      src={animal.imageUrl}
                      alt={animal.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-14 rounded-2xl border border-[#EAE0CE] object-cover"
                    />
                    <p className="text-xs font-semibold text-[#3F2E1E]">{animal.name}</p>
                    <div className="w-full max-w-[120px] space-y-1">
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE0CE]">
                        <div
                          className="h-full rounded-full bg-[#F59E0B] transition-[width] duration-150"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <p className="text-[11px] font-medium text-[#76614D] tabular-nums">
                        ออกไข่อีก {secsLeft} วิ
                      </p>
                    </div>
                  </>
                )}

                {slot.stage === 'ready' && animal && (
                  <>
                    <div className="relative">
                      <img
                        src={animal.imageUrl}
                        alt={animal.name}
                        referrerPolicy="no-referrer"
                        className="h-14 w-14 rounded-2xl border-2 border-[#F59E0B] object-cover"
                      />
                      <div className="animate-farm-bounce-soft absolute -bottom-1 -right-2">
                        <IngredientIcon id={animal.produceItem} className="h-8 w-8" />
                      </div>
                    </div>
                    <p className="mt-1 text-xs font-bold text-[#B45309]">
                      มีไข่สดพร้อมเก็บ!
                    </p>
                  </>
                )}
              </div>

              {/* Action Button */}
              <div className="mt-2 w-full">
                {slot.stage === 'empty' && (
                  <button
                    type="button"
                    onClick={() => onPlaceEgg(slot.id, selectedAnimal)}
                    className="min-h-[44px] w-full rounded-2xl bg-[#D97706] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#B45309] active:scale-[0.98]"
                  >
                    {(eggsToHatch[selectedAnimal] || 0) > 0
                      ? `วาง${activeAnimal.eggName}`
                      : `ซื้อและฟัก (${activeAnimal.eggPrice}฿)`}
                  </button>
                )}

                {slot.stage === 'hatching' && (
                  <div className="flex min-h-[44px] items-center justify-center rounded-2xl bg-[#FEF3C7] text-xs font-medium text-[#92400E] tabular-nums">
                    ฟักไข่ {progressPct}%
                  </div>
                )}

                {slot.stage === 'producing' && (
                  <div className="flex min-h-[44px] items-center justify-center rounded-2xl bg-[#EAE0CE]/60 text-xs font-medium text-[#76614D] tabular-nums">
                    กำลังวางไข่ {progressPct}%
                  </div>
                )}

                {slot.stage === 'ready' && animal && (
                  <button
                    type="button"
                    onClick={() => onCollectProduct(slot.id)}
                    className="min-h-[44px] w-full rounded-2xl bg-[#D97706] px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#B45309] active:scale-[0.98]"
                  >
                    เก็บไข่ +{animal.produceYield}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
