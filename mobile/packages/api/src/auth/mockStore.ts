import type { UserResponse } from './types';

type MockUserRecord = UserResponse & { password: string };

const usersByEmail = new Map<string, MockUserRecord>();

let nextUserId = 2;

/** Mock 전용 — 앱 재시작 시 초기화됨 */
export function seedMockUsers(): void {
  if (usersByEmail.size > 0) {
    return;
  }

  usersByEmail.set('demo@example.com', {
    id: 1,
    email: 'demo@example.com',
    name: '데모',
    roles: ['USER'],
    password: 'demo1234',
  });
}

export function findMockUserByEmail(email: string): MockUserRecord | undefined {
  return usersByEmail.get(email.trim().toLowerCase());
}

export function createMockUser(input: {
  email: string;
  name: string;
  password: string;
}): UserResponse {
  const email = input.email.trim().toLowerCase();
  const record: MockUserRecord = {
    id: nextUserId++,
    email,
    name: input.name.trim(),
    roles: ['USER'],
    password: input.password,
  };
  usersByEmail.set(email, record);
  return {
    id: record.id,
    email: record.email,
    name: record.name,
    roles: record.roles,
  };
}

export function findMockUserById(id: number): UserResponse | undefined {
  for (const record of usersByEmail.values()) {
    if (record.id === id) {
      return {
        id: record.id,
        email: record.email,
        name: record.name,
        roles: record.roles,
      };
    }
  }
  return undefined;
}
