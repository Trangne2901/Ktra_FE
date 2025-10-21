const API_URL = "http://localhost:3000/tuors";

export async function getTuors() {
  const res = await fetch(API_URL);
  return await res.json();
}

export async function getTuorById(id) {
  const res = await fetch(`${API_URL}/${id}`);
  return await res.json();
}

export async function createTuor(tuor) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tuor),
  });
  return await res.json();
}

export async function updateTuor(id, tuor) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(tuor),
  });
  return await res.json();
}

export async function deleteTuor(id) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
  return await res.json();
}
