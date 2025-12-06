import { Filter, X, Calendar, User, Plane, Settings2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { FilterState } from "@/types/document";
import { airworthinessOptions, engineSeriesOptions } from "@/data/mockDocuments";

interface FilterSidebarProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  onClearFilters: () => void;
}

export function FilterSidebar({ filters, onFilterChange, onClearFilters }: FilterSidebarProps) {
  const hasActiveFilters = 
    filters.airworthiness.length > 0 ||
    filters.engineSeries.length > 0 ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.author;

  const handleAirworthinessChange = (value: string, checked: boolean) => {
    const updated = checked
      ? [...filters.airworthiness, value]
      : filters.airworthiness.filter((v) => v !== value);
    onFilterChange({ ...filters, airworthiness: updated });
  };

  const handleEngineSeriesChange = (value: string, checked: boolean) => {
    const updated = checked
      ? [...filters.engineSeries, value]
      : filters.engineSeries.filter((v) => v !== value);
    onFilterChange({ ...filters, engineSeries: updated });
  };

  return (
    <aside className="w-72 border-r border-border/50 bg-sidebar flex flex-col">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <span className="font-medium text-sm">Filters</span>
        </div>
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={onClearFilters} className="h-7 px-2 text-xs">
            <X className="h-3 w-3 mr-1" />
            Clear
          </Button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-6">
        {/* Airworthiness Classification */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Plane className="h-4 w-4 text-muted-foreground" />
            <span>Airworthiness</span>
          </div>
          <div className="space-y-2 pl-6">
            {airworthinessOptions.map((option) => (
              <div key={option} className="flex items-center gap-2">
                <Checkbox
                  id={`airworthiness-${option}`}
                  checked={filters.airworthiness.includes(option)}
                  onCheckedChange={(checked) =>
                    handleAirworthinessChange(option, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`airworthiness-${option}`}
                  className="text-sm text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                >
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-border/50" />

        {/* Engine Series */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Settings2 className="h-4 w-4 text-muted-foreground" />
            <span>Engine Series</span>
          </div>
          <div className="space-y-2 pl-6 max-h-48 overflow-y-auto">
            {engineSeriesOptions.map((option) => (
              <div key={option} className="flex items-center gap-2">
                <Checkbox
                  id={`engine-${option}`}
                  checked={filters.engineSeries.includes(option)}
                  onCheckedChange={(checked) =>
                    handleEngineSeriesChange(option, checked as boolean)
                  }
                />
                <Label
                  htmlFor={`engine-${option}`}
                  className="text-sm font-mono text-muted-foreground cursor-pointer hover:text-foreground transition-colors"
                >
                  {option}
                </Label>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-border/50" />

        {/* Date Range */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>Date Range</span>
          </div>
          <div className="space-y-2 pl-6">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">From</Label>
              <Input
                type="date"
                value={filters.dateFrom}
                onChange={(e) => onFilterChange({ ...filters, dateFrom: e.target.value })}
                className="h-8 text-xs bg-secondary/50"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">To</Label>
              <Input
                type="date"
                value={filters.dateTo}
                onChange={(e) => onFilterChange({ ...filters, dateTo: e.target.value })}
                className="h-8 text-xs bg-secondary/50"
              />
            </div>
          </div>
        </div>

        <Separator className="bg-border/50" />

        {/* Author */}
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-medium text-foreground">
            <User className="h-4 w-4 text-muted-foreground" />
            <span>Author</span>
          </div>
          <div className="pl-6">
            <Input
              type="text"
              placeholder="Search by author..."
              value={filters.author}
              onChange={(e) => onFilterChange({ ...filters, author: e.target.value })}
              className="h-8 text-xs bg-secondary/50"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
