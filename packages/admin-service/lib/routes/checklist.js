import {Router} from 'express';
// import {send} from '@datawallet/bus-stop';
// import {ExtendTrial} from '@datawallet/bus-stop/lib/messages/company';
import {items, validSettings} from '@datawallet/common/shared/checklist';
import {updateSettings, findById} from '../models/company';
import jwtAuthenticate from '../utils/jwt-authenticate';

export async function handleChecklistItems(
  companyId,
  oldCompany,
  newCompany,
  // {correlationId},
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

  const newlyDoneItems = items.filter(item => {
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

  // const totalDaysExtended = newlyDoneItems
  //   .map(({trialDaysEarned}) => trialDaysEarned)
  //   .reduce((acc, curr) => acc + curr, 0);
  // if (totalDaysExtended === 0) {
  //   return;
  // }

  // await send(
  //   ExtendTrial.serialize({
  //     id: newCompany.id,
  //     days: totalDaysExtended,
  //     correlationId,
  //   }),
  // );
}

const router = Router();

router.use(jwtAuthenticate).post('/:itemId', async (req, res) => {
  const {
    user: {companyId},
    params: {itemId},
  } = req;
  if (!validSettings[itemId]) {
    res.status(400).json({message: 'Invalid checklist setting specified.'});
    return;
  }

  const company = await findById(companyId);
  const checklistState = company.settings.checklistState || {};
  const newCompany = await updateSettings(companyId, {
    ...company.settings,
    // todo: do we want to store stuff here. If so let's validate
    // properties
    checklistState: {
      ...checklistState,
      [itemId]: true,
    },
  });

  await handleChecklistItems(companyId, company, newCompany, {
    correlationId: req.traceId,
  });
  res.json(newCompany);
});

export default router;
