import { useState } from "react";

type Props = {
  onCreate: (name: string) => void;
};

function CategoryForm({ onCreate }: Props) {
  const [name, setName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onCreate(name);
    setName("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nueva categoría"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Crear</button>
    </form>
  );
}

export default CategoryForm;