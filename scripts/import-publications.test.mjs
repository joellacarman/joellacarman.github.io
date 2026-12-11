import assert from 'node:assert/strict';
import test from 'node:test';
import {
  mapArchieMLToPublications,
  parsePublicationsDocument,
} from './import-publications.mjs';

test('maps nested ArchieML-shaped data and image arrays to the site model', () => {
  const source = {
    portfolio: {
      publishers: [
        {
          slug: 'natgeo',
          branding: { displayName: 'National Geographic' },
          stories: {
            entries: [
              {
                key: 'poy25',
                copy: { headline: 'Pictures of the year' },
                outlet: 'natgeo',
                media: { gallery: ['poy25.webp', 'poy25-detail.gif'] },
              },
            ],
          },
        },
      ],
    },
  };
  const mapping = {
    publicationsPath: 'portfolio.publishers',
    publicationFields: {
      id: 'slug',
      name: 'branding.displayName',
    },
    articlesPath: 'stories.entries',
    articleFields: {
      id: 'key',
      title: 'copy.headline',
      publicationId: 'outlet',
      images: 'media.gallery',
    },
  };

  assert.deepEqual(mapArchieMLToPublications(source, mapping), {
    publications: [
      {
        id: 'natgeo',
        name: 'National Geographic',
        articles: [
          {
            id: 'poy25',
            title: 'Pictures of the year',
            publicationId: 'natgeo',
            images: ['poy25.webp', 'poy25-detail.gif'],
          },
        ],
      },
    ],
  });
});

test('imports ArchieML images arrays as an article images array', () => {
  const document = parsePublicationsDocument(`
[publications]
id: natgeo
[.articles]
id: poy25
title: Pictures of the year
publicationId: natgeo
[.images]
*poy25.webp
*poy25-detail.gif
[]
hide: true
lightboxReady: false
specialType: gif
[]
[]
`);

  assert.deepEqual(document.publications[0].articles[0].images, ['poy25.webp', 'poy25-detail.gif']);
  assert.equal('specialType' in document.publications[0].articles[0], false);
  assert.equal(document.publications[0].articles[0].hide, true);
  assert.equal(document.publications[0].articles[0].lightboxReady, false);
});

test('rejects invalid hide and lightboxReady values', () => {
  for (const field of ['hide', 'lightboxReady']) {
    assert.throws(
      () => parsePublicationsDocument(`
[publications]
id: natgeo
[.articles]
id: poy25
title: Pictures of the year
publicationId: natgeo
[.images]
*poy25.webp
[]
${field}: maybe
[]
[]
`),
      new RegExp(`${field} must be true or false`),
    );
  }
});

test('rejects image filenames without an extension', () => {
  assert.throws(
    () => parsePublicationsDocument(`
[publications]
id: natgeo
[.articles]
id: poy25
title: Pictures of the year
publicationId: natgeo
[.images]
*poy25
[]
[]
[]
`),
    /image "poy25" must include its file extension/,
  );
});

test('recovers publication records nested among ArchieML article records', () => {
  const document = mapArchieMLToPublications({
    publications: [
      {
        id: 'natgeo',
        name: 'National Geographic',
        articles: [
          { id: 'poy25', publicationId: 'natgeo', images: ['poy25.webp'] },
          {
            id: 'nbc',
            name: 'NBC News Digital',
            layout: 'image-grid',
            articles: [{ id: 'road-270', publicationId: 'nbc', images: ['road-270.webp'] }],
          },
        ],
      },
    ],
  });

  assert.deepEqual(document.publications.map((publication) => publication.id), ['natgeo', 'nbc']);
  assert.deepEqual(document.publications[0].articles.map((article) => article.id), ['poy25']);
  assert.deepEqual(document.publications[1].articles.map((article) => article.id), ['road-270']);
});
