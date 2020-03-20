import {Router} from 'express';
// import {send} from '@datawallet/bus-stop';
// import {ExtendTrial} from '@datawallet/bus-stop/lib/messages/company';
import {items, validSettings} from '@datawallet/common/shared/checklist';
import jwtAuthenticate from '@datawallet/common/node/express-middleware/jwt-authenticate';
import {findById, updateChecklistState} from '../models/company';
import sendEvent, {EVENTS} from '../utils/send-event';
import {findCompanyOwner} from '../models/user';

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
    checklistState: oldChecklistState,
  } = oldCompany;
  const {
    settings: newSettings,
    personalization: newPersonalization,
    apiSettings: newApiSettings,
    checklistState: newChecklistState,
  } = newCompany;

  const newlyDoneItems = items.filter(item => {
    if (
      item.checked({
        personalization: oldPersonalization,
        settings: oldSettings,
        apiSettings: oldApiSettings,
        checklistState: oldChecklistState,
      })
    ) {
      return false;
    }

    if (oldChecklistState && oldChecklistState[item.textId]) {
      return false;
    }

    if (
      item.checked({
        settings: newSettings,
        personalization: newPersonalization,
        apiSettings: newApiSettings,
        checklistState: newChecklistState,
      })
    ) {
      return true;
    }

    return false;
  });

  await updateChecklistState(
    companyId,
    newlyDoneItems.reduce(
      (acc, {textId}) => ({
        ...acc,
        [textId]: true,
      }),
      oldChecklistState || {},
    ),
  );

  sendEvent(EVENTS.checklist_items_modified, {
    userId: (await findCompanyOwner(companyId)).id,
  });

  // TODO: uncomment this when we start extending trials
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

router.use(jwtAuthenticate).post('/', async (req, res) => {
  const {
    user: {companyId},
    body: {itemId},
  } = req;
  if (!validSettings[itemId]) {
    res.status(400).json({message: 'Invalid checklist setting specified.'});
    return;
  }

  const company = await findById(companyId);
  const checklistState = company.checklistState || {};
  const newCompany = await updateChecklistState(companyId, {
    ...checklistState,
    [itemId]: true,
  });

  sendEvent(EVENTS.checklist_items_modified, {
    userId: (await findCompanyOwner(companyId)).id,
  });
  res.json(newCompany);
});

export default router;
