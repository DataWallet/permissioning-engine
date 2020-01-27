export const addScript = (url, {id} = {id: null}) => {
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
};

export const addStylesheet = (url, {id} = {id: null}) => {
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.type = 'text/css';
  link.href = url;
  link.id = id;
  document.head.appendChild(link);
};

export const createStylesheet = (css, {id} = {id: null}) => {
  const style = document.createElement('style');
  style.type = 'text/css';
  style.innerHTML = css;
  style.id = id;
  document.head.appendChild(style);
};
