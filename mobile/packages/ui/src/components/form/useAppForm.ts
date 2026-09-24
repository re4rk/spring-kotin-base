import { zodResolver } from '@hookform/resolvers/zod';
import {
  useForm,
  type DefaultValues,
  type FieldValues,
  type UseFormProps,
  type UseFormReturn,
} from 'react-hook-form';
import type { z } from 'zod';

export type UseAppFormOptions<TFieldValues extends FieldValues> = Omit<
  UseFormProps<TFieldValues>,
  'resolver'
>;

/**
 * Zod 스키마 + react-hook-form. RN `FormField`는 `FormFieldControl`과 함께 사용.
 */
export function useAppForm<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  options?: UseAppFormOptions<z.infer<TSchema>>,
): UseFormReturn<z.infer<TSchema>> {
  type TFieldValues = z.infer<TSchema>;

  return useForm<TFieldValues>({
    mode: 'onSubmit',
    reValidateMode: 'onChange',
    ...options,
    resolver: zodResolver(schema),
    defaultValues: options?.defaultValues as DefaultValues<TFieldValues> | undefined,
  });
}
