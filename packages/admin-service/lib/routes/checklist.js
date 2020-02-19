import addDays from 'date-fns/addDays';
import {send} from '@datawallet/bus-stop';
import {ExtendTrial} from '@datawallet/bus-stop/lib/messages/company';
import checklistItems from '@datawallet/common/shared/checklist';
import {updateSettings, updateTrialEnds} from '../models/company';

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

  const totalDaysExtended = newlyDoneItems
    .map(({trialDaysEarned}) => trialDaysEarned)
    .reduce((acc, curr) => acc + curr, 0);
  await Promise.all([
    send(ExtendTrial.serialize({id: newCompany.id, days: totalDaysExtended})),
    // TODO: this needs to change when I see how
    // we're implementing trial dates/payment dates/etc
    updateTrialEnds(
      companyId,
      addDays(newCompany.trialEnds, totalDaysExtended),
    ),
  ]);
}
