import { CheckCircle2, Loader2, MessageSquare, Sparkles } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SummaryQuestion } from "@/types/document";
import { cn } from "@/lib/utils";

interface SummaryInlinePanelProps {
  questions: SummaryQuestion[];
  isVisible: boolean;
}

export function SummaryInlinePanel({ questions, isVisible }: SummaryInlinePanelProps) {
  if (!isVisible || questions.length === 0) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center p-6 bg-muted/20">
        <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
          <Sparkles className="h-8 w-8 text-primary" />
        </div>
        <p className="text-sm font-medium text-muted-foreground">AI Summary</p>
        <p className="text-xs text-muted-foreground/70 mt-1 max-w-[200px]">
          Select documents and click "Summarise" to generate an AI analysis
        </p>
      </div>
    );
  }

  const completedCount = questions.filter((q) => q.isComplete).length;
  const isAllComplete = completedCount === questions.length;

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-border/50">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
          <MessageSquare className="h-4 w-4 text-primary" />
        </div>
        <div>
          <h3 className="text-sm font-semibold">AI Summary</h3>
          <p className="text-[10px] text-muted-foreground">
            {isAllComplete
              ? "Complete"
              : `${completedCount}/${questions.length} questions`}
          </p>
        </div>
      </div>

      {/* Content */}
      <ScrollArea className="flex-1 px-4 py-3">
        <div className="space-y-4">
          {questions.map((q, index) => (
            <div
              key={q.id}
              className={cn(
                "rounded-lg border transition-all duration-300",
                q.isComplete
                  ? "border-border/50 bg-secondary/30"
                  : q.isLoading
                  ? "border-primary/30 bg-primary/5"
                  : "border-border/30 bg-secondary/10"
              )}
            >
              {/* Question header */}
              <div className="flex items-start gap-2 px-3 py-2 border-b border-border/30">
                <div
                  className={cn(
                    "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-medium",
                    q.isComplete
                      ? "bg-success/20 text-success"
                      : q.isLoading
                      ? "bg-primary/20 text-primary"
                      : "bg-muted text-muted-foreground"
                  )}
                >
                  {q.isComplete ? (
                    <CheckCircle2 className="h-3 w-3" />
                  ) : q.isLoading ? (
                    <Loader2 className="h-3 w-3 animate-spin" />
                  ) : (
                    index + 1
                  )}
                </div>
                <p className="text-xs font-medium text-foreground leading-relaxed">
                  {q.question}
                </p>
              </div>

              {/* Answer */}
              <div className="px-3 py-2">
                {q.isLoading && !q.answer ? (
                  <div className="space-y-1.5">
                    <div className="h-3 w-3/4 rounded animate-shimmer" />
                    <div className="h-3 w-1/2 rounded animate-shimmer" />
                  </div>
                ) : q.answer ? (
                  <p
                    className={cn(
                      "text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap",
                      q.isLoading && "streaming-cursor"
                    )}
                  >
                    {q.answer}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground/50 italic">
                    Waiting...
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}