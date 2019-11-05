import Ajv from 'ajv';

const validatorFactory = schema => ({body}) => {
  const ajv = new Ajv({allErrors: true});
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
