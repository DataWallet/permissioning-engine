import format from 'date-fns/format';
import {addMonths} from 'date-fns';
import getPublicData from './company-data';
import {getLogoImage} from './company-personalization';

// D MMMM YYYY, HH:mm:ss Z TODO: change to this date format
const DATE_FORMAT = 'd MMMM yyyy';

// prettier-ignore
const styles = {
  screen: `display: block; width: 100%; height: 100%;`,
  container: `display: block; text-align: center; width: 367px; margin: 0 auto; padding: 16px;`,
  logo: `width: 108px; height: 69px; background-color: #000000; border-radius: 10px; margin-bottom: 16px;`,
  title: `display: block; font-weight: bold; font-size: 21px; color: #212121; margin-bottom: 16px;`,
  text: `display: block; text-align: center; color: #707070;`,
  button: `background-color: #E5B340; color: #FFFFFF; text-decoration: none; cursor: pointer; font-size: 16px; border-radius: 10px; padding: 14px 20px;`
};

export const confirmEmail = async (link, companyId) => `
<div style="${styles.screen}">
  <div style="${styles.container}">
    <img src="${await getLogoImage(companyId)}" style="${styles.logo}" />

    <span style="${styles.title}">
      Your Confirmation Link
    </span>

    <span style="${styles.text} margin-bottom: 32px;">
      Click the button below to confirm your email address. If your confirmation link expires, please enter your request again to receive another link.
    </span>

    <a href="${link}" style="${styles.button}">Confirm my email</a>
  </div>
</div>
`;

export const dataEmail = async (link, date, companyId, requestType) => {
  const start = format(date, DATE_FORMAT);
  const end = format(addMonths(date, 1), DATE_FORMAT);

  let fragment;
  if (requestType === 'delete') {
    fragment = 'Your personal data has been deleted as requested.';
  } else if (requestType === 'download') {
    // TODO: don't show the "preference" part if the company has no use-cases
    fragment =
      'Click the button below to access your download copy, ask us to delete your data, or set preferences for how your data is used.';
  }

  return `
    <div style="${styles.screen}">
      <div style="${styles.container}">
        <img src="${await getLogoImage(companyId)}" style="${styles.logo}" />

        <span style="${styles.title}">
          Your data lookup
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          The data request you submitted on ${start} has been fulfilled. ${fragment}
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          Your data lookup will be available until ${end}.
        </span>

        <span style="${styles.text}">
          Sincerely,
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          ${(await getPublicData(companyId)).name} Support
        </span>

        ${
          requestType === 'download'
            ? `
          <a href="${link}" style="${styles.button}">
            Manage your data
          </a>
        `
            : ''
        }
      </div>
    </div>
  `;
};

export const noDataEmail = async (date, companyId) => {
  const start = format(date, DATE_FORMAT);

  return `
    <div style="${styles.screen}">
      <div style="${styles.container}">
        <img src="${await getLogoImage(companyId)}" style="${styles.logo}" />

        <span style="${styles.title}">
          Your data request
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          We didn’t find any data matching the records you submitted on ${start}.
        </span>

        <span style="${styles.text}">
          Sincerely,
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          ${(await getPublicData(companyId)).name} Support
        </span>
      </div>
    </div>
  `;
};

export const errorEmail = async (link, date, companyId) => {
  const start = format(date, DATE_FORMAT);

  return `
    <div style="${styles.screen}">
      <div style="${styles.container}">
        <img src="${await getLogoImage(companyId)}" style="${styles.logo}" />

        <span style="${styles.title}">
          Your data request
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          The data request you requested on ${start} failed. You may need to request another, this time providing different information.
        </span>

        <span style="${styles.text}">
          Sincerely,
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          ${(await getPublicData(companyId)).name} Support
        </span>

        <a href="${link}" style="${styles.button}">
          Manage your data
        </a>
      </div>
    </div>
  `;
};

export const pendingEmail = async (date, companyId) => {
  const start = format(date, DATE_FORMAT);
  const {name} = await getPublicData(companyId);

  return `
    <div style="${styles.screen}">
      <div style="${styles.container}">
        <img src="${await getLogoImage(companyId)}" style="${styles.logo}" />

        <span style="${styles.title}">
          Your data request
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          The data request you submitted on ${start} is not yet complete. You will receive another email as soon as its status changes.
        </span>

        <span style="${styles.text}">
          Sincerely,
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          ${name} Support
        </span>
      </div>
    </div>
  `;
};

export const continueFormEmail = async (link, date, companyId) => {
  const start = format(date, DATE_FORMAT);
  const {name} = await getPublicData(companyId);

  return `
    <div style="${styles.screen}">
      <div style="${styles.container}">
        <img src="${await getLogoImage(companyId)}" style="${styles.logo}" />

        <span style="${styles.title}">
          Your data request
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          The data request you submitted on ${start} is still missing some information. Please use the button below to resume the process.
        </span>

        <span style="${styles.text}">
          Sincerely,
        </span>

        <span style="${styles.text} margin-bottom: 32px;">
          ${name} Support
        </span>

        <a href="${link}" style="${styles.button}">
          Resume your request
        </a>
      </div>
    </div>
  `;
};
