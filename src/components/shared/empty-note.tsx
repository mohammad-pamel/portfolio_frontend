export default function EmptyNote({ text = "Nothing to show here yet." }) {
  return <p className="text-sm text-muted">{text}</p>;
}
