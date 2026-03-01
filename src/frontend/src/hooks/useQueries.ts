import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useRecordPageVisit() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async () => {
      if (!actor) return;
      await actor.recordPageVisit();
    },
  });
}

export function useGetPageVisitCount() {
  const { actor, isFetching } = useActor();
  return useQuery<bigint>({
    queryKey: ["pageVisitCount"],
    queryFn: async () => {
      if (!actor) return BigInt(0);
      return actor.getPageVisitCount();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetCompanyInfo() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["companyInfo"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCompanyInfo();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContactForm() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async ({
      name,
      email,
      company,
      message,
    }: {
      name: string;
      email: string;
      company: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.submitContactForm(name, email, company, message);
    },
  });
}

export function useGetAllContactSubmissions() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["contactSubmissions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactSubmissions("QFSPassword123!");
    },
    enabled: !!actor && !isFetching,
  });
}

export function useUpdateCompanyInfo() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      address,
      phone,
      email,
    }: {
      address: string;
      phone: string;
      email: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      await actor.updateCompanyInfo("QFSPassword123!", address, phone, email);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["companyInfo"] });
    },
  });
}
