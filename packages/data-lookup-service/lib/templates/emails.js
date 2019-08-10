// prettier-ignore
const styles = {
  container: `display: block; text-align: center; width: 367px; padding: 16px;`,
  logo: `width: 108px; height: 69px; background-color: #000000; border-radius: 10px; margin-bottom: 16px;`,
  title: `display: block; font-weight: bold; font-size: 21px; color: #212121; margin-bottom: 16px;`,
  text: `display: block; text-align: center; color: #707070; margin-bottom: 32px`,
  button: `background-color: #E5B340; color: #FFFFFF; text-decoration: none; cursor: pointer; font-size: 16px; border-radius: 10px; padding: 14px 20px;`
};

export const primaryEmail = link => `
<div style="${styles.container}">
  <img style="${styles.logo}" />

  <span style="${styles.title}">
  Your Confirmation Link
  </span>

  <span style="${styles.text}">
  Click the button below to confirm your primary email. If your confirmation link expires, please enter your request again to receive another link.
  </span>

  <a href="${link}" style="${styles.button}">Confirm my email</span>
</div>

<span style="display: none;">[${Date.now()}] End of message</span>
`;

export const confirmEmail = link => `<div style="${styles.container}">
<img style="${styles.logo}" />

<span style="${styles.title}">
Your Confirmation Link
</span>

<span style="${styles.text}">
Click the button below to confirm your email address. If your confirmation link expires, please enter your request again to receive another link.
</span>

<a href="${link}" style="${styles.button}">Confirm my email</span>
</div>

<span style="display: none;">[${Date.now()}] End of message</span>
`;
