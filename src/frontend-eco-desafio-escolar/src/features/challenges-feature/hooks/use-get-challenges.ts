import {useQuery} from "@tanstack/react-query";
import {api} from "@/services/api.ts";

export function useGetChallenges() {
    return useQuery({
        queryKey: ['challenges'],
        queryFn: getChallenges,
    })
}

async function getChallenges() {
    try {
        const response = await fetch('/api/challenges');
        return response.json();

        const desafiosPromise = api.get<DesafioDTO[]>('/desafios');
        const submissoesPromise = api.get<SubmissaoDTO[]>('/submissao-desafios');

    }catch (error) {
        console.error('Erro ao buscar desafios:', error);
        throw error;
    }
}