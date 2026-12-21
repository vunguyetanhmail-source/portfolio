export function Tags({ items }: { items: readonly string[] }) {
  return <ul className="tags">{items.map(item => <li className="tag" key={item}>{item}</li>)}</ul>;
}
