const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Request failed with status ${response.status}`);
  }
  return data;
}

export async function fetchHealth() {
  return request("/api/health");
}

export async function fetchProjects() {
  const data = await request("/api/projects");
  return data.projects || [];
}

export async function createProject(project) {
  const data = await request("/api/projects", {
    method: "POST",
    body: JSON.stringify(project),
  });
  return data.project;
}

export async function deleteProject(id) {
  return request(`/api/projects/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}

export async function submitContactMessage(payload) {
  return request("/api/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function fetchContactMessages() {
  const data = await request("/api/contact");
  return data.messages || [];
}

export async function toggleMessageRead(id, read) {
  const data = await request(`/api/contact/${encodeURIComponent(id)}/read`, {
    method: "PATCH",
    body: JSON.stringify({ read }),
  });
  return data.message;
}

export async function deleteContactMessage(id) {
  return request(`/api/contact/${encodeURIComponent(id)}`, {
    method: "DELETE",
  });
}
