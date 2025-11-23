import { create } from 'zustand';
import { queryClient } from '@/lib/queryClient';

// Types
export interface Product {
  id: string;
  name: string;
  category: string;
  description?: string;
  price: string;
  stock: number;
  imageUrl?: string;
  features?: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  message?: string;
  imageUrl?: string;
  email?: string;
  displayOrder?: number;
}

export interface ContentItem {
  id: string;
  key: string;
  title: string;
  content: string;
  imageUrl?: string;
}

export interface Setting {
  id: string;
  key: string;
  value: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  phone?: string;
  message: string;
  createdAt: string;
}

interface ContentStore {
  // Data
  products: Product[];
  teamMembers: TeamMember[];
  content: ContentItem[];
  settings: Setting[];
  contactSubmissions: ContactSubmission[];

  // Loading states
  isLoading: boolean;
  error: string | null;

  // Actions
  fetchProducts: () => Promise<void>;
  fetchTeamMembers: () => Promise<void>;
  fetchContent: () => Promise<void>;
  fetchSettings: () => Promise<void>;
  fetchContactSubmissions: () => Promise<void>;
  fetchAll: () => Promise<void>;

  // Product mutations
  addProduct: (product: Omit<Product, 'id'>) => Promise<Product>;
  updateProduct: (id: string, product: Partial<Product>) => Promise<Product>;
  deleteProduct: (id: string) => Promise<void>;

  // Team mutations
  addTeamMember: (member: Omit<TeamMember, 'id'>) => Promise<TeamMember>;
  updateTeamMember: (id: string, member: Partial<TeamMember>) => Promise<TeamMember>;
  deleteTeamMember: (id: string) => Promise<void>;

  // Content mutations
  addContent: (content: Omit<ContentItem, 'id'>) => Promise<ContentItem>;
  updateContent: (id: string, content: Partial<ContentItem>) => Promise<ContentItem>;
  deleteContent: (id: string) => Promise<void>;

  // Settings mutations
  updateSetting: (id: string, value: string) => Promise<Setting>;
  addSetting: (key: string, value: string) => Promise<Setting>;

  // Utils
  resetError: () => void;
}

export const useContentStore = create<ContentStore>((set, get) => ({
  products: [],
  teamMembers: [],
  content: [],
  settings: [],
  contactSubmissions: [],
  isLoading: false,
  error: null,

  // Fetch functions
  fetchProducts: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/products');
      if (!response.ok) throw new Error('Failed to fetch products');
      const products = await response.json();
      set({ products, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  fetchTeamMembers: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/team');
      if (!response.ok) throw new Error('Failed to fetch team members');
      const teamMembers = await response.json();
      set({ teamMembers, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  fetchContent: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/content');
      if (!response.ok) throw new Error('Failed to fetch content');
      const content = await response.json();
      set({ content, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  fetchSettings: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/settings');
      if (!response.ok) throw new Error('Failed to fetch settings');
      const settings = await response.json();
      set({ settings, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  fetchContactSubmissions: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch('/api/contact');
      if (!response.ok) throw new Error('Failed to fetch contact submissions');
      const contactSubmissions = await response.json();
      set({ contactSubmissions, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  fetchAll: async () => {
    const { fetchProducts, fetchTeamMembers, fetchContent, fetchSettings } = get();
    await Promise.all([
      fetchProducts(),
      fetchTeamMembers(),
      fetchContent(),
      fetchSettings(),
    ]);
  },

  // Product mutations
  addProduct: async (product) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      if (!response.ok) throw new Error('Failed to add product');
      const newProduct = await response.json();
      set((state) => ({ products: [...state.products, newProduct] }));
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      return newProduct;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  updateProduct: async (id, product) => {
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(product),
      });
      if (!response.ok) throw new Error('Failed to update product');
      const updated = await response.json();
      set((state) => ({
        products: state.products.map((p) => (p.id === id ? updated : p)),
      }));
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
      return updated;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  deleteProduct: async (id) => {
    try {
      const response = await fetch(`/api/products/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete product');
      set((state) => ({ products: state.products.filter((p) => p.id !== id) }));
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  // Team mutations
  addTeamMember: async (member) => {
    try {
      const response = await fetch('/api/team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(member),
      });
      if (!response.ok) throw new Error('Failed to add team member');
      const newMember = await response.json();
      set((state) => ({ teamMembers: [...state.teamMembers, newMember] }));
      queryClient.invalidateQueries({ queryKey: ['/api/team'] });
      return newMember;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  updateTeamMember: async (id, member) => {
    try {
      const response = await fetch(`/api/team/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(member),
      });
      if (!response.ok) throw new Error('Failed to update team member');
      const updated = await response.json();
      set((state) => ({
        teamMembers: state.teamMembers.map((m) => (m.id === id ? updated : m)),
      }));
      queryClient.invalidateQueries({ queryKey: ['/api/team'] });
      return updated;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  deleteTeamMember: async (id) => {
    try {
      const response = await fetch(`/api/team/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete team member');
      set((state) => ({ teamMembers: state.teamMembers.filter((m) => m.id !== id) }));
      queryClient.invalidateQueries({ queryKey: ['/api/team'] });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  // Content mutations
  addContent: async (content) => {
    try {
      const response = await fetch('/api/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      if (!response.ok) throw new Error('Failed to add content');
      const newContent = await response.json();
      set((state) => ({ content: [...state.content, newContent] }));
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
      return newContent;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  updateContent: async (id, content) => {
    try {
      const response = await fetch(`/api/content/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(content),
      });
      if (!response.ok) throw new Error('Failed to update content');
      const updated = await response.json();
      set((state) => ({
        content: state.content.map((c) => (c.id === id ? updated : c)),
      }));
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
      return updated;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  deleteContent: async (id) => {
    try {
      const response = await fetch(`/api/content/${id}`, { method: 'DELETE' });
      if (!response.ok) throw new Error('Failed to delete content');
      set((state) => ({ content: state.content.filter((c) => c.id !== id) }));
      queryClient.invalidateQueries({ queryKey: ['/api/content'] });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  // Settings mutations
  updateSetting: async (id, value) => {
    try {
      const response = await fetch(`/api/settings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value }),
      });
      if (!response.ok) throw new Error('Failed to update setting');
      const updated = await response.json();
      set((state) => ({
        settings: state.settings.map((s) => (s.id === id ? updated : s)),
      }));
      queryClient.invalidateQueries({ queryKey: ['/api/settings'] });
      return updated;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  addSetting: async (key, value) => {
    try {
      const response = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ key, value }),
      });
      if (!response.ok) throw new Error('Failed to add setting');
      const newSetting = await response.json();
      set((state) => ({ settings: [...state.settings, newSetting] }));
      queryClient.invalidateQueries({ queryKey: ['/api/settings'] });
      return newSetting;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  resetError: () => set({ error: null }),
}));
