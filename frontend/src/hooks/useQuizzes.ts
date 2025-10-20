import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiService } from "../services";
import { CreateQuizDto, UpdateQuizDto } from "../types";

export const useQuizzes = () => {
  return useQuery({
    queryKey: ["quizzes"],
    queryFn: () => apiService.getQuizzes(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useUpcomingQuizzes = () => {
  return useQuery({
    queryKey: ["quizzes", "upcoming"],
    queryFn: () => apiService.getUpcomingQuizzes(),
    staleTime: 2 * 60 * 1000, // 2 minutes for more frequent updates
  });
};

export const useQuizzesByCourse = (course: string) => {
  return useQuery({
    queryKey: ["quizzes", "course", course],
    queryFn: () => apiService.getQuizzesByCourse(course),
    enabled: !!course,
  });
};

export const useQuiz = (id: string) => {
  return useQuery({
    queryKey: ["quizzes", id],
    queryFn: () => apiService.getQuizById(id),
    enabled: !!id,
  });
};

export const useCreateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateQuizDto) => apiService.createQuiz(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
    },
  });
};

export const useUpdateQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateQuizDto }) =>
      apiService.updateQuiz(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
      queryClient.invalidateQueries({ queryKey: ["quizzes", variables.id] });
    },
  });
};

export const useDeleteQuiz = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiService.deleteQuiz(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["quizzes"] });
    },
  });
};
