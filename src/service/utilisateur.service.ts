// src/services/utilisateur.service.ts

const API_URL = "http://localhost:3000/utilisateur";

export interface Utilisateur {
  id?: number;
  email: string;
  password?: string;
  image?: string;
  [key: string]: any;
}

export class UtilisateurService {

  // REGISTER
  static async register(data: Utilisateur) {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    return response.json();
  }

  // LOGIN
  static async login(email: string, password: string) {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    });

    return response.json();
  }

  // GET ALL
  static async findAll() {
    const response = await fetch(`${API_URL}`);
    return response.json();
  }

  // GET ONE
  static async findOne(id: number) {
    const response = await fetch(`${API_URL}/${id}`);
    return response.json();
  }

  // UPDATE (AVEC IMAGE)
  static async update(id: number, data: any, image?: File) {
    const formData = new FormData();

    // Ajouter les champs texte
    Object.keys(data).forEach((key) => {
      formData.append(key, data[key]);
    });

    // Ajouter l’image
    if (image) {
      formData.append("image", image);
    }

    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      body: formData, // ⚠️ pas de Content-Type ici !
    });

    return response.json();
  }

  // DELETE
  static async remove(id: number) {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });

    return response.json();
  }
}