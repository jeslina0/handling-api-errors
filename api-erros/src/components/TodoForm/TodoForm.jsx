import { useForm } from "react-hook-form";

export function TodoForm({ onCreate }) {
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = (data) => {
    if (!data.name?.trim()) return;
    onCreate({ name: data.name });
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input
        {...register("name")}
        placeholder="Enter new to-do"
      />
      <button type="submit">Add</button>
    </form>
  );
}
