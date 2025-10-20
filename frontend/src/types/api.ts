export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface ApiError {
  success: false;
  message: string;
  error?: string;
}

// Backend API types based on NestJS controllers
export interface Announcement {
  id: string;
  title: string;
  author: string;
  subject: string;
  message: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Quiz {
  id: string;
  title: string;
  course: string;
  topic: string;
  dueTo: string;
  type: "quiz" | "assignment";
  isActive: boolean;
  maxPoints: number;
  duration: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateAnnouncementDto {
  title: string;
  author: string;
  subject: string;
  message: string;
  isActive?: boolean;
}

export interface UpdateAnnouncementDto extends Partial<CreateAnnouncementDto> {}

export interface CreateQuizDto {
  title: string;
  course: string;
  topic: string;
  dueTo: string;
  type?: "quiz" | "assignment";
  maxPoints?: number;
  duration?: number;
}

export interface UpdateQuizDto extends Partial<CreateQuizDto> {}
