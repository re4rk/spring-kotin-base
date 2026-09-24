import { z } from 'zod';

export const nameSchema = z
  .string()
  .trim()
  .min(1, '이름을 입력해 주세요.')
  .max(50, '이름은 50자 이하여야 합니다.');

export const emailSchema = z
  .string()
  .trim()
  .min(1, '이메일을 입력해 주세요.')
  .email('올바른 이메일 형식이 아닙니다.');

export type PasswordRuleOptions = {
  minLength?: number;
  requireLetter?: boolean;
  requireNumber?: boolean;
};

export function createPasswordSchema(options: PasswordRuleOptions = {}) {
  const { minLength = 8, requireLetter = true, requireNumber = true } = options;

  let schema = z.string().min(minLength, `비밀번호는 ${minLength}자 이상이어야 합니다.`);

  if (requireLetter) {
    schema = schema.regex(/[A-Za-z가-힣]/, '비밀번호에 문자를 포함해 주세요.');
  }
  if (requireNumber) {
    schema = schema.regex(/\d/, '비밀번호에 숫자를 포함해 주세요.');
  }

  return schema;
}

/** 기본 회원가입용 (8자+, 문자+숫자) */
export const passwordSchema = createPasswordSchema();

export const phoneKRSchema = z
  .string()
  .trim()
  .transform((s) => s.replace(/\D/g, ''))
  .refine((digits) => digits.length >= 9 && digits.length <= 11, {
    message: '올바른 전화번호를 입력해 주세요.',
  });
