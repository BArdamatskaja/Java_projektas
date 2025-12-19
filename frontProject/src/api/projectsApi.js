import api from "./axiosClient";

export async function getAllProjects() {
  const response = await api.get("");
  return response.data;
}

export async function getProjectById(id) {
  const response = await api.get(`/${id}`);
  return response.data;
}

export async function createProject(project) {
  const response = await api.post("", project);
  return response.data;
}

export async function updateProject(id, project) {
  const response = await api.put(`/${id}`, project);
  return response.data;
}

export async function deleteProject(id) {
  const response = await api.delete(`/${id}`);
  return response.data;
}
