import Ajv from 'ajv';
import ajvErrorsPlugin from 'ajv-errors';

const validatorFactory = (
  schema,
  {withErrorPlugin} = {withErrorPlugin: false},
) => ({body}) => {
  const ajv = new Ajv({allErrors: true, jsonPointers: true});
  if (withErrorPlugin) {
    ajvErrorsPlugin(ajv);
  }
  if (body) {
    Object.keys(body).forEach(key => {
      if (body[key] === undefined) {
        // eslint-disable-next-line no-param-reassign
        delete body[key];
      }
    });
  }

  const valid = ajv.validate(schema, body);
  if (!valid) {
    const {errors} = ajv;
    const toString = ajv.errorsText.bind(ajv);
    return {
      errors,
      hasErrors: true,
      toString,
    };
  }
  return {errors: [], hasErrors: false};
};

export default validatorFactory;
