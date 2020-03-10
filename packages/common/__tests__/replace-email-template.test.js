import test from 'ava';
import sinon from 'sinon';
import replaceTemplate from '../utils/replace-email-template';

const template = `
Fake Email:

Hi%%userfullName%%,

You are the greatest.

Regards,
Your %%companyName%% team.
`;

test('replace vars if provided', t => {
  const replaced = replaceTemplate(template, {
    companyName: 'Nico Corp.',
    userfullName: 'Nicolas',
  });

  t.true(replaced.includes('Nicolas'));
  t.true(replaced.includes('Nico Corp.'));
});

test('crashes if some vars are missing', t => {
  t.throws(() => {
    replaceTemplate(template, {
      companyName: 'Nico Corp.',
    });
  });
});

test('crashes if some vars are missing, even if some others are whitelisted', t => {
  t.throws(() => {
    replaceTemplate(template, {}, propName => {
      if (propName === 'userfullName') {
        return true;
      }
      return false;
    });
  });
});

test("doesn't crash if some vars are missing but the missing ones are whitelisted", t => {
  const replaced = replaceTemplate(
    template,
    {
      companyName: 'Nico Corp.',
    },
    propName => {
      if (propName === 'userfullName') {
        return true;
      }
      return false;
    },
  );

  t.true(replaced.includes('Nico Corp.'));
});
