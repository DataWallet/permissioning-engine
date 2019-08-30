import {useState} from 'react';
import {createContainer} from 'unstated-next';

const KEY = '@datawallet/local-settings';

/**
 * @typedef {{
 *  ignoreDeleteWarning: boolean;
 * }} Settings
 */
/**
 * @returns {Settings}
 */
function readLocalSettings() {
  try {
    const settings = JSON.parse(localStorage.getItem(KEY));
    return settings;
  } catch (e) {
    return {
      ignoreDeleteWarning: false,
    };
  }
}

function writeLocalSettings(settings) {
  localStorage.setItem(KEY, JSON.stringify(settings));
}

function useLocalSettings() {
  const localSettings = readLocalSettings();
  const [settings, setSettings] = useState(localSettings);

  /**
   *
   * @param {keyof Settings} key
   * @param {any} value
   */
  function updateLocalSettings(key, value) {
    const newSettings = {...settings, [key]: value};
    writeLocalSettings(newSettings);
    setSettings(newSettings);
  }

  return {
    updateLocalSettings,
    ...settings,
  };
}

const LocalSettings = createContainer(useLocalSettings);
export default LocalSettings;
