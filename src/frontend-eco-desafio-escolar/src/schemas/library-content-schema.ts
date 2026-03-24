import { object, string } from 'yup';

// Define os tipos de conteúdo válidos
const contentTypes = ['VIDEO', 'ARTICLE', 'PDF'] as const;

export const libraryContentSchema = object({
  title: string().required('O título é obrigatório'),
  description: string().required('A descrição é obrigatória'),
  type: string()
    .oneOf([...contentTypes], 'Tipo inválido')
    .required('O tipo é obrigatório'),
  url: string().url('URL inválida').required('A URL é obrigatória'),
  // Por simplicidade, vamos tratar as tags como uma única string separada por vírgulas
  tagsString: string().optional().defined(),
});
