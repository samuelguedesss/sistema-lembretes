import { z } from 'zod'

// role NÃO entra aqui: o padrão 'user' vem do banco e o cliente não escolhe o próprio papel.
// Campos fora do schema (ex.: "role": "admin") são descartados pelo parse.
export const criarUsuario = z.object({
    nome: z.string({ message: 'O nome é obrigatório' })
        .trim()
        .min(2, 'O nome deve ter no mínimo 2 caracteres')
        .max(120, 'O nome deve ter no máximo 120 caracteres'),

    email: z.string({ message: 'O e-mail é obrigatório' })
        .trim()
        .toLowerCase()
        .max(160, 'O e-mail deve ter no máximo 160 caracteres')
        .pipe(z.email({ message: 'E-mail inválido' })),

    senha: z.string({ message: 'A senha é obrigatória' })
        .min(8, 'A senha deve ter no mínimo 8 caracteres')
        // bcrypt só usa os primeiros 72 BYTES; acento ocupa 2 bytes em UTF-8, então conta bytes, não letras
        .refine(
            (senha) => Buffer.byteLength(senha, 'utf8') <= 72,
            { message: 'A senha é longa demais' }
        ),
});