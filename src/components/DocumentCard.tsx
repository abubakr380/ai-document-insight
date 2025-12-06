import { FileText, Calendar, User, Hash, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Document } from "@/types/document";
import { cn } from "@/lib/utils";

interface DocumentCardProps {
  document: Document;
  isSelected: boolean;
  onSelect: (id: string) => void;
  onClick: (document: Document) => void;
}

export function DocumentCard({ document, isSelected, onSelect, onClick }: DocumentCardProps) {
  const getCategoryVariant = (classification: string) => {
    if (classification.includes("A")) return "categoryA";
    if (classification.includes("B")) return "categoryB";
    return "categoryC";
  };

  const handleCardClick = (e: React.MouseEvent) => {
    onClick(document);
  };

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSelect(document.id);
  };

  return (
    <div
      onClick={handleCardClick}
      className={cn(
        "group relative card-gradient rounded-lg border transition-all duration-200 cursor-pointer",
        "hover:shadow-card-hover hover:border-primary/30",
        isSelected
          ? "border-primary/50 ring-1 ring-primary/30 shadow-glow"
          : "border-border/50"
      )}
    >
      {/* Selection indicator */}
      <div
        onClick={handleCheckboxClick}
        className={cn(
          "absolute top-3 left-3 z-10 flex h-5 w-5 items-center justify-center rounded-md border transition-all",
          isSelected
            ? "bg-primary border-primary"
            : "border-border/50 bg-secondary/50 group-hover:border-primary/50"
        )}
      >
        {isSelected && <CheckCircle2 className="h-3.5 w-3.5 text-primary-foreground" />}
      </div>

      {/* Relevance score indicator */}
      <div className="absolute top-3 right-3">
        <div className="flex items-center gap-1.5 rounded-full bg-secondary/80 px-2 py-0.5">
          <div
            className="h-1.5 w-1.5 rounded-full"
            style={{
              backgroundColor: `hsl(${document.relevance_score * 120}, 70%, 50%)`,
            }}
          />
          <span className="text-[10px] font-mono text-muted-foreground">
            {(document.relevance_score * 100).toFixed(0)}%
          </span>
        </div>
      </div>

      <div className="p-4 pt-10">
        {/* Title */}
        <h3 className="font-medium text-foreground line-clamp-2 mb-3 group-hover:text-primary transition-colors">
          {document.title}
        </h3>

        {/* Metadata grid */}
        <div className="grid grid-cols-2 gap-2 text-xs mb-3">
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Hash className="h-3 w-3" />
            <span className="font-mono truncate">{document.document_number}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <Calendar className="h-3 w-3" />
            <span>{new Date(document.date).toLocaleDateString()}</span>
          </div>
          <div className="flex items-center gap-1.5 text-muted-foreground col-span-2">
            <User className="h-3 w-3" />
            <span className="truncate">{document.author}</span>
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-1.5">
          <Badge variant={getCategoryVariant(document.airworthiness_classification)} className="text-[10px]">
            {document.airworthiness_classification}
          </Badge>
          <Badge variant="muted" className="text-[10px] font-mono">
            {document.engine_series}
          </Badge>
        </div>

        {/* Excerpt preview */}
        {document.excerpt && (
          <p className="mt-3 text-xs text-muted-foreground line-clamp-2">
            {document.excerpt}
          </p>
        )}
      </div>
    </div>
  );
}
