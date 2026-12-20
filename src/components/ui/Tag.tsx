function Tag({ label }: { label: string }) {
  return (
    <li className="rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent md:text-sm">
      {label}
    </li>
  );
}

export default Tag;
