import useSWR from "swr";
import { apiFetcher } from "@/lib/fetcher";
import type { ServerResponse } from "@/types/user";

export default function useUserList(searchTerm?: string) {
  const url = searchTerm ? `/?term=${encodeURIComponent(searchTerm)}` : '/';
  const { data, error, isLoading } = useSWR<ServerResponse>(url, apiFetcher);

  return {
    data: data?.data,
    isLoading,
    isError: error,
  };
}
