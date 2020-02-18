import {send} from '@datawallet/bus-stop';
import {ExtendTrial} from '@datawallet/bus-stop/lib/messages/company';
import checklistItems from '@datawallet/common/shared/checklist';
import {updateSettings} from '../models/company';

export default async function handleChecklistItems(
  companyId,
  oldCompany,
  newCompany,
) {
  const {
    settings: oldSettings,
    personalization: oldPersonalization,
    apiSettings: oldApiSettings,
  } = oldCompany;
  const {
    settings: newSettings,
    personalization: newPersonalization,
    apiSettings: newApiSettings,
  } = newCompany;

  const newlyDoneItems = checklistItems.filter(item => {
    if (
      item.checked({
        personalization: oldPersonalization,
        settings: oldSettings,
        apiSettings: oldApiSettings,
      })
    ) {
      return false;
    }

    if (
      oldSettings.doneChecklistItems &&
      oldSettings.doneChecklistItems.includes(item.textId)
    ) {
      return false;
    }

    if (
      item.checked({
        settings: newSettings,
        personalization: newPersonalization,
        apiSettings: newApiSettings,
      })
    ) {
      return true;
    }

    return false;
  });

  await updateSettings(companyId, {
    ...newSettings,
    doneChecklistItems: (newSettings.doneChecklistItems || []).concat(
      newlyDoneItems.map(({textId}) => textId),
    ),
  });

  await Promise.all(
    newlyDoneItems.map(({trialDaysEarned: days}) =>
      send(ExtendTrial.serialize({id: newCompany.id, days})),
    ),
  );
}
