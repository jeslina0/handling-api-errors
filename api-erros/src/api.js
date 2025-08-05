import axios from "axios";

const http = axios.create({
  baseURL: "http://localhost:5177",
});

export const api = {
  todos: {
    getAll: () => http.get("/todos").then((res) => res.data),
    create: (todo) => http.post("/todos", todo),
    delete: (id) => http.delete(`/todos/${id}`),
    update: (id, todo) => http.put(`/todos/${id}`, todo), // optional
  },
};
