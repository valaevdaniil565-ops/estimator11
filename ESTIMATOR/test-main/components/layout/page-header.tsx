import { PlusActionButton } from '@/components/layout/plus-action-button';

type PageHeaderProps = {
  title: string;
  subtitle: string;
  actionLabel?: string;
};

export function PageHeader({
  title,
  subtitle,
  actionLabel = 'Новый проект',
}: PageHeaderProps) {
  return (
    <div className="mb-6 flex flex-col gap-4 md:flex-row md:justify-between">
      <div>
        <h2 className="text-3xl font-semibold">{title}</h2>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      </div>

      <PlusActionButton label={actionLabel} />
    </div>
  );
}