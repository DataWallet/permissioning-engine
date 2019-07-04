import React from 'react';
import {isEmail, isMobilePhone} from 'validator';
import {Form, FormField} from 'grommet';

import Button from '@datawallet/ui/components/button';

const validateId = fields =>
  fields.email || fields.phone
    ? null
    : 'You should specify at least an email address or a phone number';

const validateEmail = (email, fields) =>
  validateId(fields) ||
  (!email || isEmail(email) ? null : 'Email address is not valid');

const validatePhone = (phone, fields) =>
  validateId(fields) ||
  (!phone || isMobilePhone(phone) ? null : 'Phone number is not valid');

const RequestForm = ({...props}) => (
  <Form {...props}>
    <FormField name="email" label="Email" validate={validateEmail} />
    <FormField name="phone" label="Phone" type="tel" validate={validatePhone} />
    <FormField name="firstname" label="First name" required />
    <FormField name="lastname" label="Last name" required />
    <FormField name="birthday" label="Birthday" type="date" required />
    <FormField name="address" label="Address" required />

    <Button type="submit">Request your data</Button>
  </Form>
);

export default RequestForm;
