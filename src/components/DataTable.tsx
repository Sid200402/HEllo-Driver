import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Edit, Trash2, Eye, MoreHorizontal } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Column {
  key: string;
  label: string;
  render?: (value: any, row: any) => React.ReactNode;
}

interface DataTableProps {
  columns: Column[];
  data: any[];
  searchPlaceholder?: string;
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
  onView?: (row: any) => void;
  onStatusToggle?: (row: any) => void;
  loading?: boolean;
  customFilters?: React.ReactNode;
}

export function DataTable({
  columns,
  data,
  searchPlaceholder = "Search...",
  onEdit,
  onDelete,
  onView,
  onStatusToggle,
  loading = false,
  customFilters,
}: DataTableProps) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = Array.isArray(data) ? data.filter((row) =>
    Object.values(row).some((value) =>
      String(value).toLowerCase().includes(searchTerm.toLowerCase())
    )
  ) : [];

  return (
    <div className="space-y-4">
      {/* Search Bar with Filters */}
      {(searchPlaceholder || customFilters) && (
        <div className="flex gap-3 items-center">
          {searchPlaceholder && (
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder={searchPlaceholder}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 glass-card border-white/20"
              />
            </div>
          )}
          {customFilters && (
            <div className="flex gap-2 items-center">
              {customFilters}
            </div>
          )}
        </div>
      )}

      {/* Table */}
      <div className="glass-card rounded-xl overflow-hidden border border-white/10">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-secondary/50">
              <tr>
                {columns.map((column) => (
                  <th
                    key={column.key}
                    className="text-left py-4 px-6 text-sm font-semibold text-foreground"
                  >
                    {column.label}
                  </th>
                ))}
                {(onEdit || onDelete || onView) && (
                  <th className="text-right py-4 px-6 text-sm font-semibold text-foreground">
                    Actions
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, index) => (
                <tr
                  key={index}
                  className="border-t border-white/5 hover:bg-white/5 transition-colors"
                >
                  {columns.map((column) => (
                    <td key={column.key} className="py-4 px-6 text-sm">
                      {column.render
                        ? column.render(row[column.key], row)
                        : row[column.key]}
                    </td>
                  ))}
                  {(onEdit || onDelete || onView) && (
                    <td className="py-4 px-6 text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="glass-card border-white/20">
                          {onView && (
                            <DropdownMenuItem onClick={() => onView(row)} className="cursor-pointer">
                              <Eye className="w-4 h-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                          )}
                          {onEdit && (
                            <DropdownMenuItem onClick={() => onEdit(row)}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                          )}
                          {row.status === 'PENDING' && (
                            <DropdownMenuItem onClick={() => onStatusToggle && onStatusToggle(row)}>
                              ✅ Approve
                            </DropdownMenuItem>
                          )}
                          {row.status === 'ACTIVE' && (
                            <DropdownMenuItem onClick={() => onStatusToggle && onStatusToggle(row)}>
                              ⚙️ Deactivate
                            </DropdownMenuItem>
                          )}
                          {row.status === 'DEACTIVE' && (
                            <DropdownMenuItem onClick={() => onStatusToggle && onStatusToggle(row)}>
                              ⚙️ Activate
                            </DropdownMenuItem>
                          )}
                          {row.status !== 'DELETED' && onDelete && (
                            <DropdownMenuItem
                              onClick={() => onDelete(row)}
                              className="text-destructive"
                            >
                              <Trash2 className="w-4 h-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          )}
                          {row.status === 'DELETED' && (
                            <DropdownMenuItem onClick={() => onStatusToggle && onStatusToggle({ ...row, status: 'ACTIVE' })}>
                              🔄 Recover
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {loading && (
          <div className="text-center py-12 text-muted-foreground">
            Loading...
          </div>
        )}
        {!loading && filteredData.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">
            No results found
          </div>
        )}
      </div>


    </div>
  );
}
