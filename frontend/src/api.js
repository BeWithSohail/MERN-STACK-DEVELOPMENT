const API_URL = "http://localhost:5000/api/users";

// READ
export const getUsers = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

// CREATE
export const addUser = async (user) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return res.json();
};

// UPDATE
export const updateUser = async (id, user) => {
  await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
};

// DELETE
export const deleteUser = async (id) => {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE"
  });
};
