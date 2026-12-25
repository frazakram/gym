/**
 * What to tell the user when a username/password sign-in or registration fails.
 *
 * "Check your internet connection" is only true when the request itself never
 * got an answer. When the server answered with an error (or with something that
 * is not JSON, such as a gateway timeout page), the connection is fine and the
 * server is the problem, so say that instead.
 */
export type AuthFailureMessage = { title: string; description: string };

export type AuthFailure =
  | { kind: 'network' }
  | { kind: 'response'; action: 'login' | 'register'; status: number; message?: unknown };

const MAX_SERVER_MESSAGE_LENGTH = 200;

export function describeAuthFailure(failure: AuthFailure): AuthFailureMessage {
  if (failure.kind === 'network') {
    return { title: 'No connection', description: 'Check your internet connection and try again.' };
  }

  const message =
    typeof failure.message === 'string' && failure.message.length > 0 && failure.message.length < MAX_SERVER_MESSAGE_LENGTH
      ? failure.message
      : null;

  // 5xx, or an answer with no usable message (not JSON): the server is at fault.
  if (failure.status >= 500 || message === null) {
    return {
      title: 'Server problem',
      description: 'Our server is having trouble right now. Please try again in a few minutes.',
    };
  }

  return { title: failure.action === 'login' ? 'Login failed' : 'Registration failed', description: message };
}
