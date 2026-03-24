import { object, string, ref } from 'yup';

// Schema para alterar a senha normal (professores, secretaria, admin)
export const changePasswordSchema = object({
  currentPassword: string().required('A senha atual é obrigatória'),
  newPassword: string()
    .min(8, 'A nova senha deve ter no mínimo 8 caracteres')
    .required('A nova senha é obrigatória'),
  confirmNewPassword: string()
    .oneOf([ref('newPassword')], 'As senhas não coincidem')
    .required('Confirme a nova senha'),
});

// Schema para alterar a "senha curta" ou PIN (alunos)
export const changePinSchema = object({
  currentPin: string()
    .matches(/^\d{4}$/, 'O PIN atual deve ter 4 dígitos')
    .required('O PIN atual é obrigatório'),
  newPin: string()
    .matches(/^\d{4}$/, 'O novo PIN deve ter 4 dígitos')
    .required('O novo PIN é obrigatório'),
  confirmNewPin: string()
    .oneOf([ref('newPin')], 'Os PINs não coincidem')
    .required('Confirme o novo PIN'),
});
