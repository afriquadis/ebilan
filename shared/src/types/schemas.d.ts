import { z } from 'zod';
export declare const LoginSchema: z.ZodObject<{
    email: z.ZodString;
    password: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
}, {
    email: string;
    password: string;
}>;
export declare const SignupSchema: z.ZodEffects<z.ZodObject<{
    email: z.ZodString;
    firstName: z.ZodString;
    lastName: z.ZodString;
    password: z.ZodString;
    confirmPassword: z.ZodString;
}, "strip", z.ZodTypeAny, {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    confirmPassword: string;
}, {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    confirmPassword: string;
}>, {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    confirmPassword: string;
}, {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    confirmPassword: string;
}>;
export type LoginData = z.infer<typeof LoginSchema>;
export type SignupData = z.infer<typeof SignupSchema>;
//# sourceMappingURL=schemas.d.ts.map