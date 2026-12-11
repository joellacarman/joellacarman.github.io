import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import archieml from 'archieml';
import { GoogleAuth } from 'google-auth-library';
import { publications } from '../src/data/publications.js';
import importMap from './publications-import-map.json' with { type: 'json' };

const defaultDocumentId = '1HPjO05X6YD3RQee_1tnkHw-XSInXHcbZ3loaGKEoEmM';
const allowedArticleFields = new Set([
  'id',
  'title',
  'publicationId',
  'content',
  'images',
  'date',
  'role',
  'hasAward',
  'articleUrl',
  'category',
  'caption',
  'specificPub',
  'hide',
  'lightboxReady',
  'detailImgs',
]);
const scriptDirectory = path.dirname(fileURLToPath(import.meta.url));
const outputPath = path.resolve(scriptDirectory, '../src/data/publications-content.json');

function getPath(source, sourcePath) {
  if (typeof sourcePath !== 'string' || !sourcePath.trim()) {
    throw new Error('Every import mapping must use a non-empty source path.');
  }

  return sourcePath.split('.').reduce((value, segment) => {
    if (Array.isArray(value)) {
      return value.flatMap((item) => {
        const next = item?.[segment];
        return next === undefined ? [] : [next];
      });
    }
    if (!value || typeof value !== 'object') return undefined;
    return value[segment];
  }, source);
}

function mapFields(source, fieldMap) {
  return Object.fromEntries(
    Object.entries(fieldMap).flatMap(([targetField, sourcePath]) => {
      const sourcePaths = Array.isArray(sourcePath) ? sourcePath : [sourcePath];
      const value = sourcePaths
        .map((candidatePath) => getPath(source, candidatePath))
        .find((candidateValue) => (
          candidateValue !== undefined
          && (!Array.isArray(candidateValue) || candidateValue.length > 0)
        ));
      return value === undefined ? [] : [[targetField, value]];
    }),
  );
}

function validateImportMap(mapping) {
  if (!mapping || typeof mapping !== 'object') {
    throw new Error('The publication import map must be an object.');
  }
  if (!mapping.publicationsPath || !mapping.articlesPath) {
    throw new Error('The publication import map must define publicationsPath and articlesPath.');
  }
  for (const [section, allowedFields] of [
    ['publicationFields', new Set(['id', 'name', 'layout'])],
    ['articleFields', allowedArticleFields],
  ]) {
    const fieldMap = mapping[section];
    if (!fieldMap || typeof fieldMap !== 'object' || Array.isArray(fieldMap)) {
      throw new Error(`The publication import map must define ${section} as an object.`);
    }
    for (const [targetField, sourcePath] of Object.entries(fieldMap)) {
      if (!allowedFields.has(targetField)) {
        throw new Error(`The ${section} mapping has unsupported target field "${targetField}".`);
      }
      const sourcePaths = Array.isArray(sourcePath) ? sourcePath : [sourcePath];
      if (sourcePaths.length === 0
        || sourcePaths.some((candidatePath) => (
          typeof candidatePath !== 'string' || !candidatePath.trim()
        ))) {
        throw new Error(`The ${section} mapping for "${targetField}" must be a non-empty path.`);
      }
    }
  }
}

export function mapArchieMLToPublications(parsed, mapping = importMap) {
  validateImportMap(mapping);
  const sourcePublications = getPath(parsed, mapping.publicationsPath);
  if (!Array.isArray(sourcePublications)) {
    throw new Error(
      `The import map path "${mapping.publicationsPath}" must point to a publication array.`,
    );
  }

  const mapPublication = (sourcePublication) => {
    const publication = mapFields(sourcePublication, mapping.publicationFields);
    const sourceArticles = getPath(sourcePublication, mapping.articlesPath);
    const nestedPublications = [];

    publication.articles = Array.isArray(sourceArticles)
      ? sourceArticles.flatMap((sourceArticle) => {
        const nestedArticles = getPath(sourceArticle, mapping.articlesPath);
        const nestedPublication = mapFields(sourceArticle, mapping.publicationFields);
        if (Array.isArray(nestedArticles)
          && (nestedPublication.name !== undefined || nestedPublication.layout !== undefined)) {
          nestedPublications.push(sourceArticle);
          return [];
        }
        return [mapFields(sourceArticle, mapping.articleFields)];
      })
      : sourceArticles;

    return { publication, nestedPublications };
  };

  const publications = [];
  const addPublication = (sourcePublication) => {
    const { publication, nestedPublications } = mapPublication(sourcePublication);
    publications.push(publication);
    nestedPublications.forEach(addPublication);
  };
  sourcePublications.forEach(addPublication);

  return { publications };
}

