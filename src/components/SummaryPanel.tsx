import { X, CheckCircle2, Loader2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SummaryQuestion } from "@/types/document";
import { cn } from "@/lib/utils";

interface SummaryPanelProps {
  isOpen: boolean;
  onClose: () => void;
  questions: SummaryQuestion[];
}

export function SummaryPanel({ isOpen, onClose, questions }: SummaryPanelProps) {
  if (!isOpen) return null;

  const completedCount = questions.filter((q) => q.isComplete).length;
  const isAllComplete = completedCount === questions.length;

  return (
    <div className="fixed inset-y-0 right-0 z-30 w-full max-w-xl">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-background/60 backdrop-blur-sm" onClick={onClose} />

      {/* Panel */}
      <div className="absolute inset-y-0 right-0 w-full max-w-xl bg-card border-l border-border/50 shadow-2xl animate-slide-in flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-border/50">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
              <MessageSquare className="h-5 w-5 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-semibold">AI Summary</h2>
              <p className="text-xs text-muted-foreground">
                {isAllComplete
                  ? "Summary complete"
                  : `Processing ${completedCount}/${questions.length} questions...`}
              </p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        {/* Content */}
        <ScrollArea className="flex-1 px-6 py-4">
          <div className="space-y-6">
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
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Question header */}
                <div className="flex items-start gap-3 px-4 py-3 border-b border-border/30">
                  <div
                    className={cn(
                      "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-medium",
                      q.isComplete
                        ? "bg-success/20 text-success"
                        : q.isLoading
                        ? "bg-primary/20 text-primary"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {q.isComplete ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : q.isLoading ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      index + 1
                    )}
                  </div>
                  <p className="text-sm font-medium text-foreground leading-relaxed">
                    {q.question}
                  </p>
                </div>

                {/* Answer */}
                <div className="px-4 py-3 pl-13">
                  {q.isLoading && !q.answer ? (
                    <div className="space-y-2">
                      <div className="h-4 w-3/4 rounded animate-shimmer" />
                      <div className="h-4 w-1/2 rounded animate-shimmer" />
                    </div>
                  ) : q.answer ? (
                    <p
                      className={cn(
                        "text-sm text-muted-foreground leading-relaxed whitespace-pre-wrap",
                        q.isLoading && "streaming-cursor"
                      )}
                    >
                      {q.answer}
                    </p>
                  ) : (
                    <p className="text-sm text-muted-foreground/50 italic">
                      Waiting to process...
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Footer */}
        {isAllComplete && (
          <div className="px-6 py-4 border-t border-border/50 bg-secondary/20">
            <Button variant="outline" className="w-full" onClick={onClose}>
              Close Summary
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
