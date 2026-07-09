/**
 * redis-sdk TypeScript declarations
 */
export interface RedisOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Redis {
  constructor(options?: RedisOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Redis;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
