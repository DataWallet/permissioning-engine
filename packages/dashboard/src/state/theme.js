import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import makeTheme from '@datawallet/ui/theme';
import debounce from 'lodash/debounce';
import capitalize from 'lodash/capitalize';
import * as R from 'ramda';
import {
  identicalImages,
  getSHA512,
} from '@datawallet/common/browser/file-utils';
import {BRAND_S3_BUCKET} from '@datawallet/constants/urls';
import Authentication from './authentication';
import Notifications from './notifications';
import Company from './company';

const KEY = 'D.A.S.H.B.O.A.R.D/theme';
function readLocalTheme() {
  try {
    const theme = JSON.parse(localStorage.getItem(KEY));
    return theme;
  } catch (e) {
    return null;
  }
}

function writeLocalTheme(theme) {
  localStorage.setItem(KEY, JSON.stringify(theme));
}

const debouncedUploadTheme = debounce(
  (editPersonalization, companyId, newTheme) =>
    editPersonalization({id: companyId, personalizations: newTheme}),
  1000,
);

export function useSyncedTheme() {
  const {fetch: authenticatedFetch} = Authentication.useContainer();
  const {company, editPersonalization} = Company.useContainer();
  const {notify} = Notifications.useContainer();

  const [uploadingImages, setUploadingImages] = useState({
    logoImage: false,
    backgroundImage: false,
  });
  const [theme, setTheme] = useState(makeTheme(readLocalTheme()));
  const [error, setError] = useState(null);

  const companyId = R.prop('id', company);
  const updateTheme = useCallback(
    async newTheme => {
      setTheme(makeTheme(newTheme));
      requestAnimationFrame(() => writeLocalTheme(newTheme));
      await debouncedUploadTheme(editPersonalization, companyId, newTheme);
    },
    [companyId, editPersonalization],
  );

  const saveTheme = useCallback(
    async ({
      backgroundOpacity,
      primary,
      backgroundColor,
      backgroundImage,
      logoImage,
    }) => {
      const oldTheme = readLocalTheme();
      const potentialUpdates = [
        [['primary'], primary],
        [['background', 'color'], backgroundColor],
        [['background', 'opacity'], backgroundOpacity],
        [['background', 'image'], backgroundImage],
        [['logo', 'image'], logoImage],
      ];

      const updates = R.pipe(
        R.reject(R.pipe(R.last, R.equals(undefined))),
        R.map(R.apply(R.assocPath)),
      )(potentialUpdates);

      if (updates.length) {
        const newTheme = R.pipe(...updates)(oldTheme);
        if (R.not(R.equals(newTheme, oldTheme))) {
          updateTheme(newTheme);
        }
      }
    },
    [updateTheme],
  );

  function saveImage(type, file) {
    if (!file) {
      saveTheme({[type]: null});
      notify({
        message: `${capitalize(type.split('Image')[0])} successfully removed!`,
        type: 'SUCCESS',
      });
    } else {
      setUploadingImages(R.assoc(type, file));
    }
  }

  const companyPersonalization = R.prop('personalization', company);
  useEffect(() => {
    if (company && R.not(R.isEmpty(companyPersonalization))) {
      const localTheme = readLocalTheme();
      if (R.not(R.equals(companyPersonalization, localTheme))) {
        updateTheme(companyPersonalization);
      }
    }
  }, [company, companyPersonalization, updateTheme]);

  // NOTE: refactor me
  useEffect(() => {
    Object.keys(uploadingImages).forEach(async type => {
      const file = uploadingImages[type];
      if (file instanceof File) {
        const currentLogoUrl =
          theme.global.brandSettings[type.split('Image')[0]].image;
        if (currentLogoUrl) {
          if (await identicalImages(currentLogoUrl, file)) {
            setUploadingImages(R.assoc(type, false));
            return;
          }
        }
        const response = await authenticatedFetch(`/companies/upload-asset`, {
          method: 'POST',
          body: JSON.stringify({
            ContentType: file.type,
            ContentLength: file.size,
            assetType: type,
            sha512: await getSHA512(file),
          }),
        });
        const {signedPost} = await response.json();
        setUploadingImages(R.assoc(type, true));
        const {fields, url} = signedPost;
        try {
          const data = new FormData();
          Object.keys(fields).forEach(field => {
            data.append(field, fields[field]);
          });
          data.append('file', file);

          await fetch(url, {
            method: 'POST',
            body: data,
            mode: 'no-cors',
          });
          const CDN_RE = new RegExp(`^https://.*?(${BRAND_S3_BUCKET})`);
          const cdnURL = url.replace(CDN_RE, 'https://$1');
          saveTheme({[type]: `${cdnURL}/${fields.key}`});
          notify({
            message: `${capitalize(
              type.split('Image')[0],
            )} successfully uploaded!`,
            type: 'SUCCESS',
          });
        } catch (e) {
          setError(e);
          notify({
            message: e.message,
            type: 'ERROR',
          });
        } finally {
          setUploadingImages(R.assoc(type, false));
        }
      }
    });
  }, [
    authenticatedFetch,
    companyId,
    saveTheme,
    theme.global.brandSettings,
    uploadingImages,
    notify,
  ]);

  return {
    theme,
    saveTheme,
    saveImage,
    uploadingImages,
    error,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
