'use client';

import { lazy } from 'react';

/**
 * The search dialog, loaded the first time a reader opens search rather than
 * on every page: Fumadocs' documented way to keep it out of the initial
 * bundle (https://fumadocs.dev/docs/ui/search, `SearchDialog`). A client
 * module, because the root layout is a server component.
 */
export default lazy(() => import('./search-dialog'));
