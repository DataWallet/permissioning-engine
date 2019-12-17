import draftTransformer from '@datawallet/common/shared/admin-draft-transformer';
import {send} from '@datawallet/bus-stop';
import {NewPublishedDraft} from '@datawallet/bus-stop/lib/messages/draft';
import {create} from '../models/draft';
import {getAllByCompanyId} from '../models/data-display-order';

export async function sendDraft(draft, user) {
  const dataDisplayOrder = await getAllByCompanyId(user.companyId);
  await send(
    NewPublishedDraft.serialize(draftTransformer(draft, dataDisplayOrder)),
  );
}

export async function createAndSendDraft(rawDraft, user) {
  const draft = await create({
    ...rawDraft,
    userId: user.id,
    companyId: user.companyId,
  });
  await sendDraft(draft, user);
  return draft;
}
