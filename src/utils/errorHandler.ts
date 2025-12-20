export class ApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown
  ) {
    super(message);
    this.name = 'ApiError';
  }
}


export const createApiError = (
  message: string,
  statusCode?: number,
  originalError?: unknown
): ApiError => {
  return new ApiError(message, statusCode, originalError);
};