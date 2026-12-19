import sanitizeHtml from 'sanitize-html';
import hljs from 'highlight.js';

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

const ALLOWED_TAGS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'p',
  'br',
  'hr',
  'strong',
  'em',
  'u',
  's',
  'blockquote',
  'ul',
  'ol',
  'li',
  'a',
  'img',
  'pre',
  'code',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'iframe',
  'figure',
  'figcaption',
  'span',
  'div',
];

const ALLOWED_EMBED_HOSTS = ['www.youtube.com', 'youtube.com', 'player.vimeo.com', 'www.youtube-nocookie.com'];

export function sanitizeRichHtml(dirtyHtml: string): string {
  return sanitizeHtml(dirtyHtml, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: {
      a: ['href', 'name', 'target', 'rel'],
      img: ['src', 'alt', 'title', 'width', 'height', 'loading'],
      iframe: ['src', 'title', 'width', 'height', 'allow', 'allowfullscreen', 'frameborder'],
      code: ['class'],
      pre: ['class'],
      span: ['class'],
      h2: ['id'],
      h3: ['id'],
      h4: ['id'],
      div: ['class'],
      th: ['colspan', 'rowspan'],
      td: ['colspan', 'rowspan'],
    },
    allowedSchemes: ['http', 'https', 'mailto'],
    allowedIframeHostnames: ALLOWED_EMBED_HOSTS,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ?? '';
        const isExternal = href.startsWith('http://') || href.startsWith('https://');
        return {
          tagName,
          attribs: {
            ...attribs,
            ...(isExternal ? { target: '_blank', rel: 'noopener noreferrer nofollow' } : {}),
          },
        };
      },
    },
  });
}

function slugHeading(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-');
}

export function processArticleHtml(rawHtml: string): {
  html: string;
  headings: TocHeading[];
} {
  const sanitized = sanitizeRichHtml(rawHtml);
  const headings: TocHeading[] = [];
  const usedIds = new Map<string, number>();

  // Inject deterministic IDs into h2/h3 headings for table of contents navigation
  const withHeadingIds = sanitized.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_, lvlStr: string, attrs: string, inner: string) => {
      const level = Number(lvlStr) as 2 | 3;
      const plainText = inner.replace(/<[^>]+>/g, '').trim();
      const base = slugHeading(plainText) || 'section';
      const count = usedIds.get(base) ?? 0;
      usedIds.set(base, count + 1);
      const id = count === 0 ? base : `${base}-${count}`;
      headings.push({ id, text: plainText, level });
      const cleanedAttrs = attrs.replace(/\sid="[^"]*"/gi, '');
      return `<h${level}${cleanedAttrs} id="${id}">${inner}</h${level}>`;
    }
  );

  // Highlight <pre><code class="language-..."> blocks safely on the server
  const highlighted = withHeadingIds.replace(
    /<pre([^>]*)><code(?:\s+class="language-([a-z0-9-]+)")?[^>]*>([\s\S]*?)<\/code><\/pre>/gi,
    (_, preAttrs: string, lang: string | undefined, encodedCode: string) => {
      const decoded = encodedCode
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&amp;/g, '&')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'");
      try {
        const result =
          lang && hljs.getLanguage(lang)
            ? hljs.highlight(decoded, { language: lang })
            : hljs.highlightAuto(decoded);
        return `<pre${preAttrs} class="hljs-pre"><code class="hljs language-${lang || 'plaintext'}">${result.value}</code></pre>`;
      } catch {
        return `<pre${preAttrs} class="hljs-pre"><code class="hljs">${encodedCode}</code></pre>`;
      }
    }
  );

  return { html: highlighted, headings };
}
