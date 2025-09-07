// API Client Utilities for MediAid
import API_CONFIG from '@/config/api';

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: {
    id: string;
    email: string;
    role: string;
  };
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
  phone?: string;
}

export interface SymptomTriageRequest {
  symptoms: string[];
  age?: number;
  gender?: string;
  medicalHistory?: string[];
}

export interface SymptomTriageResponse {
  success: boolean;
  analysis: {
    severity: string;
    urgentCare: boolean;
    categories: string[];
    confidence: number;
    recommendations: string[];
    symptoms: Array<{
      symptom: string;
      matched: boolean;
    }>;
  };
  timestamp: string;
}

class ApiClient {
  private async fetchWithConfig(url: string, options: RequestInit = {}): Promise<Response> {
    const token = localStorage.getItem('token');
    
    const config: RequestInit = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      return response;
    } catch (error) {
      throw new Error(`Network error: ${error instanceof Error ? error.message : 'Unknown error'}`);
    }
  }

  // Authentication APIs
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    const response = await this.fetchWithConfig(`${API_CONFIG.AUTH_SERVICE}/api/auth/login`, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });

    if (!response.ok) {
      throw new Error(`Login failed: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Store token if login successful
    if (data.success && data.token) {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return data;
  }

  async register(userData: RegisterRequest): Promise<ApiResponse> {
    const response = await this.fetchWithConfig(`${API_CONFIG.AUTH_SERVICE}/api/auth/register`, {
      method: 'POST',
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      throw new Error(`Registration failed: ${response.statusText}`);
    }

    return await response.json();
  }

  async logout(): Promise<void> {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  // AI Service APIs
  async analyzeSymptoms(request: SymptomTriageRequest): Promise<SymptomTriageResponse> {
    const response = await this.fetchWithConfig(`${API_CONFIG.AI_SERVICE}/api/ai/triage`, {
      method: 'POST',
      body: JSON.stringify(request),
    });

    if (!response.ok) {
      throw new Error(`Symptom analysis failed: ${response.statusText}`);
    }

    return await response.json();
  }

  async analyzeDescription(description: string): Promise<ApiResponse> {
    const response = await this.fetchWithConfig(`${API_CONFIG.AI_SERVICE}/api/ai/analyze-symptoms`, {
      method: 'POST',
      body: JSON.stringify({ description }),
    });

    if (!response.ok) {
      throw new Error(`Description analysis failed: ${response.statusText}`);
    }

    return await response.json();
  }

  // Utility methods
  getCurrentUser(): any {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }
}

export const apiClient = new ApiClient();
export default apiClient;
