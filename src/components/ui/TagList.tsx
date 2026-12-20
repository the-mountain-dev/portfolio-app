import Tag from "./Tag";

function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <Tag key={t} label={t} />
      ))}
    </ul>
  );
}

export default TagList;
