import { X, Sparkles, FileText, GitCompare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Document } from "@/types/document";

interface SelectedDocumentsPanelProps {
  documents: Document[];
  onRemove: (id: string) => void;
  onClearAll: () => void;
  onSummarize: () => void;
  onCompare: () => void;
  isLoading: boolean;
  isComparing: boolean;
}

export function SelectedDocumentsPanel({
  documents,
  onRemove,
  onClearAll,
  onSummarize,
  onCompare,
  isLoading,
  isComparing,
}: SelectedDocumentsPanelProps) {
  if (documents.length === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20 w-full max-w-3xl px-4">
      <div className="glass rounded-xl border border-border/50 shadow-card overflow-hidden animate-scale-in">
        <div className="flex items-center justify-between px-4 py-2 border-b border-border/50">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10">
              <FileText className="h-3.5 w-3.5 text-primary" />
            </div>
            <span className="text-sm font-medium">
              {documents.length} document{documents.length !== 1 ? "s" : ""} selected
            </span>
          </div>
          <Button variant="ghost" size="sm" onClick={onClearAll} className="h-7 text-xs">
            Clear all
          </Button>
        </div>

        <ScrollArea className="max-h-32">
          <div className="flex flex-wrap gap-2 p-3">
            {documents.map((doc) => (
              <div
                key={doc.id}
                className="flex items-center gap-2 rounded-md bg-secondary/80 px-2.5 py-1.5 text-xs"
              >
                <span className="max-w-40 truncate text-foreground">{doc.title}</span>
                <button
                  onClick={() => onRemove(doc.id)}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="px-4 py-3 border-t border-border/50 bg-secondary/30">
          <div className="flex gap-2">
            <Button
              variant="summarize"
              size="lg"
              onClick={onSummarize}
              disabled={isLoading || isComparing}
              className="flex-1"
            >
              {isLoading ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Summarize
                </>
              )}
            </Button>
            {documents.length >= 2 && (
              <Button
                variant="outline"
                size="lg"
                onClick={onCompare}
                disabled={isLoading || isComparing}
                className="flex-1"
              >
                {isComparing ? (
                  <>
                    <div className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
                    Comparing...
                  </>
                ) : (
                  <>
                    <GitCompare className="h-4 w-4" />
                    Compare
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
