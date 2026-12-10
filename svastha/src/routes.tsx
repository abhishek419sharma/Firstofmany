import { createBrowserRouter, createMemoryRouter, type RouteObject } from 'react-router';
import { PREVIEW } from './app/target';
import type { ComponentType } from 'react';
import Layout from './app/Layout';
import { PageError, RootError } from './app/ErrorPage';
import { withHindi } from './i18n/hindi';

/** Each page is its own lazy chunk. */
const page = (load: () => Promise<{ default: ComponentType }>): RouteObject['lazy'] => async () => ({ Component: (await load()).default });

export const routes: RouteObject[] = [
  {
    path: '/',
    Component: Layout,
    ErrorBoundary: RootError,
    HydrateFallback: () => null,
    children: [
      {
        ErrorBoundary: PageError,
        children: [
          { index: true, lazy: page(() => import('./pages/Today')) },
          { path: 'welcome', lazy: page(() => import('./pages/Welcome')) },
          { path: 'learn', lazy: page(() => import('./pages/CourseMap')) },
          { path: 'learn/:module', lazy: page(() => import('./pages/ModulePage')) },
          { path: 'learn/:module/cheat-sheet', lazy: page(() => import('./pages/CheatSheet')) },
          { path: 'learn/:module/:lesson/:folio?', lazy: page(() => import('./lesson/LessonPage')) },
          { path: 'practice', lazy: page(() => import('./pages/Practice')) },
          { path: 'practice/:tool', lazy: page(() => import('./pages/PracticeTool')) },
          { path: 'glossary', lazy: page(() => import('./pages/Glossary')) },
          { path: 'glossary/:term', lazy: page(() => import('./pages/GlossaryTerm')) },
          { path: 'search', lazy: page(() => import('./pages/Search')) },
          { path: 'cards', lazy: page(() => import('./pages/Cards')) },
          { path: 'certificate', lazy: page(() => withHindi('m19', import('./pages/Certificate'))) },
          { path: 'me', lazy: page(() => import('./pages/Me')) },
          { path: 'sources', lazy: page(() => withHindi('sources', import('./pages/Sources'))) },
          { path: 'disclaimer', lazy: page(() => import('./pages/Disclaimer')) },
          { path: 'about', lazy: page(() => import('./pages/About')) },
          { path: '*', lazy: page(() => import('./pages/NotFound')) },
        ],
      },
    ],
  },
];

const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const router = PREVIEW ? createMemoryRouter(routes) : createBrowserRouter(routes, base ? { basename: base } : undefined);
