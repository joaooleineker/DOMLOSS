import api from './api';

// Tipos
interface Post {
  id?: number;
  title: string;
  content: string;
}

interface Comment {
  id?: number;
  postId: number;
  text: string;
}

// Serviços para Posts
export const postService = {
  // Buscar todos os posts
  getAll: async () => {
    const response = await api.get<Post[]>('/posts');
    return response.data;
  },

  // Buscar um post específico
  getById: async (id: number) => {
    const response = await api.get<Post>(`/posts/${id}`);
    return response.data;
  },

  // Criar um novo post
  create: async (post: Omit<Post, 'id'>) => {
    const response = await api.post<Post>('/posts', post);
    return response.data;
  },

  // Atualizar um post
  update: async (id: number, post: Partial<Post>) => {
    const response = await api.put<Post>(`/posts/${id}`, post);
    return response.data;
  },

  // Deletar um post
  delete: async (id: number) => {
    await api.delete(`/posts/${id}`);
  },

  // Buscar posts com comentários
  getWithComments: async () => {
    const response = await api.get<Post[]>('/posts?_embed=comments');
    return response.data;
  }
};

// Serviços para Comentários
export const commentService = {
  // Buscar todos os comentários de um post
  getByPostId: async (postId: number) => {
    const response = await api.get<Comment[]>(`/posts/${postId}/comments`);
    return response.data;
  },

  // Criar um novo comentário
  create: async (comment: Omit<Comment, 'id'>) => {
    const response = await api.post<Comment>('/comments', comment);
    return response.data;
  },

  // Deletar um comentário
  delete: async (id: number) => {
    await api.delete(`/comments/${id}`);
  }
};