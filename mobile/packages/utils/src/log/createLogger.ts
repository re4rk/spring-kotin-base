export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export type Logger = {
  debug: (...args: unknown[]) => void;
  info: (...args: unknown[]) => void;
  warn: (...args: unknown[]) => void;
  error: (...args: unknown[]) => void;
};

function isDevEnvironment(): boolean {
  return typeof __DEV__ !== 'undefined' && __DEV__;
}

export type CreateLoggerOptions = {
  /** `false`면 debug/info도 운영에서 출력 (기본: dev만) */
  verboseInProduction?: boolean;
};

export function createLogger(scope: string, options: CreateLoggerOptions = {}): Logger {
  const { verboseInProduction = false } = options;
  const prefix = `[${scope}]`;

  const shouldLogDebug = () => isDevEnvironment() || verboseInProduction;

  return {
    debug: (...args) => {
      if (shouldLogDebug()) {
        console.debug(prefix, ...args);
      }
    },
    info: (...args) => {
      if (shouldLogDebug()) {
        console.info(prefix, ...args);
      }
    },
    warn: (...args) => {
      console.warn(prefix, ...args);
    },
    error: (...args) => {
      console.error(prefix, ...args);
    },
  };
}
