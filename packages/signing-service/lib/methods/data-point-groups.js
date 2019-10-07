import cosmosFetch from '../services/cosmos/cosmos-fetch';

import sendSignedMessage, {
  adminData,
} from '../services/cosmos/send-signed-message';

import {MsgAddDataPointGroups} from '../services/cosmos/messages';

export function getDataPointGroups() {
  return cosmosFetch(`permissions/data-point-groups`);
}

export async function addDataPointGroups(dataPointGroups) {
  await sendSignedMessage(
    MsgAddDataPointGroups({
      dataPointGroups: dataPointGroups.map(dpg => ({
        name: dpg.name,
        description: dpg.description,
      })),
      sender: adminData.cosmosAddress,
    }),
  );
}
