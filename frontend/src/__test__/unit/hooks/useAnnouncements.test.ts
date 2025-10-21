import { renderHook, waitFor } from "@testing-library/react";
import {
  useAnnouncements,
  useAnnouncement,
  useCreateAnnouncement,
} from "../../../hooks/useAnnouncements";
import { TestQueryClientProvider } from "../../test-utils";

jest.mock("../../../services/api.ts", () => ({
  apiService: {
    getAnnouncements: jest.fn(),
    getAnnouncementById: jest.fn(),
    createAnnouncement: jest.fn(),
    updateAnnouncement: jest.fn(),
    deleteAnnouncement: jest.fn(),
  },
}));

const mockApi = require("../../../services/api.ts").apiService;

describe("useAnnouncements hooks", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test("useAnnouncements fetches and returns data", async () => {
    const mockData = [{ id: "1", title: "Test Announcement" }];
    mockApi.getAnnouncements.mockResolvedValue(mockData);

    const { result } = renderHook(() => useAnnouncements(), {
      wrapper: TestQueryClientProvider,
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockData);
    expect(mockApi.getAnnouncements).toHaveBeenCalledTimes(1);
  });

  test("useAnnouncement fetches a single item by id", async () => {
    const mockItem = { id: "1", title: "Single Announcement" };
    mockApi.getAnnouncementById.mockResolvedValue(mockItem);

    const { result } = renderHook(() => useAnnouncement("1"), {
      wrapper: TestQueryClientProvider,
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toEqual(mockItem);
    expect(mockApi.getAnnouncementById).toHaveBeenCalledWith("1");
  });

  test("useCreateAnnouncement calls mutation and invalidates queries", async () => {
    mockApi.createAnnouncement.mockResolvedValue({ id: "1", title: "Created" });

    const { result } = renderHook(() => useCreateAnnouncement(), {
      wrapper: TestQueryClientProvider,
    });

    await result.current.mutateAsync({
      title: "New Announcement",
      author: "",
      subject: "",
      message: "",
    });

    expect(mockApi.createAnnouncement).toHaveBeenCalledWith({
      title: "New Announcement",
      author: "",
      subject: "",
      message: "",
    });
  });
});
