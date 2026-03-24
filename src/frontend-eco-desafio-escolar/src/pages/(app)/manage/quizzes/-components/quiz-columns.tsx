'use client';

import { type ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';
import { Calendar, CheckCircle, Clock, MoreHorizontal } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from "@/lib/utils";
import { Link } from '@tanstack/react-router';
import type { QuizModel } from '@/features/quizzes-feature';

// 1. Defina o tipo de dado para o Quiz
export type Quiz = {
    id: string;
    title: string;
    deadline: Date | null;
    submissionCount: number;
    totalQuestions: number;
};

// Função para determinar o status do quiz
const getQuizStatus = (deadline: Date | null) => {
    if (!deadline) {
        return { text: 'Aberto', icon: CheckCircle, color: 'text-green-600' };
    }
    const now = new Date();
    if (now > deadline) {
        return { text: 'Encerrado', icon: Clock, color: 'text-muted-foreground' };
    }
    return { text: 'Em Andamento', icon: Calendar, color: 'text-blue-600' };
};

export const columns: ColumnDef<QuizModel>[] = [
    // Coluna "Ações"
    {
        id: 'actions',
        size: 40,
        cell: ({ row }) => {
            const quiz = row.original;
            return (
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Abrir menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Ações do Quiz</DropdownMenuLabel>
                        <DropdownMenuItem asChild>
                            {/* O link de "Resultados" levaria para uma nova página de estatísticas */}
                            <Link to="/manage/quizzes/$quizId/results" params={{ quizId: quiz.id }}>
                                Ver Resultados
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            {/* O link de "Editar" levaria para a tela de criação, mas pré-preenchida */}
                            <Link to="/manage/quizzes/$quizId/edit" params={{ quizId: quiz.id }}>
                                Editar
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                            Arquivar Quiz
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            );
        },
    },
    // Coluna "Título do Quiz"
    {
        accessorKey: 'titulo',
        header: 'Título',
        cell: ({ row }) => {
            console.log(row)
            const titulo = row.getValue('titulo') as string | null;
            console.log(titulo)
            return (
                <div className="flex items-center gap-2">
                    <span>{titulo}</span>
                </div>
            );
        }
    },
    // Coluna "Status (Prazo)"
    {
        accessorKey: 'deadline',
        header: 'Status',
        cell: ({ row }) => {
            const deadline = row.getValue('dataLimite') as Date | null;
            const status = getQuizStatus(deadline);
            const Icon = status.icon;

            return (
                <div className={cn('flex items-center gap-2', status.color)}>
                    <Icon className="h-4 w-4" />
                    <span>{status.text}</span>
                </div>
            );
        },
    },
    // Coluna "Prazo Limite"
    {
        id: 'dataLimite',
        accessorFn: (row) => row.dataLimite,
        header: 'Prazo Limite',
        cell: ({ row }) => {
            const deadline = row.getValue('dataLimite') as Date | null;
            return deadline ? (
                format(deadline, 'dd/MM/yyyy')
            ) : (
                <span className="text-muted-foreground">Sem prazo</span>
            );
        },
    },
    // Coluna "Respostas"
    {
        accessorKey: 'submissionCount',
        header: 'Respostas',
        cell: ({ row }) => {
            return (
                <div className="text-center">{row.getValue('submissionCount')}</div>
            );
        },
    },
];