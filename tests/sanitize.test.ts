import { describe, expect, it } from 'vitest';
import { processArticleHtml, sanitizeRichHtml } from '@/lib/utils/sanitize';

describe('Rich HTML Sanitization & Article Processing', () => {
  it('strips malicious script tags and inline event handlers', () => {
    const dirty =
      '<p>Hello</p><script>alert("xss")</script><img src="https://example.com/a.png" onerror="alert(1)" /><a href="javascript:alert(1)">Click</a>';
    const clean = sanitizeRichHtml(dirty);
    expect(clean).not.toContain('<script>');
    expect(clean).not.toContain('onerror');
    expect(clean).not.toContain('javascript:');
    expect(clean).toContain('<p>Hello</p>');
  });

  it('extracts table of contents headings and highlights code blocks', () => {
    const article =
      '<h2>Architecture Overview</h2><p>Details here.</p><h3>Database Schema</h3><pre><code class="language-sql">SELECT 1;</code></pre>';
    const { html, headings } = processArticleHtml(article);
    expect(headings).toHaveLength(2);
    expect(headings[0]).toEqual({ id: 'architecture-overview', text: 'Architecture Overview', level: 2 });
    expect(headings[1]).toEqual({ id: 'database-schema', text: 'Database Schema', level: 3 });
    expect(html).toContain('id="architecture-overview"');
    expect(html).toContain('hljs-pre');
  });
});
