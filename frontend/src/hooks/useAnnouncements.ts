import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiService } from "../services";
import { CreateAnnouncementDto, UpdateAnnouncementDto } from "../types";

export const useAnnouncements = () => {
  return useQuery({
    queryKey: ["announcements"],
    queryFn: () => apiService.getAnnouncements(),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useAnnouncement = (id: string) => {
  return useQuery({
    queryKey: ["announcements", id],
    queryFn: () => apiService.getAnnouncementById(id),
    enabled: !!id,
  });
};

export const useCreateAnnouncement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateAnnouncementDto) =>
      apiService.createAnnouncement(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["announcements"] });
    },
  });
};

export const useUpdateAnnouncement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateAnnouncementDto }) =>
      apiService.updateAnnouncement(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["announcements"] });
      queryClient.invalidateQueries({
        queryKey: ["announcements", variables.id],
      });
    },
  });
};

export const useDeleteAnnouncement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => apiService.deleteAnnouncement(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["announcements"] });
    },
  });
};
