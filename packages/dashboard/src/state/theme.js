import {useState, useEffect, useCallback} from 'react';
import {createContainer} from 'unstated-next';
import makeTheme, {readLocalTheme, writeLocalTheme} from '@datawallet/ui/theme';
import debounce from 'lodash/debounce';
import capitalize from 'lodash/capitalize';
import * as R from 'ramda';
import {generate as generateTheme} from 'grommet';
import {
  identicalImages,
  getSHA512,
} from '@datawallet/common/browser/file-utils';
import {BRAND_S3_BUCKET} from '@datawallet/constants/urls';
import Authentication from './authentication';
import Notifications from './notifications';
import Company from './company';

const debouncedUploadTheme = debounce(
  (editPersonalization, companyId, newTheme) =>
    editPersonalization({id: companyId, personalizations: newTheme}),
  1000,
);

const imageSizes = {
  logoImage: {
    width: [100, 2000],
    height: [100, 2000],
    recommended: [480, 300],
  },
  backgroundImage: {
    width: [500, 5000],
    height: [500, 5000],
    recommended: [1920, 1080],
  },
};

const baseSize = 8;
const revampedTheme = {
  ...generateTheme(24),
  baseSize,
  primary: 'red',
  global: {
    edgeSize: {
      none: '0px',
      hair: '1px', // for Chart
      // xxsmall: `${baseSize / 8}px`, // 4
      // xsmall: `${baseSize / 4}px`, // 8
      // small: `${baseSize / 2}px`, // 16
      // medium: `${baseSize * 0.75}px`, // 24
      // large: `${baseSize}px`, // 32
      // xlarge: `${baseSize * 1.5}px`, // 48
      // xxlarge: `${baseSize * 2}px`, // 64
      // xxxlarge: `${baseSize * 4}px`, // 128
      xxsmall: `${baseSize / 2}px`, // 4
      xsmall: `${baseSize}px`, // 8
      small: `${baseSize * 2}px`, // 16
      medium: `${baseSize * 3}px`, // 24
      large: `${baseSize * 4}px`, // 32
      xlarge: `${baseSize * 5}px`, // 40
      responsiveBreakpoint: 'small',
    },
    size: {
      medium: '712px',
      small: '380px',
    },
    colors: {
      brand: '#1a7bff',
      primary: '#1a7bff',
      'accent-1': '#1354f4',
      'accent-2': '#0c2fea',
      'accent-3': '#0407a9',
      'accent-4': '#020033',
      'neutral-1': '#d6ceb8',
      'neutral-2': '#fae7d5',
      'neutral-3': '#c1e1f8',
      'neutral-4': '#a7e0e0',
      'light-1': '#efeff4',
      'light-2': '#dddfe3',
      'light-3': '#c6cbd1',
      'light-4': '#adb5be',
      'dark-1': '#121619',
      'dark-2': '#393d41',
      'dark-3': '#596470',
      'dark-4': '#808c98',
      'status-critical': '#ff2d05',
      alert: '#ff2d05', // fallback for legacy theme
      'status-warning': '#ff8c0a',
      'status-ok': '#60c233',
      'status-unknown': '#cccccc',
    },
  },
  focus: {
    border: {
      color: '#1a7bff',
    },
  },
  text: {
    extend: () => 'font-family: GT-America-Standard',
  },
  button: {
    border: {
      color: 'transparent',
      radius: '6px',
    },
    primary: {
      color: '#1a7bff',
    },
    extend: () => 'font-weight: 500;',
  },
};

export function useSyncedTheme() {
  const {fetch: authenticatedFetch} = Authentication.useContainer();
  const {company, editPersonalization} = Company.useContainer();
  const companyId = R.prop('id', company);
  const {notify} = Notifications.useContainer();

  const [uploadingImages, setUploadingImages] = useState({
    logoImage: false,
    backgroundImage: false,
  });
  const [theme, setTheme] = useState(makeTheme(null));
  const [error, setError] = useState(null);

  useEffect(() => {
    setTheme(makeTheme(readLocalTheme(companyId)));
  }, [companyId]);

  const updateTheme = useCallback(
    async newTheme => {
      setTheme(makeTheme(newTheme));
      requestAnimationFrame(() => writeLocalTheme(companyId, newTheme));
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
      const oldTheme = readLocalTheme(companyId);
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
    [companyId, updateTheme],
  );

  async function saveImage(type, file) {
    if (!file) {
      saveTheme({[type]: null});
      notify({
        message: `${capitalize(type.split('Image')[0])} successfully removed!`,
        type: 'SUCCESS',
      });
      return;
    }

    if (file.type === 'image/svg+xml') {
      notify({
        message: 'Invalid image type .svg, please use a .png or .jpg/.jpeg',
        type: 'ALERT',
      });
      return;
    }

    const {width, height} = await new Promise(resolve => {
      const img = new Image();
      const objectUrl = URL.createObjectURL(file);
      img.onload = function onLoad() {
        resolve(this);
        URL.revokeObjectURL(objectUrl);
      };
      img.src = objectUrl;
    });

    const {
      width: [minWidth, maxWidth],
      height: [minHeight, maxHeight],
      recommended: [recWidth, recHeight],
    } = imageSizes[type];
    if (
      !(
        minWidth <= width &&
        width <= maxWidth &&
        minHeight <= height &&
        height <= maxHeight
      )
    ) {
      notify({
        message: `Invalid image size, we recommend ${recWidth}x${recHeight} (max: ${maxWidth}x${maxHeight}).`,
        type: 'ALERT',
      });
      return;
    }

    setUploadingImages(R.assoc(type, file));
  }

  const companyPersonalization = R.prop('personalization', company);
  useEffect(() => {
    if (company && companyId && R.not(R.isEmpty(companyPersonalization))) {
      const localTheme = readLocalTheme(companyId);
      if (R.not(R.equals(companyPersonalization, localTheme))) {
        updateTheme(companyPersonalization);
      }
    }
  }, [company, companyId, companyPersonalization, updateTheme]);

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

  // hack
  // I don't know what the revampedTheme is supposed to be, but the
  // /data-mapping routes use it instead of the standard theme. The revamped
  // theme is missing the brandSettings property so here we add it.
  revampedTheme.global.brandSettings = theme.global.brandSettings;

  return {
    revampedTheme,
    theme,
    saveTheme,
    saveImage,
    uploadingImages,
    error,
  };
}

const Theme = createContainer(useSyncedTheme);
export default Theme;
