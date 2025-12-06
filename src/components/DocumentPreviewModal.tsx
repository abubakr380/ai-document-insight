import { X, FileText, Calendar, User, Hash, Plane, Settings2, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Document } from "@/types/document";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface DocumentPreviewModalProps {
  document: Document | null;
  isOpen: boolean;
  onClose: () => void;
}

export function DocumentPreviewModal({ document, isOpen, onClose }: DocumentPreviewModalProps) {
  if (!document) return null;

  const getCategoryVariant = (classification: string) => {
    if (classification.includes("A")) return "categoryA";
    if (classification.includes("B")) return "categoryB";
    return "categoryC";
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[85vh] p-0 gap-0 bg-card border-border/50">
        <DialogHeader className="px-6 py-4 border-b border-border/50">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-1">
                <DialogTitle className="text-lg font-semibold text-foreground leading-tight">
                  {document.title}
                </DialogTitle>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="font-mono">{document.document_number}</span>
                  <span>•</span>
                  <span>{new Date(document.date).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="flex flex-1 overflow-hidden">
          {/* PDF Preview */}
          <div className="flex-1 bg-muted/30 flex items-center justify-center p-6">
            <div className="w-full max-w-md aspect-[8.5/11] bg-background rounded-lg shadow-card border border-border/50 flex flex-col items-center justify-center gap-4">
              <div className="text-center space-y-3 p-8">
                <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                  <FileText className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Document Cover Preview</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    PDF preview would load here
                  </p>
                </div>
                <div className="pt-4 space-y-2">
                  <p className="text-lg font-semibold text-foreground">{document.title}</p>
                  <p className="text-sm text-muted-foreground font-mono">{document.document_number}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Metadata sidebar */}
          <div className="w-72 border-l border-border/50 bg-secondary/20 p-4 overflow-y-auto">
            <h3 className="text-sm font-semibold text-foreground mb-4">Document Details</h3>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <User className="h-3.5 w-3.5" />
                  <span>Author</span>
                </div>
                <p className="text-sm text-foreground pl-5">{document.author}</p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Hash className="h-3.5 w-3.5" />
                  <span>Document Number</span>
                </div>
                <p className="text-sm text-foreground font-mono pl-5">{document.document_number}</p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar className="h-3.5 w-3.5" />
                  <span>Date</span>
                </div>
                <p className="text-sm text-foreground pl-5">
                  {new Date(document.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Plane className="h-3.5 w-3.5" />
                  <span>Airworthiness</span>
                </div>
                <div className="pl-5">
                  <Badge variant={getCategoryVariant(document.airworthiness_classification)}>
                    {document.airworthiness_classification}
                  </Badge>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Settings2 className="h-3.5 w-3.5" />
                  <span>Engine Series</span>
                </div>
                <div className="pl-5">
                  <Badge variant="muted" className="font-mono">
                    {document.engine_series}
                  </Badge>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <span className="h-3.5 w-3.5 flex items-center justify-center text-[10px]">%</span>
                  <span>Relevance Score</span>
                </div>
                <div className="pl-5 flex items-center gap-2">
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all"
                      style={{ width: `${document.relevance_score * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {(document.relevance_score * 100).toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

            {document.excerpt && (
              <div className="mt-6 pt-4 border-t border-border/50">
                <h4 className="text-xs font-medium text-muted-foreground mb-2">Excerpt</h4>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {document.excerpt}
                </p>
              </div>
            )}

            <div className="mt-6">
              <Button variant="outline" className="w-full" size="sm">
                <ExternalLink className="h-4 w-4 mr-2" />
                Open Full Document
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