function getArgument(name) {
  const index = process.argv.indexOf(name);
  if (index === -1) return null;

  const value = process.argv[index + 1];
  if (!value || value.startsWith('--')) {
    throw new Error(`Expected a value after ${name}.`);
  }
  return value;
}

function normalizeArticle(
  article,
  index,
  groupId,
  existingArticleIds,
  publicationIdsByGroup,
  existingArticlePublicationIds,
) {
  if (!article || typeof article !== 'object' || Array.isArray(article)) {
    throw new Error(`Article ${index + 1} must map to an object.`);
  }

  const id = typeof article.id === 'string' ? article.id.trim() : '';
  const publicationId = typeof article.publicationId === 'string'
    ? article.publicationId.trim()
    : '';
  const validPublicationIds = publicationIdsByGroup.get(groupId);
  if (!id) throw new Error(`Article ${index + 1} is missing id.`);
  if (!publicationId) throw new Error(`Article "${id}" is missing publicationId.`);
  if (!validPublicationIds?.has(publicationId)) {
    throw new Error(`Article "${id}" has a publicationId that does not match "${groupId}".`);
  }
  const existingPublicationId = existingArticlePublicationIds.get(id);
  if (existingPublicationId && existingPublicationId.groupId !== groupId) {
    throw new Error(`Article "${id}" belongs to "${existingPublicationId.groupId}", not "${groupId}".`);
  }
  if (existingPublicationId && existingPublicationId.publicationId !== publicationId) {
    throw new Error(`Article "${id}" must keep publicationId "${existingPublicationId.publicationId}".`);
  }

  if (!existingArticleIds.has(id)
    && (typeof article.title !== 'string'
      || !article.title.trim()
      || (typeof article.images !== 'string'
        && (!Array.isArray(article.images) || article.images.length === 0)))) {
    throw new Error(`New article "${id}" must include title and at least one image.`);
  }

  const normalized = { ...article, id, publicationId };
  const existingImages = existingArticlePublicationIds.get(id)?.images ?? [];
  const sourceImages = normalized.images === undefined
    || (Array.isArray(normalized.images) && normalized.images.length === 0)
    ? existingImages
    : normalized.images;
  normalized.images = (Array.isArray(sourceImages) ? sourceImages : [sourceImages])
    .map((image) => String(image).trim())
    .filter(Boolean);
  if (normalized.images.length === 0) {
    throw new Error(`Article "${id}" must include at least one image.`);
  }
  for (const image of normalized.images) {
    if (!path.extname(image)) {
      throw new Error(`Article "${id}" image "${image}" must include its file extension.`);
    }
  }
  if (normalized.content !== undefined) {
    normalized.content = Array.isArray(normalized.content)
      ? normalized.content.map((paragraph) => String(paragraph).trim()).filter(Boolean)
      : [String(normalized.content).trim()].filter(Boolean);
  }
  for (const field of ['hasAward', 'hide', 'lightboxReady']) {
    if (normalized[field] !== undefined && typeof normalized[field] !== 'boolean') {
      const value = String(normalized[field]).trim().toLowerCase();
      if (!['true', 'false'].includes(value)) {
        throw new Error(`Article "${id}" ${field} must be true or false.`);
      }
      normalized[field] = value === 'true';
    }
  }
  if (normalized.detailImgs !== undefined && !Array.isArray(normalized.detailImgs)) {
    throw new Error(`Article "${id}" detailImgs must be an ArchieML array.`);
  }

  return normalized;
}

