const BASE_URL = "http://127.0.0.1:8000/api";

// Helper to attach authorization header
function getHeaders(isMultipart = false) {
  const token = localStorage.getItem("token");
  const headers: Record<string, string> = {};
  if (!isMultipart) {
    headers["Content-Type"] = "application/json";
  }
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }
  return headers;
}

export const api = {
  // Authentication
  async register(username: string, email: string, password: string) {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ username, email, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Registration failed");
    }
    return res.json();
  },

  async login(email: string, password: string) {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Login failed");
    }
    return res.json();
  },

  async googleLogin(credential: string) {
    const res = await fetch(`${BASE_URL}/auth/google`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ credential }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Google login failed");
    }
    return res.json();
  },

  // Resume Analyzer
  async uploadResume(file: File) {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch(`${BASE_URL}/resume/upload`, {
      method: "POST",
      headers: getHeaders(true),
      body: formData,
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to upload resume");
    }
    return res.json();
  },

  async getResumeProfile() {
    const res = await fetch(`${BASE_URL}/resume/profile`, {
      method: "GET",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to fetch candidate profile");
    }
    return res.json();
  },

  // Mock Interview
  async startInterview(jobRole: string, difficulty: string, mode: string) {
    const res = await fetch(`${BASE_URL}/interview/start`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ job_role: jobRole, difficulty, mode }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to start interview session");
    }
    return res.json();
  },

  async submitAnswer(questionId: number, answerText: string, durationSeconds = 0) {
    const res = await fetch(`${BASE_URL}/interview/submit-answer`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify({ question_id: questionId, answer_text: answerText, duration_seconds: durationSeconds }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to submit answer");
    }
    return res.json();
  },

  async skipQuestion(sessionId: number, questionId: number) {
    const res = await fetch(`${BASE_URL}/interview/session/${sessionId}/skip?question_id=${questionId}`, {
      method: "POST",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to skip question");
    }
    return res.json();
  },

  async endInterview(sessionId: number) {
    const res = await fetch(`${BASE_URL}/interview/session/${sessionId}/end`, {
      method: "POST",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to end interview");
    }
    return res.json();
  },

  // Performance Reports and History
  async getSessionReport(sessionId: number) {
    const res = await fetch(`${BASE_URL}/report/session/${sessionId}`, {
      method: "GET",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to fetch report");
    }
    return res.json();
  },

  async getInterviewHistory() {
    const res = await fetch(`${BASE_URL}/report/history`, {
      method: "GET",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to fetch history");
    }
    return res.json();
  },

  async getDashboardSummary() {
    const res = await fetch(`${BASE_URL}/report/dashboard`, {
      method: "GET",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to fetch dashboard metrics");
    }
    return res.json();
  },

  // Admin stats
  async getAdminStats() {
    const res = await fetch(`${BASE_URL}/admin/stats`, {
      method: "GET",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to fetch admin stats");
    }
    return res.json();
  },

  async getAdminUsers() {
    const res = await fetch(`${BASE_URL}/admin/users`, {
      method: "GET",
      headers: getHeaders(),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to fetch admin users");
    }
    return res.json();
  },

  async addKnowledgeBaseQuestion(data: {
    question_text: string;
    category: string;
    skill: string;
    difficulty: string;
    expected_answers?: string;
  }) {
    const res = await fetch(`${BASE_URL}/admin/knowledge-base`, {
      method: "POST",
      headers: getHeaders(),
      body: JSON.stringify(data),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || "Failed to add question to Knowledge Base");
    }
    return res.json();
  }
};
