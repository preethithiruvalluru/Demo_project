const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

class APIClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      "Content-Type": "application/json",
      ...options.headers,
    };

    // Add auth token if available
    const token = localStorage.getItem("access_token");
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      });

      if (!response.ok) {
        // Handle 401 Unauthorized
        if (response.status === 401) {
          localStorage.removeItem("access_token");
          window.location.href = "/auth";
        }
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.detail || errorData.message || `API Error: ${response.statusText}`;
        throw new Error(errorMessage);
      }

      return await response.json();
    } catch (error) {
      console.error("API Request Error:", error);
      throw error;
    }
  }

  // Auth endpoints
  login(email, password) {
    const formData = new FormData();
    formData.append("username", email);
    formData.append("password", password);
    return fetch(`${this.baseURL}/auth/login`, {
      method: "POST",
      body: formData,
    }).then((res) => res.json());
  }

  register(userData) {
    return this.request("/auth/register", {
      method: "POST",
      body: JSON.stringify(userData),
    });
  }

  // Student endpoints
  getStudentDashboard() {
    return this.request("/student/dashboard");
  }

  getStudentAnalytics(studentId) {
    return this.request(`/student/${studentId}/analytics`);
  }

  // Instructor endpoints
  getInstructorDashboard() {
    return this.request("/instructor/dashboard");
  }

  getStudents(instructorId) {
    return this.request(`/instructor/${instructorId}/students`);
  }

  // ML endpoints
  getDriftAnalysis(params) {
    const queryString = new URLSearchParams(params).toString();
    return this.request(`/ml/drift?${queryString}`);
  }

  // Health check
  healthCheck() {
    return this.request("/health");
  }
}

export default new APIClient(API_BASE_URL);
