export const CCPA_PI_TAGS = [
  'Identifiers',
  'Protected Class Data (race, color, origin etc.)',
  'Commercial Information',
  'Biometric information',
  'Internet & Network Activity',
  'Geolocation',
  'Sensory',
  'Professional & Employment',
  'Education',
  'Inferences (Derived Insights)',
  'Other',
];

export const THIRD_PARTY_CATEGORIES = [
  'Advertising/Marketing agencies',
  'Shipping & packaging',
  'Legal',
  'Health care',
  'Mobility',
  'Data analytics',
  'Insurance',
  'Financial Institutions',
  'Advertising networks',
  'Internet service providers',
  'Government entities',
  'Operating systems and platforms',
  'Social networks',
  'Consumer data resellers',
];

export const THIRD_PARTY_TYPES = {BUYERS: 'buyers', SHARES: 'shares'};

export const REGISTRATION_INTENTS = {
  PURCHASE: 'purchase',
  TRIAL: 'trial',
};

export const PLAN_IDS = {
  TIER_1: 'essentials',
  TIER_2: 'professional',
  TIER_3: 'enterprise',
};

export const BANNER_LOCATIONS = {
  NOWHERE: 'Hidden',
  CA: 'California',
  US: 'United States',
  WORLDWIDE: 'Worldwide',
};

export const PLAN_PERIODS = {
  monthly: 'monthly',
  yearly: 'yearly',
};

export const STRIPE_PLAN_IDS = {
  ESSENTIALS_MONTHLY:
    process.env.STRIPE_PLAN_ID_ESSENTIALS_MONTHLY || 'essentials_monthly',
  ESSENTIALS_YEARLY:
    process.env.STRIPE_PLAN_ID_ESSENTIALS_YEARLY || 'essentials_yearly',
  PROFESSIONAL_MONTHLY:
    process.env.STRIPE_PLAN_ID_PROFESSIONAL_MONTHLY || 'professional_monthly',
  PROFESSIONAL_YEARLY:
    process.env.STRIPE_PLAN_ID_PROFESSIONAL_YEARLY || 'professional_yearly',
};

export function getTierFromPlanId(planId) {
  const isTierOne =
    !planId ||
    [
      STRIPE_PLAN_IDS.ESSENTIALS_MONTHLY,
      STRIPE_PLAN_IDS.ESSENTIALS_YEARLY,
    ].includes(planId);

  if (isTierOne) {
    return PLAN_IDS.TIER_1;
  }

  const isTierTwo = [
    STRIPE_PLAN_IDS.PROFESSIONAL_MONTHLY,
    STRIPE_PLAN_IDS.PROFESSIONAL_YEARLY,
  ].includes(planId);

  if (isTierTwo) {
    return PLAN_IDS.TIER_2;
  }

  return PLAN_IDS.TIER_3;
}

export function isUpgrade(oldPlanId, newPlanId) {
  const oldTier = getTierFromPlanId(oldPlanId);
  const newTier = getTierFromPlanId(newPlanId);

  if (oldTier === PLAN_IDS.TIER_2) {
    return newTier === PLAN_IDS.TIER_3;
  }
  if (oldTier === PLAN_IDS.TIER_1) {
    return newTier === PLAN_IDS.TIER_2 || newTier === PLAN_IDS.TIER_3;
  }
  return false;
}

export function isDowngrade(oldPlanId, newPlanId) {
  const oldTier = getTierFromPlanId(oldPlanId);
  const newTier = getTierFromPlanId(newPlanId);

  if (oldTier === PLAN_IDS.TIER_2) {
    return newTier === PLAN_IDS.TIER_1;
  }
  if (oldTier === PLAN_IDS.TIER_3) {
    return newTier === PLAN_IDS.TIER_1 || newTier === PLAN_IDS.TIER_2;
  }
  return false;
}
