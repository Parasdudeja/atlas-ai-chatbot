const LEVELS = {
  info: "\x1b[36m[info]\x1b[0m",
  warn: "\x1b[33m[warn]\x1b[0m",
  error: "\x1b[31m[error]\x1b[0m",
};

function timestamp() {
  return new Date().toISOString();
}

export const logger = {
  info: (message, meta) => {
    // eslint-disable-next-line no-console
    console.log(`${LEVELS.info} ${timestamp()} - ${message}`, meta ?? "");
  },
  warn: (message, meta) => {
    // eslint-disable-next-line no-console
    console.warn(`${LEVELS.warn} ${timestamp()} - ${message}`, meta ?? "");
  },
  error: (message, meta) => {
    // eslint-disable-next-line no-console
    console.error(`${LEVELS.error} ${timestamp()} - ${message}`, meta ?? "");
  },
};
