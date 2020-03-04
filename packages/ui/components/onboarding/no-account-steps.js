import React from 'react';
import ContentBox from './tooltip-content';

export const ONBOARDING_LANDING = {
  selector: '.landing',
  content: (
    <ContentBox
      text="Here the user has access to all the tools needed to make or manage requests."
      subText="We will go through a request together."
    />
  ),
  className: 'landing',
  redirect: '/',
};

export const ONBOARDING_DATA_REQUEST = {
  selector: '.data-request',
  content: <ContentBox text="Start by clicking on make a data request" />,
  className: 'data-request',
  redirect: '/',
};

export const ONBOARDING_CONTACT_SECTIION = {
  selector: '.contact',
  content: (
    <ContentBox text="Here your consumers will get your contact information." />
  ),
  className: 'contact',
  redirect: '/',
};

export const ONBOARDING_REQUEST_TYPE = {
  selector: '.request-type',
  content: (
    <ContentBox text="Your customers will be able to choose a request." />
  ),
  className: 'request-type',
  redirect: '/request',
};

export const ONBOARDING_EMAIL = {
  selector: '.email',
  content: (
    <ContentBox text="Here the user will enter their email addresses, they would like to confirm" />
  ),
  className: 'email',
  redirect: '/request/delete',
};

export const ONBOARDING_PHONE = {
  selector: '.phone',
  content: (
    <ContentBox text="Here the user will enter their phones, that they would like to confirm" />
  ),
  className: 'phone',
  redirect: '/request/delete',
};
export const ONBOARDING_IDENTITY = {
  selector: '.address',
  content: (
    <ContentBox text="Here the user will enter their identity to be confirmed" />
  ),
  className: 'address',
  redirect: '/request/delete',
};
export const ONBOARDING_CONFIRMATION = {
  selector: '.confirmation',
  content: (
    <ContentBox text="Here they can see all their contact details and their statuses" />
  ),
  className: 'confirmation',
  redirect: '/confirm-identity/unconfirmed',
};
export const ONBOARDING_CONFIRMED_EMAIL = {
  selector: '.confirmed',
  content: <ContentBox text="This is a confirmed email example" />,
  className: 'confirmed',
  redirect: '/confirm-identity/unconfirmed',
};
export const ONBOARDING_PENDING_EMAIL = {
  selector: '.pending',
  content: <ContentBox text="This is a pending email example" />,
  className: 'pending',
  redirect: '/confirm-identity/unconfirmed',
};
export const ONBOARDING_CONFIRM_EMAIL = {
  selector: '.confirm-email',
  content: (
    <ContentBox text="They can confirm their contact detail by clicking here" />
  ),
  className: 'confirm-email',
  redirect: '/confirm-identity/unconfirmed',
};
export const ONBOARDING_DELETE_EMAIL = {
  selector: '.delete-email',
  content: <ContentBox text="Or they can delete this contact detail" />,
  className: 'delete-email',
  redirect: '/confirm-identity/unconfirmed',
};
export const ONBOARDING_ADD_MORE = {
  selector: '.more',
  content: <ContentBox text="You also can add more contact details" />,
  className: 'more',
  redirect: '/confirm-identity/unconfirmed',
};
export const ONBOARDING_CONFIRMED = {
  selector: '.wait',
  content: (
    <ContentBox text="Finally, the request is submitted and sent to your company." />
  ),
  className: 'wait',
  redirect: '/wait/delete',
};

export const ONBOARDING_DECLARATION = {
  selector: '.declaration',
  content: (
    <ContentBox text="Here the customers will have to confirm that they want to submit their data" />
  ),
  className: 'declaration',
  redirect: '/confirm-identity/confirmed',
};

export const ONBOARDING_DECLARATION_ACCEPTED = {
  selector: '.declaration-accepted',
  content: <ContentBox text="Here the customer accepted the declaration" />,
  className: 'declaration-accepted',
  redirect: '/confirm-identity/confirmed-accepted',
};
