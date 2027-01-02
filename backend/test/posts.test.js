// Checks every news post in content/posts, so a broken one is caught before it goes live.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const dir = path.join(__dirname, '..', 'content', 'posts');
for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.json'))) {
  test(`news post ${file}`, () => {
    const post = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
    assert.equal(`${post.slug}.json`, file);
    assert.match(post.slug, /^[a-z0-9][a-z0-9-]{0,120}$/);
    for (const key of ['title', 'category', 'summary', 'source_name']) assert.ok(post[key]?.trim(), `${key} is missing`);
    assert.match(post.source_url, /^https:\/\//);
    assert.ok(!Number.isNaN(Date.parse(post.published_at)), 'published_at is not a date');
  });
}
