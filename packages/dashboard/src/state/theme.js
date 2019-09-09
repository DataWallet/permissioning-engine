import {useState, useEffect} from 'react';
import {createContainer} from 'unstated-next';
import makeTheme from '@datawallet/ui/theme';
import debounce from 'lodash/debounce';
import * as R from 'ramda';
import Authentication from './authentication';
import Company from './company';
import {identicalImages} from '../utils/file';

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
  (authenticatedFetch, companyId, newTheme) =>
    authenticatedFetch(`/companies/${companyId}/personalization`, {
      method: 'PUT',
      body: JSON.stringify(newTheme),
    }),
  1000,
);

export function useSyncedTheme() {
  const {fetch: authenticatedFetch} = Authentication.useContainer();
  const {company} = Company.useContainer();

  const [uploadingImages, setUploadingImages] = useState({
    logoImage: false,
    backgroundImage: false,
  });
  const [theme, setTheme] = useState(makeTheme(readLocalTheme()));

  async function updateTheme(newTheme) {
    setTheme(makeTheme(newTheme));
    requestAnimationFrame(() => writeLocalTheme(newTheme));
    await debouncedUploadTheme(authenticatedFetch, company.id, newTheme);
  }

  async function saveTheme({
    backgroundOpacity,
    primary,
    backgroundColor,
    backgroundImage,
    logoImage,
  }) {
    const oldTheme = readLocalTheme();
    const fns = [];

    if (typeof primary !== 'undefined') {
      fns.push(R.assoc('primary', primary));
    }
    if (typeof backgroundColor !== 'undefined') {
      fns.push(R.assocPath(['background', 'color'], backgroundColor));
    }
    if (typeof backgroundOpacity !== 'undefined') {
      fns.push(R.assocPath(['background', 'opacity'], backgroundOpacity));
    }
    if (typeof backgroundImage !== 'undefined') {
      fns.push(R.assocPath(['background', 'image'], backgroundImage));
    }
    if (typeof logoImage !== 'undefined') {
      fns.push(R.assocPath(['logo', 'image'], logoImage));
    }

    if (fns.length) {
      const newTheme = R.pipe(...fns)(oldTheme);
      if (R.not(R.equals(newTheme, oldTheme))) {
        updateTheme(newTheme);
      }
    }
  }

  async function saveImage(type, file) {
    if (!file) {
      saveTheme({[type]: null});
    } else {
      setUploadingImages(R.assoc(type, file));
    }
  }

  useEffect(() => {
    if (company && R.not(R.isEmpty(company.personalization))) {
      const localTheme = readLocalTheme();
      if (R.not(R.equals(company.personalization, localTheme))) {
        updateTheme(company.personalization);
      }
    }
  }, [company]);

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
        const response = await authenticatedFetch(
          `/companies/${company.id}/upload_asset`,
          {
            method: 'POST',
            body: JSON.stringify({
              ContentType: file.type,
              ContentLength: file.size,
              assetType: type,
            }),
          },
        );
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
          saveTheme({[type]: `${url}/${fields.key}`});
        } catch (e) {
          // TODO: retry?
        } finally {
          setUploadingImages(R.assoc(type, false));
        }
      }
    });
  }, [uploadingImages]);

  return {
    theme,
    saveTheme,
    saveImage,
    uploadingImages,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
