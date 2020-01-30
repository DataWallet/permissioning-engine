import {NAMESPACE} from './constants';

export function addScript(url, {id} = {id: null}) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.async = true;
    script.type = 'text/javascript';
    script.onload = resolve;
    script.onerror = reject;
    script.id = id;

    document.body.appendChild(script);
  });
}

export function addStylesheet(url, {id} = {id: null}) {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.type = 'text/css';
  link.href = url;
  link.id = id;
  document.head.appendChild(link);
}

export function createStylesheet(css, {id} = {id: null}) {
  const style = document.createElement('style');
  style.type = 'text/css';
  style.innerHTML = css;
  style.id = id;
  document.head.appendChild(style);
}

export function createIframe(src) {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.border = 'none';
  iframe.style.borderWidth = '0';
  iframe.style.width = '100vw';
  iframe.style.height = '100vh';
  iframe.style.top = '0';
  iframe.style.left = '0';
  iframe.style.zIndex = '99999999';
  iframe.style.background = 'rgba(0, 0, 0, .7)';
  iframe.title = NAMESPACE;
  iframe.src = src;
  iframe.id = `js--${NAMESPACE}-iframe`;

  let firstLoad = true;
  iframe.onload = () => {
    if (firstLoad) {
      firstLoad = false;
      return;
    }
    iframe.parentElement.removeChild(iframe);
  };

  document.body.appendChild(iframe);
}
