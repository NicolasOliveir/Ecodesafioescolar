import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCNPJ(cnpj: string) {
  cnpj = cnpj.replace(/\D/g, '');
  // Formata o CNPJ no padrão 00.000.000/0000-00
  return cnpj.replace(
    /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
    '$1.$2.$3/$4-$5',
  );
}

export function formatTelefone(telefone: string) {
  telefone = telefone.replace(/\D/g, '');
  // Formata o telefone no padrão (00) 00000-0000 ou (00) 0000-0000
  if (telefone.length === 11) {
    return telefone.replace(/^(\d{2})(\d{5})(\d{4})$/, '($1) $2-$3');
  } else if (telefone.length === 10) {
    return telefone.replace(/^(\d{2})(\d{4})(\d{4})$/, '($1) $2-$3');
  }
  return telefone;
}

export function formatCEP(cep: string) {
  cep = cep.replace(/\D/g, '');
  // Formata o CEP no padrão 00000-000
  return cep.replace(/^(\d{5})(\d{3})$/, '$1-$2');
}

export function generateAvatarFallback(name: string) {
  const names = name.split(' ');
  const initials = names.map((name) => name[0]).join('');
  return initials.toUpperCase();
}
