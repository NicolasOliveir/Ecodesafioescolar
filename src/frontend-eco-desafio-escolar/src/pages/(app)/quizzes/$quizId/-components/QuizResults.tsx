import { cn } from '@/lib/utils'
import { Link } from '@tanstack/react-router'

// shadcn/ui components
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'

// Icons
import { Award, Check, CheckCircle, X } from 'lucide-react'

// 1. Tipos de dados que este componente espera
type ResultAlternative = {
  id: string
  text: string
}
type ResultQuestion = {
  id: string
  questionText: string
  alternatives: ResultAlternative[]
  userAnswerId: string // O ID da alternativa que o usuário marcou
  correctAnswerId: string // O ID da alternativa correta
}
export type QuizResultData = {
  quizTitle: string
  score: number // Quantidade de acertos
  totalQuestions: number
  pointsGained: number // Pontos de gamificação
  questions: ResultQuestion[]
}

// 2. Props do Componente
interface QuizResultsProps {
  results: QuizResultData
}

export function QuizResults({ results }: QuizResultsProps) {
  return (
    <div className="space-y-8">
      {/* 1. Card de Sumário (A Pontuação) */}
      <Card className="text-center">
        <CardHeader>
          <CardDescription>Resultado Final</CardDescription>
          <CardTitle className="text-3xl">{results.quizTitle}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle className="h-8 w-8 text-green-500" />
            <span className="text-5xl font-bold">{results.score}</span>
            <span className="text-3xl text-muted-foreground">
              / {results.totalQuestions}
            </span>
          </div>
          <p className="text-xl">Você acertou {results.score} de {results.totalQuestions} perguntas!</p>
          <Badge className="text-lg">
            <Award className="mr-2 h-5 w-5" />
            +{results.pointsGained} Pontos Ganhos
          </Badge>
        </CardContent>
      </Card>

      <Separator />

      {/* 2. Título da Revisão */}
      <div className="text-center">
        <h2 className="text-2xl font-semibold">Revise suas Respostas</h2>
      </div>

      {/* 3. Lista de Perguntas e Respostas */}
      <div className="space-y-6">
        {results.questions.map((question, index) => {
          const isCorrect = question.userAnswerId === question.correctAnswerId

          return (
            <Card key={question.id} className="border-2">
              <CardHeader>
                <CardTitle className="flex items-center gap-3 text-lg">
                  {isCorrect ? (
                      <Check className="h-6 w-6 shrink-0 text-green-600" />
                    ) : (
                        <X className="h-6 w-6 shrink-0 text-destructive" />
                    )}
                    <span>{index + 1}. {question.questionText}</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {question.alternatives.map((alt) => {
                  const isUserAnswer = alt.id === question.userAnswerId
                  const isCorrectAnswer = alt.id === question.correctAnswerId

                  return (
                    <div
                      key={alt.id}
                      className={cn(
                        'flex items-center space-x-3 space-y-0 rounded-md border p-4',
                        isCorrectAnswer && 'border-green-400! border-2 bg-green-100/50 text-green-900',
                        isUserAnswer && !isCorrectAnswer && 'border-red-400! border-2 bg-red-200/50 text-red-900',
                      )}
                    >
                      {/* Mostra um ícone ao lado da resposta do usuário */}
                      {isUserAnswer ? (
                        isCorrect ? <Check className="h-4 w-4" /> : <X className="h-4 w-4" />
                      ) : (
                        // Mostra um ícone de 'check' na correta se o usuário errou
                        !isCorrect && isCorrectAnswer && <Check className="h-4 w-4" />
                      )}
                      
                      <span className="font-normal">{alt.text}</span>
                    </div>
                  )
                })}
              </CardContent>
            </Card>
          )
        })}
      </div>
      
      {/* 4. Botão para Voltar */}
      <Button variant="outline" className="w-full" asChild>
        <Link to="/quizzes">Voltar para a lista de Quizzes</Link>
      </Button>
    </div>
  )
}