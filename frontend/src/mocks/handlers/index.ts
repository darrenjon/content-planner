import type { HttpHandler } from 'msw/http';

// Happy-path defaults only. Error and edge cases are set per-test with
// `server.use(...)`, which `afterEach` resets.
export const handlers: HttpHandler[] = [];
