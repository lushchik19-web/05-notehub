import { useDebouncedCallback } from "use-debounce";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import { fetchNotes, deleteNote, createNote } from "../../services/noteService";

import { NoteList } from "../NoteList/NoteList";
import { Modal } from "../Modal/Modal";
import { SearchBox } from "../SearchBox/SearchBox";
import { Pagination } from "../Pagination/Pagination";

import type { NoteFormValues } from "../NoteForm/NoteForm";

import css from "./App.module.css";

function App() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const debouncedSearch = useDebouncedCallback((value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  }, 1500);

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

  const createMutation = useMutation({
    mutationFn: createNote,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
      setIsModalOpen(false);
    },
  });

  const onDelete = (id: string) => {
    deleteMutation.mutate(id);
  };

  const onCreate = (values: NoteFormValues) => {
    createMutation.mutate(values);
  };

  return (
    <div className={css.app}>
      <header className={css.toolbar}>
        <SearchBox onSearch={debouncedSearch} />

        {data && data.totalPages > 1 && (
          <Pagination
            totalPages={data?.totalPages ?? 0}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        )}

        <button onClick={() => setIsModalOpen(true)} className={css.button}>
          Create note +
        </button>
      </header>

      <main>
        {isLoading && <p>Loading...</p>}
        {isError && <p>Error: {error?.message}</p>}
        <NoteList notes={data?.notes ?? []} onDelete={onDelete} />
      </main>

      {isModalOpen && (
        <Modal onClose={() => setIsModalOpen(false)} onSubmit={onCreate} />
      )}
    </div>
  );
}

export default App;

// Тому структура доступу така:
// - data — весь об'єкт відповіді;
// - data.notes — масив нотаток;
// - data.totalPages — загальна кількість сторінок.
