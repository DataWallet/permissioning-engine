import {THIRD_PARTY_TYPES} from '@datawallet/constants/ccpa';
import {getAllByUserId as getBusinessCategories} from '../models/business-category';

// eslint-disable-next-line import/prefer-default-export
export async function getBusinessCategoriesForUser({userId, companyId}) {
  const [sale, share] = await Promise.all([
    getBusinessCategories({
      companyId,
      userId,
      type: THIRD_PARTY_TYPES.BUYERS,
    }),
    getBusinessCategories({
      companyId,
      userId,
      type: THIRD_PARTY_TYPES.SHARES,
    }),
  ]);

  return {sale, share};
}
