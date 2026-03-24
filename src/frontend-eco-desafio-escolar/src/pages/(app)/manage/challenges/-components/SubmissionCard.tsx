import { useState } from 'react';

// shadcn/ui components
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea'; // Para o motivo da rejeição

// Icons
import { formatDistanceToNow } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { Check, Clock, ExternalLink, Maximize, ThumbsDown } from 'lucide-react';
import { generateAvatarFallback } from '@/lib/utils';

// 1. Tipo de dado para uma Submissão Pendente
export type PendingSubmission = {
  submissionId: string;
  student: {
    id: string;
    name: string;
    avatarUrl?: string;
  };
  submittedAt: Date;
  evidenceUrl: string; // URL da imagem/vídeo enviado pelo aluno
};

// 2. Props do Componente
interface SubmissionCardProps {
  submission: PendingSubmission;
  onApprove: (submissionId: string) => void;
  onReject: (submissionId: string, reason: string) => void;
  isProcessing: boolean; // Indica se a aprovação/rejeição está em andamento
}

export function SubmissionCard({
  submission,
  onApprove,
  onReject,
  isProcessing,
}: SubmissionCardProps) {
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);

  const handleRejectConfirm = () => {
    if (rejectionReason.trim()) {
      onReject(submission.submissionId, rejectionReason);
      // O modal será fechado pela página pai se a mutação for bem-sucedida
    } else {
      // Adicionar feedback visual aqui se necessário
      console.error('Motivo da rejeição não pode ser vazio.');
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <Avatar className="h-10 w-10">
            <AvatarImage
              src={submission.student.avatarUrl}
              alt={submission.student.name}
            />
            <AvatarFallback>
              {generateAvatarFallback(submission.student.name) || 'U'}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle>{submission.student.name}</CardTitle>
            <CardDescription className="flex items-center gap-1.5 text-xs">
              <Clock className="h-3 w-3" />
              Enviado{' '}
              {formatDistanceToNow(submission.submittedAt, {
                addSuffix: true,
                locale: ptBR,
              })}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Dialog open={isImageModalOpen} onOpenChange={setIsImageModalOpen}>
          <DialogTrigger asChild>
            {/* O trigger é a própria imagem (ou um container clicável) */}
            <button
              className="bg-muted relative aspect-video w-full cursor-pointer overflow-hidden rounded-md border transition-opacity hover:opacity-80"
              onClick={() => setIsImageModalOpen(true)}
            >
              <img
                src={submission.evidenceUrl}
                alt={`Evidência de ${submission.student.name}`}
                className="h-full w-full object-cover"
                // Adiciona um placeholder caso a imagem não carregue
                onError={(e) => {
                  // (e.target as HTMLImageElement).src = '/placeholder-image.svg'; // Ou um SVG/placeholder local
                  (e.target as HTMLImageElement).classList.add(
                    'object-contain',
                    'p-4',
                  );
                }}
              />
              {/* Ícone de maximizar sobre a imagem */}
              <div className="absolute right-2 bottom-2 rounded-full bg-black/50 p-1.5 text-white backdrop-blur-sm">
                <Maximize className="h-4 w-4" />
              </div>
            </button>
          </DialogTrigger>
          <DialogContent className="max-w-3xl">
            <DialogHeader>
              <DialogTitle>Evidência de {submission.student.name}</DialogTitle>
              <DialogDescription>
                Enviado{' '}
                {formatDistanceToNow(submission.submittedAt, {
                  addSuffix: true,
                  locale: ptBR,
                })}
              </DialogDescription>
            </DialogHeader>
            {/* Imagem maximizada dentro do modal */}
            <div className="mt-4 max-h-[70vh] overflow-auto">
              <img
                src={submission.evidenceUrl}
                alt={`Evidência de ${submission.student.name}`}
                className="mx-auto h-auto w-full max-w-full rounded"
              />
            </div>
            <DialogFooter className="mt-4 sm:justify-start">
              <Button variant="outline" asChild>
                <a
                  href={submission.evidenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Abrir original em nova aba
                </a>
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        {/* Botão de Rejeitar (Abre Modal) */}
        <Dialog open={isRejectModalOpen} onOpenChange={setIsRejectModalOpen}>
          <DialogTrigger asChild>
            <Button variant="outline" disabled={isProcessing}>
              <ThumbsDown className="mr-2 h-4 w-4" />
              Rejeitar
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Rejeitar Submissão</DialogTitle>
              <DialogDescription>
                Explique brevemente ao aluno ({submission.student.name}) por que
                a evidência não foi aceita.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Textarea
                placeholder="Ex: A foto está escura, por favor, envie outra."
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />
            </div>
            <DialogFooter>
              <Button
                variant="outline"
                onClick={() => setIsRejectModalOpen(false)}
              >
                Cancelar
              </Button>
              <Button
                variant="destructive"
                onClick={handleRejectConfirm}
                disabled={!rejectionReason.trim() || isProcessing}
              >
                {isProcessing ? 'Rejeitando...' : 'Confirmar Rejeição'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        {/* Botão de Aprovar */}
        <Button
          onClick={() => onApprove(submission.submissionId)}
          disabled={isProcessing}
        >
          <Check className="mr-2 h-4 w-4" />
          {isProcessing ? 'Aprovando...' : 'Aprovar'}
        </Button>
      </CardFooter>
    </Card>
  );
}
