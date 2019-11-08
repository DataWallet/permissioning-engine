import {isLive} from '@datawallet/constants/environment';

const schemaConfig = {
  allowAdditionalProperties: isLive || process.env.ALLOW_ADDTIONAL_PROPERTIES,
};

export default schemaConfig;
