import {itemsDiff, personalizationDiff} from '../../src/utils/versions-diff';

describe('Versions - Personalization diff', () => {
  it('personalization diff should return no changes', () => {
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

    const diff = personalizationDiff({
      prevPersonalization,
      personalization: currentPersonalization,
    });

    expect(Object.keys(diff).length).toEqual(0);
  });

  it('personalization diff should edited changes', () => {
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

    const diff = personalizationDiff({
      prevPersonalization,
      personalization: currentPersonalization,
    });

    expect(diff.original).toEqual(prevPersonalization);
    expect(diff.edit).toEqual(currentPersonalization);
    expect(diff.type).toEqual('EDITED');
  });
});
