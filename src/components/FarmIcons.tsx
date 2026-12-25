import type { AnimalId, IngredientId, RecipeId } from '../types/farm.ts';

export function IngredientIcon({
  id,
  className = 'h-8 w-8',
}: {
  id: IngredientId;
  className?: string;
}) {
  switch (id) {
    case 'tomato':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <circle cx="24" cy="27" r="15" fill="#EF4444" stroke="#991B1B" strokeWidth="2.5" />
          <ellipse cx="19" cy="22" rx="4" ry="2.5" fill="#FCA5A5" transform="rotate(-25 19 22)" />
          <path d="M24 12 C21 8, 17 10, 18 14 C21 13, 24 14, 24 14 C24 14, 27 13, 30 14 C31 10, 27 8, 24 12 Z" fill="#16A34A" stroke="#14532D" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M24 12 V7" stroke="#14532D" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'lettuce':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M12 29 C8 20, 14 10, 24 11 C34 10, 40 20, 36 29 C35 37, 29 40, 24 40 C19 40, 13 37, 12 29 Z" fill="#22C55E" stroke="#14532D" strokeWidth="2.5" />
          <path d="M17 28 C16 21, 20 16, 24 16 C28 16, 32 21, 31 28 C30 34, 27 37, 24 37 C21 37, 18 34, 17 28 Z" fill="#86EFAC" />
          <path d="M24 37 V20 M24 27 L19 22 M24 26 L29 21" stroke="#15803D" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'carrot':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 15 C20 9, 15 10, 18 16 M24 15 C24 7, 24 7, 24 14 M24 15 C28 9, 33 10, 30 16" stroke="#16A34A" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M17 17 C17 13, 31 13, 31 17 L25.5 40 C25 42, 23 42, 22.5 40 L17 17 Z" fill="#F97316" stroke="#9A3412" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M21 22 H26 M20 29 H24" stroke="#FDBA74" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'rice':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M20 38 C20 27, 24 16, 32 10" stroke="#A16207" strokeWidth="2.5" strokeLinecap="round" fill="none" />
          <ellipse cx="26" cy="18" rx="4.5" ry="2.6" fill="#FACC15" stroke="#854D0E" strokeWidth="1.6" transform="rotate(-35 26 18)" />
          <ellipse cx="32" cy="14" rx="4.5" ry="2.6" fill="#FDE047" stroke="#854D0E" strokeWidth="1.6" transform="rotate(-20 32 14)" />
          <ellipse cx="23" cy="24" rx="4.5" ry="2.6" fill="#FACC15" stroke="#854D0E" strokeWidth="1.6" transform="rotate(-40 23 24)" />
          <ellipse cx="18" cy="20" rx="4.5" ry="2.6" fill="#FDE047" stroke="#854D0E" strokeWidth="1.6" transform="rotate(35 18 20)" />
          <ellipse cx="17" cy="28" rx="4.5" ry="2.6" fill="#FACC15" stroke="#854D0E" strokeWidth="1.6" transform="rotate(28 17 28)" />
          <ellipse cx="28" cy="28" rx="4.5" ry="2.6" fill="#FEF08A" stroke="#854D0E" strokeWidth="1.6" transform="rotate(-15 28 28)" />
        </svg>
      );
    case 'chickenEgg':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 9 C15 9, 11 22, 11 29 C11 36, 17 40, 24 40 C31 40, 37 36, 37 29 C37 22, 33 9, 24 9 Z" fill="#FFF8E7" stroke="#B45309" strokeWidth="2.5" />
          <ellipse cx="19" cy="21" rx="3" ry="5" fill="#FFFFFF" opacity="0.85" transform="rotate(15 19 21)" />
        </svg>
      );
    case 'duckEgg':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 8 C14 8, 10 21, 10 29 C10 37, 16 41, 24 41 C32 41, 38 37, 38 29 C38 21, 34 8, 24 8 Z" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2.5" />
          <ellipse cx="19" cy="20" rx="3.2" ry="5.5" fill="#FFFFFF" opacity="0.8" transform="rotate(15 19 20)" />
        </svg>
      );
    case 'quailEgg':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M24 10 C16 10, 12 22, 12 29 C12 36, 17 40, 24 40 C31 40, 36 36, 36 29 C36 22, 32 10, 24 10 Z" fill="#FEF3C7" stroke="#92400E" strokeWidth="2.5" />
          <circle cx="20" cy="21" r="2.2" fill="#92400E" />
          <circle cx="28" cy="25" r="2.6" fill="#78350F" />
          <circle cx="22" cy="31" r="1.9" fill="#92400E" />
          <circle cx="27" cy="17" r="1.5" fill="#92400E" />
          <circle cx="17" cy="29" r="1.6" fill="#78350F" />
        </svg>
      );
    case 'bread':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M12 20 C8 14, 14 10, 24 10 C34 10, 40 14, 36 20 L35 37 C35 39, 33 40, 31 40 H17 C15 40, 13 39, 13 37 L12 20 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M16 19 C16 16, 20 14, 24 14 C28 14, 32 16, 32 19 L31 35 H17 L16 19 Z" fill="#FFFBEB" />
        </svg>
      );
    case 'milk':
      return (
        <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
          <path d="M17 16 L20 10 H28 L31 16 L34 21 V38 C34 40, 32 41, 30 41 H18 C16 41, 14 40, 14 38 V21 L17 16 Z" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="18" y="8" width="12" height="4" rx="2" fill="#38BDF8" stroke="#0369A1" strokeWidth="2" />
          <rect x="15" y="25" width="18" height="9" fill="#BAE6FD" />
        </svg>
      );
  }
}

