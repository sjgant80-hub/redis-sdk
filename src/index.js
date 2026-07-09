/**
 * redis-sdk · sovereign wrapper for Redis
 * Database/Cache
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://redis.io/docs/latest/develop/reference/
 * Homepage: https://redis.io
 */

export class Redis {
  constructor({ apiKey, baseURL = 'https://redis.io', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://redis.io/docs/latest/develop/reference/. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('redis ' + res.status);
    return res.json();
  }
}

export default Redis;

// Metadata
export const meta = {
  "name": "Redis",
  "category": "Database/Cache",
  "homepage": "https://redis.io",
  "docs_url": "https://redis.io/docs/latest/develop/reference/",
  "endpoints_count": 0
};
