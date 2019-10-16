import {TOPICS} from '@datawallet/bus-stop';
import {updateUseCaseCategories} from './services/use-case-categories/handlers';

const receiverConfig = {
  serviceName: 'PermissionSettings',
  handlers: {
    [TOPICS.NEW_PUBLISHED_DRAFT]: (message, {accept, reject}) => {
      try {
        updateUseCaseCategories(
          message.categories.map(c => ({
            ...c,
            useCaseIds: message.useCases
              .find(({useCaseCategoryId}) => c.id === useCaseCategoryId)
              .map(({id}) => id),
          })),
        );
        accept();
      } catch (e) {
        // TODO log
        reject();
      }
    },
  },
};

export default function permissionSettingsReceiverFactory() {
  return receiverConfig;
}
