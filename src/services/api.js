const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const API_KEY = import.meta.env.VITE_SUPABASE_API_KEY;

const headers = {
  "Content-Type": "application/json",
  apikey: API_KEY,
};


// CREATE USER (SIGNUP)

export async function createUser(user) {
  const response = await fetch(`${SUPABASE_URL}/rest/v1/users`, {
    method: "POST",
    headers: {
      ...headers,
      Prefer: "return=representation",
    },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create account");
  }

  const text = await response.text();
  return text ? JSON.parse(text) : {};
}


// LOGIN USER

export async function loginUser(email, password) {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/users?email=eq.${encodeURIComponent(
      email
    )}&select=*`,
    {
      method: "GET",
      headers,
    }
  );

  if (!response.ok) {
    throw new Error("Failed to login");
  }

  const users = await response.json();

  if (users.length === 0) {
    throw new Error("No account found with this email.");
  }

  const user = users[0];

  if (user.password !== password) {
    throw new Error("Incorrect password.");
  }

  return user;
}


// REGISTER FOR A COURSE

export async function registerCourse(registration) {
  const response = await fetch(
    `${SUPABASE_URL}/rest/v1/course_registrations`,
    {
      method: "POST",
      headers: {
        ...headers,
        Prefer: "return=representation",
      },
      body: JSON.stringify(registration),
    }
  );

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to register course");
  }

  const text = await response.text();
  return text ? JSON.parse(text) : {};
}