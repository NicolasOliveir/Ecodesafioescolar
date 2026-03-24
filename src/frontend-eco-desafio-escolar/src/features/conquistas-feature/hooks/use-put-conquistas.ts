import { useQuery } from "@tanstack/react-query";
import { QUERY_KEYS} from "@/constants.ts";
import { api } from "@/services/api.ts";



export function usePutConquistas(id:number, conquistas: number[]) {
    return useQuery({
    queryKey: [QUERY_KEYS.CONQUISTAS, 'conquistas'],
    queryFn: () => getPutConquistas(id, conquistas)
    });
}

async function getPutConquistas(id:number,conquistas: number[]) {

    const response = await api.put(`/conquistas/visualizar/${id}`, conquistas);
    return response.data;
}