export function parsePublicationsDocument(text, mapping = importMap) {
  const parsed = mapArchieMLToPublications(archieml.load(text), mapping);
  const knownPublicationIds = new Set(publications.map((publication) => publication.id));
  const existingArticlePublicationIds = new Map();
  const publicationIdsByGroup = new Map();
  for (const publication of publications) {
    const publicationIds = new Set([publication.id]);
    for (const article of publication.articles) {
      existingArticlePublicationIds.set(article.id, {
        groupId: publication.id,
        publicationId: article.publicationId,
        images: article.images,
      });
      publicationIds.add(article.publicationId);
    }
    publicationIdsByGroup.set(publication.id, publicationIds);
  }

  const parsedPublications = parsed.publications;

  if (parsedPublications.length === 0) {
    throw new Error('No publications found. Add publication blocks with nested article blocks.');
  }

  const seenPublicationIds = new Set();
  const seenArticleIds = new Set();
  const existingArticleIds = new Set(existingArticlePublicationIds.keys());
  let articleCount = 0;
  const normalizedPublications = parsedPublications.map((publication, publicationIndex) => {
    if (!publication || typeof publication !== 'object' || Array.isArray(publication)) {
      throw new Error(`Publication ${publicationIndex + 1} must map to an object.`);
    }

    const id = typeof publication.id === 'string' ? publication.id.trim() : '';
    if (!knownPublicationIds.has(id)) throw new Error(`Unknown publication "${id || 'missing id'}".`);
    if (seenPublicationIds.has(id)) throw new Error(`Publication "${id}" is repeated in the document.`);
    seenPublicationIds.add(id);
    if (publication.name !== undefined
      && (typeof publication.name !== 'string' || !publication.name.trim())) {
      throw new Error(`Publication "${id}" has an invalid name.`);
    }
    if (publication.layout !== undefined && publication.layout !== 'image-grid') {
      throw new Error(`Publication "${id}" has unsupported layout "${publication.layout}".`);
    }
    if (!Array.isArray(publication.articles) || publication.articles.length === 0) {
      throw new Error(`Publication "${id}" must contain at least one nested article.`);
    }

    const articles = publication.articles.map((article, articleIndex) => {
      const normalized = normalizeArticle(
        article,
        articleIndex,
        id,
        existingArticleIds,
        publicationIdsByGroup,
        existingArticlePublicationIds,
      );
      if (seenArticleIds.has(normalized.id)) {
        throw new Error(`Article id "${normalized.id}" is repeated in the document.`);
      }
      seenArticleIds.add(normalized.id);
      articleCount += 1;
      return normalized;
    });

    return {
      ...publication,
      id,
      articles,
    };
  });

  if (articleCount === 0) throw new Error('The document contains no articles.');
  return { publications: normalizedPublications };
}

async function loadDocumentText() {
  const inputPath = getArgument('--input');
  if (inputPath) return readFile(path.resolve(process.cwd(), inputPath), 'utf8');

  const documentId = getArgument('--doc-id')
    ?? process.env.PUBLICATIONS_DOC_ID
    ?? defaultDocumentId;
  if (!/^[\w-]+$/.test(documentId)) {
    throw new Error('Google Docs document ID contains invalid characters.');
  }

  const credentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  let url = `https://docs.google.com/document/d/${documentId}/export?format=txt`;
  const headers = {};

  if (credentialsPath) {
    const auth = new GoogleAuth({
      keyFile: credentialsPath,
      scopes: ['https://www.googleapis.com/auth/drive.readonly'],
    });
    const client = await auth.getClient();
    const { token } = await client.getAccessToken();
    if (!token) throw new Error('Google authentication did not return an access token.');

    url = `https://www.googleapis.com/drive/v3/files/${encodeURIComponent(documentId)}/export?mimeType=text%2Fplain`;
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    headers,
    signal: AbortSignal.timeout(30_000),
  });
  if (!response.ok) {
    const accessHint = credentialsPath
      ? 'Check that the Drive API is enabled and the Doc is shared with the service account.'
      : 'For a private Doc, set GOOGLE_APPLICATION_CREDENTIALS to a service-account JSON file; see README.md.';
    throw new Error(
      `Could not export Google Doc (HTTP ${response.status}). ${accessHint}`,
    );
  }

  const text = await response.text();
  if (/<(?:!doctype html|html)\b/i.test(text)) {
    throw new Error(
      'Google returned an HTML page instead of document text. Check the document ID and sharing permissions.',
    );
  }
  return text;
}

async function main() {
  const source = await loadDocumentText();
  const document = parsePublicationsDocument(source);
  await writeFile(outputPath, `${JSON.stringify(document, null, 2)}\n`, 'utf8');
  const articleCount = document.publications.reduce(
    (total, publication) => total + publication.articles.length,
    0,
  );
  console.log(`Imported ${articleCount} articles into ${path.relative(process.cwd(), outputPath)}.`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  main().catch((error) => {
    console.error(`Publication import failed: ${error.message}`);
    process.exitCode = 1;
  });
}
