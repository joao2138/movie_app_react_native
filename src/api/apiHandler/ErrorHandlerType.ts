export type ErrorHandler = {
  predicate: (error: Error, body?: any) => boolean | Promise<boolean>;
  handler: (error: Error, body?: any) => void | Promise<void>;
};


export type Interceptors = ErrorHandler | ErrorHandler[] | undefined;