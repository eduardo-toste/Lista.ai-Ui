import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { listsApi } from "@/services/api/lists";
import type {
  ApiId,
  CreateItemInput,
  CreateListRequest,
  CreateParticipantInput,
  CreateSmartListRequest,
  ShoppingList,
  UpdateItemRequest,
  UpdateParticipantRequest,
} from "@/types/list";

const listKeys = {
  all: ["lists"] as const,
  detail: (id: ApiId | string) => ["lists", id] as const,
};

export function useLists() {
  return useQuery({
    queryKey: listKeys.all,
    queryFn: listsApi.getLists,
  });
}

export function useListDetail(listId: string) {
  return useQuery({
    queryKey: listKeys.detail(listId),
    queryFn: () => listsApi.getListById(listId),
    enabled: Boolean(listId),
  });
}

function useInvalidateLists() {
  const queryClient = useQueryClient();

  return (listId?: ApiId | string) =>
    Promise.all([
      queryClient.invalidateQueries({ queryKey: listKeys.all }),
      listId
        ? queryClient.invalidateQueries({ queryKey: listKeys.detail(listId) })
        : Promise.resolve(),
    ]);
}

export function useCreateListMutation() {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (payload: CreateListRequest) => listsApi.createList(payload),
    onSuccess: async (data) => {
      await invalidate(data.id);
    },
  });
}

export function useCreateSmartListMutation() {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (payload: CreateSmartListRequest) =>
      listsApi.createSmartList(payload),
    onSuccess: async (data) => {
      await invalidate(data.id);
    },
  });
}

export function useUpdateListMutation(listId: ApiId | string) {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (name: string) => listsApi.updateList(listId, { name }),
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}

export function useDeleteListMutation() {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (listId: ApiId | string) => listsApi.deleteList(listId),
    onSuccess: async () => {
      await invalidate();
    },
  });
}

export function useShareListMutation(listId: ApiId | string) {
  return useMutation({
    mutationFn: () => listsApi.shareList(listId),
  });
}

export function useAddItemMutation(listId: ApiId | string) {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (payload: CreateItemInput) => listsApi.addItem(listId, payload),
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}

export function useUpdateItemMutation(listId: ApiId | string, itemId: ApiId | string) {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (payload: UpdateItemRequest) =>
      listsApi.updateItem(listId, itemId, payload),
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}

export function useTogglePurchaseMutation(
  listId: ApiId | string,
  itemId: ApiId | string,
) {
  const invalidate = useInvalidateLists();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (purchased: boolean) =>
      listsApi.purchaseItem(listId, itemId, { purchased }),
    onMutate: async (purchased) => {
      await queryClient.cancelQueries({ queryKey: listKeys.detail(listId) });

      const previousList = queryClient.getQueryData<ShoppingList>(
        listKeys.detail(listId),
      );

      queryClient.setQueryData<ShoppingList>(listKeys.detail(listId), (current) => {
        if (!current) return current;

        return {
          ...current,
          items: current.items.map((item) =>
            item.id === itemId ? { ...item, purchased } : item,
          ),
        };
      });

      return { previousList };
    },
    onError: (_error, _purchased, context) => {
      if (context?.previousList) {
        queryClient.setQueryData(listKeys.detail(listId), context.previousList);
      }
    },
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}

export function useDeleteItemMutation(listId: ApiId | string, itemId: ApiId | string) {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: () => listsApi.deleteItem(listId, itemId),
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}

export function useAddParticipantMutation(listId: ApiId | string) {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (payload: CreateParticipantInput) =>
      listsApi.addParticipant(listId, payload),
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}

export function useUpdateParticipantMutation(
  listId: ApiId | string,
  participantId: ApiId | string,
) {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: (payload: UpdateParticipantRequest) =>
      listsApi.updateParticipant(listId, participantId, payload),
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}

export function useDeleteParticipantMutation(
  listId: ApiId | string,
  participantId: ApiId | string,
) {
  const invalidate = useInvalidateLists();

  return useMutation({
    mutationFn: () => listsApi.deleteParticipant(listId, participantId),
    onSuccess: async () => {
      await invalidate(listId);
    },
  });
}
