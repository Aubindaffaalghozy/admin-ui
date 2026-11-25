const city = "Ungaran";
const street = "Jl. Gurita";

export const getUsers = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const users = await response.json();
    return users.map((user) => ({
      name: user.name,
      email: user.email,
      city,
      street,
    }));
  } catch (error) {
    console.error("[Services] Gagal mengambil data:", error.message);
    throw error;
  }
};

export const getPosts = async () => {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    if (!response.ok) {
      throw new Error(`Permintaan gagal dengan status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("[Services] Gagal mengambil post:", error);
    throw error;
  }
};
