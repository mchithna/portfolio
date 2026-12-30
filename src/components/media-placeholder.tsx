export function MediaPlaceholder({
  label = "Coming soon",
}: {
  label?: string;
}) {
  return (
    <div className="media-placeholder" role="img" aria-label={label}>
      <span>{label}</span>
    </div>
  );
}
