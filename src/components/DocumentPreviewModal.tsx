import { FileText, Calendar, User, Plane, Settings2, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Document } from "@/types/document";

interface DocumentPreviewModalProps {
  document: Document | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DocumentPreviewModal({ document, open, onOpenChange }: DocumentPreviewModalProps) {
  if (!document) return null;

  const getCategoryVariant = (classification: string) => {
    if (classification.includes("A")) return "categoryA";
    if (classification.includes("B")) return "categoryB";
    return "categoryC";
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[85vh] p-0">
        <DialogHeader className="px-6 pt-6 pb-4 border-b border-border/50">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
              <FileText className="h-5 w-5 text-primary" />
            </div>
            <div className="min-w-0">
              <DialogTitle className="text-base font-semibold text-foreground leading-tight">
                {document.title}
              </DialogTitle>
              <p className="text-xs text-muted-foreground font-mono mt-0.5">
                {document.document_number}
              </p>
            </div>
          </div>
        </DialogHeader>

        <ScrollArea className="max-h-[60vh]">
          <div className="px-6 py-4 space-y-4">
            {/* PDF Preview placeholder */}
            <div className="aspect-[8.5/11] bg-muted/30 rounded-lg border border-border/50 flex flex-col items-center justify-center">
              <div className="text-center space-y-2 p-4">
                <div className="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                  <FileText className="h-6 w-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Cover Preview</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    PDF loads here
                  </p>
                </div>
              </div>
            </div>

            {/* Metadata */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                Details
              </h4>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex items-center gap-2">
                  <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="text-foreground">{document.author}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <span className="text-foreground">
                    {new Date(document.date).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Plane className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <Badge variant={getCategoryVariant(document.airworthiness_classification)} className="text-xs">
                    {document.airworthiness_classification}
                  </Badge>
                </div>

                <div className="flex items-center gap-2">
                  <Settings2 className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                  <Badge variant="muted" className="font-mono text-xs">
                    {document.engine_series}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">Relevance:</span>
                <div className="flex items-center gap-2 flex-1">
                  <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden max-w-32">
                    <div
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${document.relevance_score * 100}%` }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">
                    {(document.relevance_score * 100).toFixed(0)}%
                  </span>
                </div>
              </div>

              {document.excerpt && (
                <div className="pt-3 border-t border-border/50">
                  <h4 className="text-xs font-medium text-muted-foreground mb-1.5">Excerpt</h4>
                  <p className="text-sm text-foreground/80 leading-relaxed">
                    {document.excerpt}
                  </p>
                </div>
              )}
            </div>

            <Button variant="outline" className="w-full" size="sm">
              <ExternalLink className="h-3.5 w-3.5 mr-2" />
              Open Full Document
            </Button>
          </div>
        </ScrollArea>
      </DialogContent>
    </Dialog>
  );
}