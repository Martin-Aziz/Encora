import { describe, expect, it } from 'vitest';

import { signInSchema, signUpSchema } from '@encora/common';

describe('frontend smoke', () => {
  it('test_auth_contract_accepts_valid_signup_payload', () => {
    const result = signUpSchema.safeParse({
      username: 'alice',
      password: 'ValidPassw0rd!',
      confirmPassword: 'ValidPassw0rd!',
      email: 'alice@example.com'
    });

    expect(result.success).toBe(true);
  });

  it('test_auth_contract_rejects_blank_signin_password', () => {
    const result = signInSchema.safeParse({
      username: 'alice',
      password: ''
    });

    expect(result.success).toBe(false);
  });
});
