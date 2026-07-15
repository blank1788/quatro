import { cn } from "@/lib/utils";

interface PageHeaderProps {
  actions?: React.ReactNode;
  className?: string;
  description?: string;
  title: string;
}

export function PageHeader({ title, description, actions, className }: PageHeaderProps) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      <div>
        <h2 className="font-semibold text-3xl tracking-tight">{title}</h2>
        {description && <p className="text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex items-center space-x-2">{actions}</div>}
    </div>
  );
}
