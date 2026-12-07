const unavailable = (name: string): never => {
  throw new Error(`dvdrw: ${name} is not available in the browser build`);
};

export const existsSync = (_path: string): boolean => false;

export const readFileSync = (path: string, _encoding?: unknown): string =>
  unavailable(`readFileSync('${path}')`);

export const writeFileSync = (path: string, _data: unknown): void =>
  unavailable(`writeFileSync('${path}')`);
