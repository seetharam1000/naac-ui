import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { GraphqlApiService } from './graphql-api.service';
import { Account, Gender, LoginPayload, Role } from './models';

interface AuthSession {
  token: string;
  user: Account;
}

interface TokenTiming {
  idleTimeoutMs: number;
}

const USER_ACTIVITY_EVENTS = [
  'click',
  'keydown',
  'mousedown',
  'mousemove',
  'scroll',
  'touchstart',
] as const;

function getTokenTiming(token: string): TokenTiming | null {
  const segments = token.split('.');
  if (segments.length !== 3) return null;

  try {
    const encodedPayload = segments[1].replace(/-/g, '+').replace(/_/g, '/');
    const payload = JSON.parse(
      atob(encodedPayload.padEnd(Math.ceil(encodedPayload.length / 4) * 4, '=')),
    ) as { exp?: unknown; iat?: unknown };
    if (typeof payload.exp !== 'number' || !Number.isFinite(payload.exp)) return null;

    // The JWT lifetime is the only backend-provided timeout available to the UI.
    const idleTimeoutMs =
      typeof payload.iat === 'number' &&
      Number.isFinite(payload.iat) &&
      payload.exp > payload.iat
        ? (payload.exp - payload.iat) * 1000
        : payload.exp * 1000 - Date.now();
    return { idleTimeoutMs };
  } catch {
    return null;
  }
}

function isRole(value: unknown): value is Role {
  return value === 'ADMIN' || value === 'USER';
}

function isGender(value: unknown): value is Gender | null {
  return value === null || value === 'Male' || value === 'Female' || value === 'Transgender';
}

function isNullableString(value: unknown): value is string | null {
  return value === null || typeof value === 'string';
}

function isAccount(value: unknown): value is Account {
  if (typeof value !== 'object' || value === null) return false;
  if (!('username' in value) || typeof value.username !== 'string') return false;
  if (!('role' in value) || !isRole(value.role)) return false;
  if (!('status' in value) || typeof value.status !== 'boolean') return false;
  if (!('message' in value) || typeof value.message !== 'string') return false;

  const requiredStringFieldsAreValid = [
    'enrollId',
    'department',
    'category',
    'designation',
    'dob',
    'doj',
    'doe',
    'createdDate',
    'updatedDate',
    'profileImage',
  ].every(
    (field) =>
      field in value &&
      isNullableString((value as Record<string, unknown>)[field]),
  );
  const contactStringFieldsAreValid = [
    'emailId',
    'primaryMobileNumber',
    'secondaryMobileNumber',
  ].every(
      (field) =>
        field in value &&
        isNullableString((value as Record<string, unknown>)[field]),
    );
  const departmentIdIsValid =
    !('departmentId' in value) ||
    isNullableString((value as Record<string, unknown>)['departmentId']);
  return (
    requiredStringFieldsAreValid &&
    contactStringFieldsAreValid &&
    departmentIdIsValid &&
    'gender' in value &&
    isGender(value.gender)
  );
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  currentUser: Account | null = null;
  private token = '';
  private idleTimer: ReturnType<typeof setTimeout> | null = null;
  private idleTimeoutMs = 0;
  private idleDeadline = 0;
  private readonly onUserActivity = (): void => this.resetIdleTimer();

  constructor(
    private readonly api: GraphqlApiService,
    private readonly router: Router,
  ) {
    for (const event of USER_ACTIVITY_EVENTS) {
      window.addEventListener(event, this.onUserActivity, { passive: true });
    }

    this.api.setSessionExpiredHandler(() => {
      this.handleSessionExpired();
    });

    const session = this.readSession();
    if (session) {
      this.token = session.token;
      this.currentUser = session.user;
      this.api.setToken(session.token);
      this.scheduleSessionExpiry(session.token);
    }
  }

  async login(enrollId: string, password: string): Promise<void> {
    const data = await this.api.request<{ login: LoginPayload }>(
      `mutation Login($enrollId: String!, $password: String!) {
        login(enrollId: $enrollId, password: $password) {
          username
          enrollId
          department
          departmentId
          category
          designation
          dob
          doj
          doe
          createdDate
          updatedDate
          profileImage
          emailId
          primaryMobileNumber
          secondaryMobileNumber
          gender
          role
          status
          token
          message
        }
      }`,
      { enrollId, password },
      false,
    );
    const result = data.login;
    if (!result.status || !result.token || !result.username || !isRole(result.role)) {
      throw new Error(result.message || 'Login failed.');
    }

    const user: Account = {
      username: result.username,
      enrollId: result.enrollId,
      department: result.department,
      departmentId: result.departmentId ?? null,
      category: result.category,
      designation: result.designation,
      dob: result.dob,
      doj: result.doj,
      doe: result.doe,
      createdDate: result.createdDate,
      updatedDate: result.updatedDate,
      profileImage: result.profileImage,
      emailId: result.emailId ?? null,
      primaryMobileNumber: result.primaryMobileNumber ?? null,
      secondaryMobileNumber: result.secondaryMobileNumber ?? null,
      gender: result.gender,
      role: result.role,
      status: result.status,
      message: result.message,
    };
    this.token = result.token;
    this.currentUser = user;
    this.api.setToken(result.token);
    sessionStorage.setItem('naac-auth', JSON.stringify({ token: result.token, user }));
    this.scheduleSessionExpiry(result.token);
  }

  logout(): void {
    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleTimer = null;
    this.idleTimeoutMs = 0;
    this.idleDeadline = 0;
    this.token = '';
    this.currentUser = null;
    this.api.setToken('');
    sessionStorage.removeItem('naac-auth');
  }

  private scheduleSessionExpiry(token: string): void {
    const timing = getTokenTiming(token);
    if (timing === null) return;
    if (timing.idleTimeoutMs <= 0) {
      this.handleSessionExpired();
      return;
    }

    this.idleTimeoutMs = timing.idleTimeoutMs;
    this.idleDeadline = 0;
    this.resetIdleTimer();
  }

  private resetIdleTimer(): void {
    if (!this.currentUser || !this.idleTimeoutMs) return;

    const now = Date.now();
    if (this.idleDeadline && now >= this.idleDeadline) {
      this.handleSessionExpired();
      return;
    }

    if (this.idleTimer) clearTimeout(this.idleTimer);
    this.idleDeadline = now + this.idleTimeoutMs;
    this.armIdleTimer();
  }

  private armIdleTimer(): void {
    const remaining = this.idleDeadline - Date.now();
    if (remaining <= 0) {
      this.handleSessionExpired();
      return;
    }

    this.idleTimer = setTimeout(() => {
      if (Date.now() >= this.idleDeadline) {
        this.handleSessionExpired();
      } else {
        this.armIdleTimer();
      }
    }, Math.min(remaining, 2_147_483_647));
  }

  private handleSessionExpired(): void {
    this.logout();
    void this.router.navigate(['/login']);
  }

  private readSession(): AuthSession | null {
    const stored = sessionStorage.getItem('naac-auth');
    if (!stored) return null;

    try {
      const value: unknown = JSON.parse(stored);
      if (
        typeof value === 'object' &&
        value !== null &&
        'token' in value &&
        typeof value.token === 'string' &&
        value.token.length > 0 &&
        'user' in value &&
        isAccount(value.user)
      ) {
        return { token: value.token, user: value.user };
      }
    } catch {
      sessionStorage.removeItem('naac-auth');
      return null;
    }

    sessionStorage.removeItem('naac-auth');
    return null;
  }
}
