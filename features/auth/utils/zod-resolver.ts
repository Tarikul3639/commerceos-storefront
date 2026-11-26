import type { FieldValues, Resolver } from "react-hook-form"
import type { ZodType } from "zod"

export function zodResolver<T extends FieldValues>(
  schema: ZodType
): Resolver<T> {
  return async (values) => {
    const result = await schema.safeParseAsync(values)
    if (result.success) return { values: result.data as T, errors: {} }
    const errors: Record<string, { type: string; message: string }> = {}
    for (const issue of result.error.issues) {
      const key = String(issue.path[0] ?? "root")
      if (!errors[key])
        errors[key] = { type: issue.code, message: issue.message }
    }
    return { values: {} as T, errors: errors as never }
  }
}
