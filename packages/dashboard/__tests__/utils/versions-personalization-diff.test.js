import test from 'ava';

import {objectDiff} from '../../src/utils/versions-diff';

test('Versions - personalization diff should return no changes', t => {
  const prevPersonalization = {
    background: {
      color: '#000',
      image: 'http://example.com',
      opacity: 0.1,
    },
    logo: {
      image: 'http://example.com',
    },
    primary: '#F00',
    sections: [
      'Persmissions section description',
      'Data objects section description',
      'Data sources section description',
    ],
  };

  const currentPersonalization = {
    background: {
      color: '#000',
      image: 'http://example.com',
      opacity: 0.1,
    },
    sections: [
      'Persmissions section description',
      'Data objects section description',
      'Data sources section description',
    ],
    logo: {
      image: 'http://example.com',
    },
    primary: '#F00',
  };

  const diff = objectDiff({
    prevObject: prevPersonalization,
    object: currentPersonalization,
  });

  t.is(Object.keys(diff).length, 0);
});

test('Versions - personalization diff should edited changes', t => {
  const prevPersonalization = {
    background: {
      color: '#000',
      image: 'http://example.com',
      opacity: 0.1,
    },
    logo: {
      image: 'http://example.com',
    },
    primary: '#F00',
    sections: [
      'Persmissions section description',
      'Data objects section description',
      'Data sources section description',
    ],
  };

  const currentPersonalization = {
    background: {
      color: '#000',
      image: 'http://example.com',
      opacity: 0.1,
    },
    sections: [
      'Permissions section description',
      'Data objects section description',
      'Data sources section description',
    ],
    logo: {
      image: 'http://example.co.uk',
    },
    primary: '#F00',
  };

  const diff = objectDiff({
    prevObject: prevPersonalization,
    object: currentPersonalization,
  });

  t.is(diff.original, prevPersonalization);
  t.is(diff.edit, currentPersonalization);
  t.is(diff.type, 'EDITED');
});
