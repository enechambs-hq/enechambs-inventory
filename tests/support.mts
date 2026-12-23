/** What axios throws for a non-2xx response. */
export const httpError = (status: number, message: string | string[]) =>
  Object.assign(new Error(`Request failed with status code ${status}`), {
    response: { status, data: { success: false, message } },
  });

export const networkError = () => Object.assign(new Error('Network Error'), {});
