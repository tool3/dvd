export const spawn = (command: string): never => {
  throw new Error(`dvdrw: cannot spawn '${command}' in the browser build`);
};
