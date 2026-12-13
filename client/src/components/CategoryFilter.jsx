import { usePostsStore } from "../store/postsStore.js";

export function CategoryFilter({ categories }) {
  const { selectedCategory, setCategory } = usePostsStore();
  const items = [{ id: null, label: "すべて", count: null }, ...categories];

  return (
    <div className="flex flex-wrap gap-2">
      {items.map((cat) => {
        const active = selectedCategory === cat.id;
        return (
          <button key={cat.id ?? "all"} onClick={() => setCategory(cat.id)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${active ? "bg-sky-600 text-white" : "bg-gray-800 text-gray-300 hover:bg-gray-700"}`}>
            {cat.label}
            {cat.count != null && <span className={`ml-1.5 text-xs ${active ? "text-blue-100" : "text-gray-500"}`}>{cat.count}</span>}
          </button>
        );
      })}
    </div>
  );
}
