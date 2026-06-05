import axios from "axios";

export interface CreateUser {
  username: string;
  name: string;
  email: string;
  password: string;
}

export interface User {
  id: number;
  username: string;
  name: string;
  email: string;
  password: string;
  createdAt: string;
  updatedAt: string;
}

const apiClient = axios.create({
  baseURL: "http://localhost:3000",
  headers: {
    "Content-Type": "application/json",
  },
});

export const fetchUsers = async (): Promise<User[]> => {
  const { data } = await apiClient.get("/users");
  return data;
};

export const postUser = async (user: CreateUser): Promise<User> => {
  const { data } = await apiClient.post("/users", user);
  return data;
};

export const updateUser = async (
  id: number,
  user: Partial<CreateUser>
): Promise<User> => {
  const { data } = await apiClient.put(`/users/${id}`, user);
  return data;
};

export const deleteUser = async (id: number): Promise<void> => {
  await apiClient.delete(`/users/${id}`);
};
