/**
 * The glossary and the reference list, which grow with every module. They load as one chunk after start-up
 * (see app/library.ts), so the start-up bundle stays the same size however many modules are built.
 */
export { GLOSSARY, TERMS } from './glossary';
export { REFERENCES, REF_BY_ID } from './references';
