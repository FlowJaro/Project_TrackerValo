import { useState } from "react";

type Props = {
  id: number;
  name: string;
  onDelete: (id: number) => void;
  onUpdate: (id: number, name: string) => void;
};

function CategoryCard({ id, name, onDelete, onUpdate }: Props) {

  const [editing, setEditing] = useState(false);
  const [newName, setNewName] = useState(name);

  return (
    <div className="card">

      {editing ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            onUpdate(id, newName);
            setEditing(false);
          }}
        >
          <input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
          />
          <button type="submit">💾</button>
        </form>
      ) : (
        <h3>{name}</h3>
      )}

      <div className="card-actions">
        {!editing && (
          <button onClick={() => setEditing(true)}>✏️</button>
        )}

        <button onClick={() => onDelete(id)}>❌</button>
      </div>

    </div>
  );
}

export default CategoryCard;