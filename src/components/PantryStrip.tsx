import { INGREDIENT_LIST } from '../data/farmCatalog.ts';
import type { IngredientId } from '../types/farm.ts';
import { IngredientIcon } from './FarmIcons.tsx';

interface PantryStripProps {
  inventory: Record<IngredientId, number>;
  onOpenShop: () => void;
}

export function PantryStrip({ inventory, onOpenShop }: PantryStripProps) {
  return (
    <div className="rounded-3xl border-2 border-[#EAE0CE] bg-white p-3.5">
      <div className="mb-2 flex items-center justify-between gap-2 px-1">
        <span className="text-xs font-bold text-[#76614D]">
          คลังวัตถุดิบเรียลไทม์
        </span>
        <button
          type="button"
          onClick={onOpenShop}
          className="text-xs font-semibold text-[#0284C7] hover:underline whitespace-nowrap"
        >
          เติมวัตถุดิบ +
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
        {INGREDIENT_LIST.map((item) => {
          const count = inventory[item.id] || 0;
          const isEmpty = count === 0;
          return (
            <div
              key={item.id}
              className={`flex flex-col items-center gap-0.5 rounded-2xl px-2 py-2 text-center ${
                isEmpty ? 'bg-[#FFE4E6]/60' : 'bg-[#FFF8EC]'
              }`}
            >
              <IngredientIcon id={item.id} className="h-7 w-7" />
              <span className="w-full truncate text-[10px] font-medium text-[#76614D]">
                {item.name}
              </span>
              <span
                className={`font-display text-sm font-bold tabular-nums leading-none ${
                  isEmpty ? 'text-[#BE123C]' : 'text-[#3F2E1E]'
                }`}
              >
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
