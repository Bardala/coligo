import {
  Announcement,
  Quiz,
  CreateAnnouncementDto,
  UpdateAnnouncementDto,
  CreateQuizDto,
  UpdateQuizDto,
  ApiResponse,
} from "../types";

const API_BASE_URL =
  process.env.REACT_APP_API_URL || "http://localhost:3001/api/v1";

class ApiService {
  private async request<T>(
    endpoint: string,
    options: RequestInit = {},
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        "Content-Type": "application/json",
      },
      ...options,
    };

    try {
      const res = await fetch(url, config);

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const data: ApiResponse<T> = await res.json();

      return data as T;
    } catch (error) {
      console.error("API request failed:", error);
      throw error;
    }
  }

  // Announcements API
  async getAnnouncements(): Promise<Announcement[]> {
    return this.request<Announcement[]>("/announcements");
  }

  async getAnnouncementById(id: string): Promise<Announcement> {
    return this.request<Announcement>(`/announcements/${id}`);
  }

  async createAnnouncement(data: CreateAnnouncementDto): Promise<Announcement> {
    return this.request<Announcement>("/announcements", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateAnnouncement(
    id: string,
    data: UpdateAnnouncementDto,
  ): Promise<Announcement> {
    return this.request<Announcement>(`/announcements/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteAnnouncement(id: string): Promise<void> {
    return this.request<void>(`/announcements/${id}`, {
      method: "DELETE",
    });
  }

  // Quizzes API
  async getQuizzes(): Promise<Quiz[]> {
    return this.request<Quiz[]>("/quizzes");
  }

  async getUpcomingQuizzes(): Promise<Quiz[]> {
    return this.request<Quiz[]>("/quizzes/upcoming");
  }

  async getQuizzesByCourse(course: string): Promise<Quiz[]> {
    return this.request<Quiz[]>(
      `/quizzes/course?course=${encodeURIComponent(course)}`,
    );
  }

  async getQuizById(id: string): Promise<Quiz> {
    return this.request<Quiz>(`/quizzes/${id}`);
  }

  async createQuiz(data: CreateQuizDto): Promise<Quiz> {
    return this.request<Quiz>("/quizzes", {
      method: "POST",
      body: JSON.stringify(data),
    });
  }

  async updateQuiz(id: string, data: UpdateQuizDto): Promise<Quiz> {
    return this.request<Quiz>(`/quizzes/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    });
  }

  async deleteQuiz(id: string): Promise<void> {
    return this.request<void>(`/quizzes/${id}`, {
      method: "DELETE",
    });
  }
}

export const apiService = new ApiService();
