import { useState } from "react";

type Category = {
  id_category: number;
  name: string;
};

type Props = {
  categories: Category[];
  onDelete: (id: number) => void;
  onUpdate: (id: number, name: string) => void;
};

function CategoryList({ categories, onDelete, onUpdate }: Props) {

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  return (
    <ul>
      {categories.map((cat) => (
        <li key={cat.id_category}>

          {editingId === cat.id_category ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (!editName.trim()) return;

                onUpdate(cat.id_category, editName);
                setEditingId(null);
                setEditName("");
              }}
            >
              <input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
              />
              <button type="submit">💾</button>
            </form>
          ) : (
            <>
              <span>{cat.name}</span>

              <button
                onClick={() => {
                  setEditingId(cat.id_category);
                  setEditName(cat.name);
                }}
              >
                ✏️
              </button>
            </>
          )}

          <button onClick={() => onDelete(cat.id_category)}>
            ❌
          </button>

        </li>
      ))}
    </ul>
  );
}

export default CategoryList;