import {send} from '@datawallet/bus-stop';
import {ExtendTrial} from '@datawallet/bus-stop/lib/messages/company';
import checklistItems from '@datawallet/common/shared/checklist';
import {updateSettings} from '../models/company';

export default async function handleChecklistItems(
  {oldCompany, oldCompanyApiSettings},
  {newCompany, newCompanyApiSettings},
) {
  const newlyDoneItems = checklistItems.filter(item => {
    if (
      item.checked({company: oldCompany, apiSettings: oldCompanyApiSettings})
    ) {
      return false;
    }

    if (
      oldCompany.settings.doneChecklistItems &&
      oldCompany.settings.doneChecklistItems.includes(item.textId)
    ) {
      return false;
    }

    if (
      item.checked({company: newCompany, apiSettings: newCompanyApiSettings})
    ) {
      return true;
    }

    return false;
  });

  await updateSettings(newCompany.id, {
    ...newCompany.settings,
    doneChecklistItems: (newCompany.settings.doneChecklistItems || []).concat(
      newlyDoneItems.map(({textId}) => textId),
    ),
  });

  await Promise.all(
    newlyDoneItems.map(({trialDaysEarned: days}) =>
      send(ExtendTrial.serialize({id: newCompany.id, days})),
    ),
  );
}
