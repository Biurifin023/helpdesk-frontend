export function LoadingState({ label = "Carregando..." }: { label?: string }) {
  return (
    <p className="text-sm text-gray-400" role="status">
      {label}
    </p>
  );
}

export function ErrorState({ message }: { message: string }) {
  return (
    <p className="rounded-[10px] border border-feedback-danger/30 bg-feedback-danger/10 px-4 py-3 text-sm text-feedback-danger">
      {message}
    </p>
  );
}

export function EmptyState({ message }: { message: string }) {
  return <p className="text-sm text-gray-400">{message}</p>;
}
