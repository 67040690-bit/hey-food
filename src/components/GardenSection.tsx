import { Droplets, Plus, ShoppingBasket, Sprout } from 'lucide-react';
import { CROPS, CROP_LIST } from '../data/farmCatalog.ts';
import type { CropId, PlotState } from '../types/farm.ts';
import { IngredientIcon } from './FarmIcons.tsx';

interface GardenSectionProps {
  plots: PlotState[];
  seeds: Record<CropId, number>;
  selectedSeed: CropId;
  coins: number;
  now: number;
  onSelectSeed: (id: CropId) => void;
  onBuySeed: (id: CropId) => void;
  onPlant: (plotId: number, cropId: CropId) => void;
  onWater: (plotId: number) => void;
  onHarvest: (plotId: number) => void;
}

export function GardenSection({
  plots,
  seeds,
  selectedSeed,
  coins,
  now,
  onSelectSeed,
  onBuySeed,
  onPlant,
  onWater,
  onHarvest,
}: GardenSectionProps) {
  const activeCrop = CROPS[selectedSeed];
  const readyCount = plots.filter((p) => p.stage === 'ready').length;
  const thirstyCount = plots.filter((p) => p.stage === 'needsWater').length;

  return (
    <section className="space-y-4">
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#DCFCE7] text-[#15803D]">
            <Sprout className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-xl font-semibold text-[#3F2E1E]">
              แปลงปลูกผัก
            </h2>
            <p className="text-xs text-[#76614D] tabular-nums">
              เลือกเมล็ด แล้วกดปลูก · รดน้ำ · เก็บเกี่ยว
              {readyCount > 0 && (
                <span className="ml-1 font-semibold text-[#15803D]">
                  (พร้อมเก็บ {readyCount})
                </span>
              )}
              {thirstyCount > 0 && readyCount === 0 && (
                <span className="ml-1 font-semibold text-[#0284C7]">
                  (รอรดน้ำ {thirstyCount})
                </span>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Seed Selector Strip */}
      <div className="flex flex-wrap gap-2">
        {CROP_LIST.map((crop) => {
          const owned = seeds[crop.id] || 0;
          const isSelected = selectedSeed === crop.id;
          return (
            <div key={crop.id} className="flex items-center overflow-hidden rounded-2xl border-2 border-[#EAE0CE] bg-white">
              <button
                type="button"
                onClick={() => onSelectSeed(crop.id)}
                className={`flex min-h-[46px] items-center gap-2 px-3 py-1.5 text-left transition-colors ${
                  isSelected
                    ? 'bg-[#DCFCE7] text-[#14532D]'
                    : 'bg-white text-[#3F2E1E] hover:bg-[#FFF8EC]'
                }`}
              >
                <IngredientIcon id={crop.harvestItem} className="h-7 w-7 shrink-0" />
                <div className="leading-tight">
                  <div className="text-xs font-semibold whitespace-nowrap">{crop.name}</div>
                  <div className="text-[11px] text-[#76614D] tabular-nums whitespace-nowrap">
                    เมล็ด x{owned}
                  </div>
                </div>
              </button>
              <button
                type="button"
                onClick={() => onBuySeed(crop.id)}
                disabled={coins < crop.seedPrice}
                title={`ซื้อ${crop.seedName} ${crop.seedPrice} บาท`}
                className="flex min-h-[46px] items-center gap-1 border-l border-[#EAE0CE] bg-[#FFF8EC] px-2.5 text-[11px] font-semibold text-[#B45309] transition-colors hover:bg-[#FEF3C7] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap"
              >
                <ShoppingBasket className="h-3.5 w-3.5 shrink-0" />
                <span className="tabular-nums">{crop.seedPrice}฿</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* 6 Garden Plots Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {plots.map((plot) => {
          const crop = plot.cropId ? CROPS[plot.cropId] : null;
          let progressPct = 0;
          let secsLeft = 0;

          if (plot.stage === 'growing' && crop && plot.wateredAt && plot.readyAt) {
            const totalMs = Math.max(1000, plot.readyAt - plot.wateredAt);
            const elapsed = Math.max(0, now - plot.wateredAt);
            progressPct = Math.min(100, Math.round((elapsed / totalMs) * 100));
            secsLeft = Math.max(0, Math.ceil((plot.readyAt - now) / 1000));
          }

          return (
            <div
              key={plot.id}
              className={`flex min-h-[168px] flex-col items-center justify-between rounded-3xl border-2 p-3 text-center transition-colors ${
                plot.stage === 'ready'
                  ? 'border-[#16A34A] bg-[#F0FDF4]'
                  : plot.stage === 'needsWater'
                    ? 'border-[#38BDF8] bg-[#F0F9FF]'
                    : plot.stage === 'growing'
                      ? 'border-[#D9C7A8] bg-[#FFF8EC]'
                      : 'border-dashed border-[#D9C7A8] bg-[#F7EFE1]/70'
              }`}
            >
              {/* Plot Visual */}
              <div className="flex flex-1 flex-col items-center justify-center gap-1.5">
                {plot.stage === 'empty' && (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/80 text-[#A08463]">
                      <Plus className="h-6 w-6" />
                    </div>
                    <p className="text-xs font-medium text-[#76614D]">แปลงว่าง</p>
                  </>
                )}

                {plot.stage === 'needsWater' && crop && (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E0F2FE]">
                      <Droplets className="h-7 w-7 animate-farm-bounce-soft text-[#0284C7]" />
                    </div>
                    <p className="text-xs font-semibold text-[#0369A1]">
                      {crop.name} รอน้ำ!
                    </p>
                  </>
                )}

                {plot.stage === 'growing' && crop && (
                  <>
                    <div className="flex h-12 w-12 items-center justify-center opacity-85">
                      <IngredientIcon id={crop.harvestItem} className="h-10 w-10" />
                    </div>
                    <p className="text-xs font-semibold text-[#3F2E1E]">{crop.name}</p>
                    <div className="w-full max-w-[120px] space-y-1">
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#EAE0CE]">
                        <div
                          className="h-full rounded-full bg-[#16A34A] transition-[width] duration-150"
                          style={{ width: `${progressPct}%` }}
                        />
                      </div>
                      <p className="text-[11px] font-medium text-[#76614D] tabular-nums">
                        โตอีก {secsLeft} วิ
                      </p>
                    </div>
                  </>
                )}

                {plot.stage === 'ready' && crop && (
                  <>
                    <div className="animate-farm-bounce-soft flex h-12 w-12 items-center justify-center">
                      <IngredientIcon id={crop.harvestItem} className="h-12 w-12" />
                    </div>
                    <p className="text-xs font-bold text-[#15803D]">
                      {crop.name} สุกแล้ว!
                    </p>
                  </>
                )}
              </div>

              {/* Action Button */}
              <div className="mt-2 w-full">
                {plot.stage === 'empty' && (
                  <button
                    type="button"
                    onClick={() => onPlant(plot.id, selectedSeed)}
                    className="min-h-[44px] w-full rounded-2xl bg-[#16A34A] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#15803D] active:scale-[0.98]"
                  >
                    {(seeds[selectedSeed] || 0) > 0
                      ? `ปลูก${activeCrop.name}`
                      : `ซื้อและปลูก (${activeCrop.seedPrice}฿)`}
                  </button>
                )}

                {plot.stage === 'needsWater' && (
                  <button
                    type="button"
                    onClick={() => onWater(plot.id)}
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-2xl bg-[#0284C7] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0369A1] active:scale-[0.98]"
                  >
                    <Droplets className="h-4 w-4 shrink-0" />
                    <span>รดน้ำเลย</span>
                  </button>
                )}

                {plot.stage === 'growing' && (
                  <div className="flex min-h-[44px] items-center justify-center rounded-2xl bg-[#EAE0CE]/60 text-xs font-medium text-[#76614D] tabular-nums">
                    กำลังโต {progressPct}%
                  </div>
                )}

                {plot.stage === 'ready' && crop && (
                  <button
                    type="button"
                    onClick={() => onHarvest(plot.id)}
                    className="min-h-[44px] w-full rounded-2xl bg-[#16A34A] px-3 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#15803D] active:scale-[0.98]"
                  >
                    เก็บเกี่ยว +{crop.harvestYield}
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
