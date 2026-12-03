interface PageHeaderProps {
  title: string;
  description: string;
}

export function PageHeader({ title, description }: PageHeaderProps) {
  return (
    <header className="mb-8">
      <h1 className="text-xl font-semibold text-neutral-100">{title}</h1>
      <p className="mt-1 text-sm text-neutral-400">{description}</p>
    </header>
  );
}
