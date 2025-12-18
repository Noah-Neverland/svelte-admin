import { z } from 'zod';

export const LoginSchema = z.object({
  username: z.string().min(2, '用户最少两位'),
  password: z.string().regex(new RegExp("^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9]).{8,}$"), {
    message: '密码至少 8 位，包含一个大写字母，一个小写字母和一个数字'
  })
});