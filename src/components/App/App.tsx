import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchNotes, deleteNote } from "../../services/noteService";
import { NoteList } from "../NoteList/NoteList";
import { Modal } from "../Modal/Modal";

import css from "./App.module.css";

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const queryClient = useQueryClient();

  const { data, error, isLoading, isError } = useQuery({
    queryKey: ["notes", currentPage, searchQuery],
    queryFn: () =>
      fetchNotes({
        page: currentPage,
        perPage: 12,
        search: searchQuery,
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  const onDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error: {error?.message}</p>}
        {/* {data && <pre>{JSON.stringify(data, null, 2)}</pre>} */}

        <NoteList notes={data?.notes ?? []} onDelete={onDelete} />
        {/* Компонент SearchBox */}
        {/* Пагінація */}
        {isModalOpen && <Modal onClose={() => setIsModalOpen(false)} />}
        <button onClick={() => setIsModalOpen(true)}>Create note +</button>
      </header>
    </div>
  );
}

export default App;

// Тому структура доступу така:
// - data — весь об'єкт відповіді;
// - data.notes — масив нотаток;
// - data.totalPages — загальна кількість сторінок.
