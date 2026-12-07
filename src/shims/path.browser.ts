const normalize = (segments: string[]): string[] =>
  segments.reduce<string[]>(
    (acc, segment) =>
      segment === '.' || segment === ''
        ? acc
        : segment === '..'
          ? acc.slice(0, -1)
          : [...acc, segment],
    []
  );

export const resolve = (...parts: string[]): string => {
  const joined = parts.filter(Boolean).join('/');
  const absolute = joined.startsWith('/');
  const path = normalize(joined.split('/')).join('/');

  return absolute ? `/${path}` : path;
};
