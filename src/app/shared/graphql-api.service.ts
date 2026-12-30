import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

declare global {
  interface Window {
    NAAC_API?: string;
  }
}

interface GraphQLResponse<T> {
  data?: T;
  errors?: Array<{ message: string; extensions?: { code?: string } }>;
}

function isAuthenticationError(message: string): boolean {
  return /unauthenticated|not authenticated|unauthorized|authentication.{0,30}(?:required|fail|expired|invalid)|(?:token|jwt).{0,30}(?:expired|invalid|rejected)|(?:expired|invalid).{0,30}(?:token|jwt)|session.{0,20}(?:expired|invalid)/i.test(
    message,
  );
}

@Injectable({ providedIn: 'root' })
export class GraphqlApiService {
  readonly endpoint = window.NAAC_API || 'http://localhost:8080/graphql';
  private token = '';
  private sessionExpiredHandler: (() => void) | null = null;

  constructor(private readonly http: HttpClient) {}

  setToken(token: string): void {
    this.token = token.trim().replace(/^(?:Bearer\s+)+/i, '');
  }

  setSessionExpiredHandler(handler: () => void): void {
    this.sessionExpiredHandler = handler;
  }

  async uploadProfileImage(file: File): Promise<string> {
    if (!this.token) {
      throw new Error('Sign in before uploading a profile image.');
    }

    const formData = new FormData();
    formData.append('file', file, file.name);
    const apiUrl = new URL(this.endpoint, window.location.origin);
    const uploadUrl = new URL('/api/users/profile-image', apiUrl).toString();

    let response: { path?: unknown };
    try {
      response = await firstValueFrom(
        this.http.post<{ path?: unknown }>(uploadUrl, formData, {
          headers: new HttpHeaders({ Authorization: `Bearer ${this.token}` }),
        }),
      );
    } catch (error: unknown) {
      if (error instanceof HttpErrorResponse && error.status === 401) {
        this.sessionExpiredHandler?.();
        throw new Error('Your sign-in token was rejected or expired. Sign in again.');
      }
      throw error;
    }

    if (typeof response.path !== 'string' || !response.path.trim()) {
      throw new Error('The image upload response did not contain a saved path.');
    }
    return response.path.trim();
  }

  async request<T>(
    query: string,
    variables: Record<string, unknown> = {},
    authenticated = true,
  ): Promise<T> {
    if (authenticated && !this.token) {
      throw new Error('Sign in before making this request.');
    }

    const headers =
      authenticated
        ? new HttpHeaders({ Authorization: `Bearer ${this.token}` })
        : new HttpHeaders();
    let response: GraphQLResponse<T>;
    try {
      response = await firstValueFrom(
        this.http.post<GraphQLResponse<T>>(
          this.endpoint,
          { query, variables },
          { headers },
        ),
      );
    } catch (error: unknown) {
      if (authenticated && error instanceof HttpErrorResponse) {
        if (error.status === 401) {
          this.sessionExpiredHandler?.();
          throw new Error(
            'Your sign-in token was rejected or expired. Sign in again with an account authorized for this operation.',
          );
        }
        if (error.status === 403) {
          const errorBody = error.error as { message?: unknown } | null;
          if (typeof errorBody?.message === 'string' && isAuthenticationError(errorBody.message)) {
            this.sessionExpiredHandler?.();
          }
          throw new Error('Your account is not authorized for this operation.');
        }
      }
      throw error;
    }

    if (response.errors?.length) {
      if (
        authenticated &&
        response.errors.some(
          (error) =>
            error.extensions?.code === 'UNAUTHENTICATED' ||
            error.extensions?.code === 'TOKEN_EXPIRED' ||
            isAuthenticationError(error.message),
        )
      ) {
        this.sessionExpiredHandler?.();
      }
      throw new Error(response.errors.map((error) => error.message).join('; '));
    }
    if (response.data === undefined) {
      throw new Error('The GraphQL response did not contain data.');
    }
    return response.data;
  }
}
