// const privacyPromise = import('marked').then(marked =>
//   marked.default(publicData.privacy || '', {}),
// );
// const style = document.createElement('style');
// style.innerHTML = css;
// document.head.appendChild(style);

//   const copy = this.element.cloneNode(true);
//   copy.classList.add('dw--privacy-container');
//   [].forEach.call(copy.getElementsByClassName('cc-link'), a =>
//     a.parentElement.removeChild(a),
//   );
//   this.element.classList.add('dw-hidden');
//   this.element.parentElement.appendChild(copy);
//   const [message] = copy.getElementsByClassName('cc-message');
//   console.log({message, publicData});
//   privacyPromise.then(privacy => {
//     message.innerHTML = privacy;
//   });
//   const [btn] = copy.getElementsByClassName('cc-dismiss');
//   btn.innerHTML = 'Back';
//   btn.addEventListener('click', () => {
//     this.element.parentElement.removeChild(copy);
//     this.element.classList.remove('dw-hidden');
//   });
// });

import {createStylesheet} from '../utils/html';

import {css, btnClassName, containerClassName} from './index.css';

export default function manageDataButton(
  container,
  // eslint-disable-next-line no-unused-vars
  {companyId, personalization, publicData, launch},
) {
  if (container.classList.contains(containerClassName)) {
    return;
  }
  createStylesheet(css);
  container.classList.add(containerClassName);

  const button = document.createElement('button');
  button.classList.add(btnClassName, 'cc-btn');
  button.innerHTML = 'Manage my data';

  button.addEventListener('click', event => {
    event.preventDefault();
    launch();
  });

  container.insertBefore(button, container.childNodes[0]);
}
