type DesafioDTO = {
    id: number;
    titulo: string;
    descricao: string;
    pontos: number;
    status: string; // "ATIVO" ou "ARQUIVADO"
};

// 4. Tipo de dado do DTO (Submissao)
type SubmissaoDTO = {
    id: number;
    status: boolean; // true = validado, false = pendente
    correta: boolean | null; // true = aprovado, false = rejeitado
    desafioId: number;
    usuarioId: number;
}