export function EggToHatchIcon({
  id,
  className = 'h-12 w-12',
}: {
  id: AnimalId;
  className?: string;
}) {
  if (id === 'chicken') return <IngredientIcon id="chickenEgg" className={className} />;
  if (id === 'duck') return <IngredientIcon id="duckEgg" className={className} />;
  return <IngredientIcon id="quailEgg" className={className} />;
}

export function RecipeIcon({
  id,
  className = 'h-12 w-12',
}: {
  id: RecipeId;
  className?: string;
}) {
  switch (id) {
    case 'freshSalad':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <circle cx="20" cy="24" r="9" fill="#4ADE80" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="35" cy="23" r="9" fill="#22C55E" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="27" cy="20" r="8" fill="#86EFAC" stroke="#15803D" strokeWidth="2.2" />
          <circle cx="22" cy="26" r="5" fill="#EF4444" stroke="#991B1B" strokeWidth="1.8" />
          <circle cx="34" cy="27" r="4.8" fill="#FB923C" stroke="#9A3412" strokeWidth="1.8" />
          <path d="M9 28 H47 C47 40, 39 46, 28 46 C17 46, 9 40, 9 28 Z" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M13 33 H43" stroke="#FDE68A" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'omeletRice':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <ellipse cx="28" cy="34" rx="22" ry="13" fill="#FFFFFF" stroke="#B45309" strokeWidth="2.5" />
          <ellipse cx="28" cy="30" rx="16" ry="9" fill="#FEF3C7" />
          <ellipse cx="28" cy="26" rx="14" ry="8.5" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.2" />
          <path d="M22 25 C25 22, 31 28, 34 25" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'eggSandwich':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <path d="M10 38 L28 14 L46 38 Z" fill="#FDE68A" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M12 31 H44" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
          <path d="M15 26 H41" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="28" cy="26" r="4.5" fill="#F59E0B" />
          <path d="M10 38 H46 V42 C46 44, 44 45, 42 45 H14 C12 45, 10 44, 10 42 Z" fill="#FCD34D" stroke="#92400E" strokeWidth="2.5" strokeLinejoin="round" />
        </svg>
      );
    case 'carrotSoup':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <path d="M20 14 Q23 10 20 7" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M29 14 Q32 10 29 7" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M37 15 Q40 11 37 8" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <ellipse cx="28" cy="24" rx="19" ry="7" fill="#FB923C" stroke="#9A3412" strokeWidth="2.4" />
          <ellipse cx="28" cy="24" rx="11" ry="3.5" fill="#FED7AA" />
          <path d="M9 24 C9 39, 17 46, 28 46 C39 46, 47 39, 47 24" fill="#FFFFFF" stroke="#9A3412" strokeWidth="2.5" />
          <ellipse cx="28" cy="24" rx="18" ry="6" fill="none" stroke="#9A3412" strokeWidth="2.2" />
          <path d="M15 34 Q28 40 41 34" stroke="#FDBA74" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'quailRiceBowl':
      return (
        <svg viewBox="0 0 56 56" className={className} aria-hidden="true">
          <ellipse cx="28" cy="25" rx="17" ry="8" fill="#FFFBEB" stroke="#92400E" strokeWidth="2" />
          <circle cx="21" cy="22" r="5" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.8" />
          <circle cx="21" cy="22" r="2.3" fill="#F59E0B" />
          <circle cx="34" cy="21" r="5" fill="#FFFFFF" stroke="#B45309" strokeWidth="1.8" />
          <circle cx="34" cy="21" r="2.3" fill="#F59E0B" />
          <circle cx="28" cy="26" r="3.4" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          <path d="M9 26 H47 C47 40, 39 47, 28 47 C17 47, 9 40, 9 26 Z" fill="#E11D48" stroke="#881337" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 34 H42" stroke="#FDA4AF" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CustomerAvatar({
  bg,
  hair,
  className = 'h-12 w-12',
}: {
  bg: string;
  hair: string;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22" fill={bg} stroke="#EAE0CE" strokeWidth="2" />
      <path d="M11 40 C13 33, 18 31, 24 31 C30 31, 35 33, 37 40" fill="#FFFFFF" stroke="#3F2E1E" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="22" r="10.5" fill="#FDE6CC" stroke="#3F2E1E" strokeWidth="2" />
      <path d="M13.5 21 C13.5 12, 34.5 12, 34.5 21 C31 17, 17 17, 13.5 21 Z" fill={hair} />
      <circle cx="20.5" cy="22.5" r="1.5" fill="#3F2E1E" />
      <circle cx="27.5" cy="22.5" r="1.5" fill="#3F2E1E" />
      <circle cx="17.5" cy="25" r="1.8" fill="#FDA4AF" opacity="0.65" />
      <circle cx="30.5" cy="25" r="1.8" fill="#FDA4AF" opacity="0.65" />
      <path d="M21 26.5 Q24 29.5 27 26.5" stroke="#3F2E1E" strokeWidth="1.8" strokeLinecap="round" fill="none" />
    </svg>
  );
}
