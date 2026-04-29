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
  detail: (id: ApiId | string) => ["lists", String(id)] as const,
};

function mergeListIntoCollection(
  current: ShoppingList[] | undefined,
  incoming: ShoppingList,
) {
  if (!current) {
    return [incoming];
  }

  const normalizedIncomingId = String(incoming.id);
  const existingIndexNormalized = current.findIndex(
    (list) => String(list.id) === normalizedIncomingId,
  );

  if (existingIndexNormalized === -1) {
    return [incoming, ...current];
  }

  const next = [...current];
  next[existingIndexNormalized] = incoming;
  return next;
}

function removeListFromCollection(
  current: ShoppingList[] | undefined,
  listId: ApiId | string,
) {
  if (!current) {
    return current;
  }

  const normalizedListId = String(listId);
  return current.filter((list) => String(list.id) !== normalizedListId);
}

function useListCacheSync() {
  const queryClient = useQueryClient();

  return {
    upsertList(list: ShoppingList) {
      queryClient.setQueryData<ShoppingList[]>(listKeys.all, (current) =>
        mergeListIntoCollection(current, list),
      );
      queryClient.setQueryData(listKeys.detail(list.id), list);
    },
    removeList(listId: ApiId | string) {
      queryClient.setQueryData<ShoppingList[]>(listKeys.all, (current) =>
        removeListFromCollection(current, listId),
      );
      queryClient.removeQueries({ queryKey: listKeys.detail(listId) });
    },
  };
}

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
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: (payload: CreateListRequest) => listsApi.createList(payload),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(data.id);
    },
  });
}

export function useCreateSmartListMutation() {
  const invalidate = useInvalidateLists();
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: (payload: CreateSmartListRequest) =>
      listsApi.createSmartList(payload),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(data.id);
    },
  });
}

export function useUpdateListMutation(listId: ApiId | string) {
  const invalidate = useInvalidateLists();
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: (name: string) => listsApi.updateList(listId, { name }),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(listId);
    },
  });
}

export function useDeleteListMutation() {
  const invalidate = useInvalidateLists();
  const queryClient = useQueryClient();
  const { removeList } = useListCacheSync();

  return useMutation({
    mutationFn: (listId: ApiId | string) => listsApi.deleteList(listId),
    onMutate: async (listId) => {
      await queryClient.cancelQueries({ queryKey: listKeys.all });
      await queryClient.cancelQueries({ queryKey: listKeys.detail(listId) });

      const previousLists = queryClient.getQueryData<ShoppingList[]>(listKeys.all);
      const previousListDetail = queryClient.getQueryData<ShoppingList>(
        listKeys.detail(listId),
      );

      queryClient.setQueryData<ShoppingList[]>(listKeys.all, (current) =>
        removeListFromCollection(current, listId),
      );
      queryClient.setQueryData(listKeys.detail(listId), undefined);

      return { previousLists, previousListDetail, listId };
    },
    onError: (_error, listId, context) => {
      if (context?.previousLists) {
        queryClient.setQueryData(listKeys.all, context.previousLists);
      }

      if (context?.previousListDetail) {
        queryClient.setQueryData(
          listKeys.detail(listId),
          context.previousListDetail,
        );
      }
    },
    onSuccess: (_data, listId) => {
      removeList(listId);
      queryClient.setQueryData(listKeys.detail(listId), undefined);
    },
    onSettled: (_data, _error, listId) => {
      void invalidate();
      if (listId) {
        void queryClient.invalidateQueries({ queryKey: listKeys.detail(listId) });
      }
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
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: (payload: CreateItemInput) => listsApi.addItem(listId, payload),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(listId);
    },
  });
}

export function useUpdateItemMutation(listId: ApiId | string, itemId: ApiId | string) {
  const invalidate = useInvalidateLists();
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: (payload: UpdateItemRequest) =>
      listsApi.updateItem(listId, itemId, payload),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(listId);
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
    onSuccess: () => {
      void invalidate(listId);
    },
  });
}

export function useDeleteItemMutation(listId: ApiId | string, itemId: ApiId | string) {
  const invalidate = useInvalidateLists();
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: () => listsApi.deleteItem(listId, itemId),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(listId);
    },
  });
}

export function useAddParticipantMutation(listId: ApiId | string) {
  const invalidate = useInvalidateLists();
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: (payload: CreateParticipantInput) =>
      listsApi.addParticipant(listId, payload),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(listId);
    },
  });
}

export function useUpdateParticipantMutation(
  listId: ApiId | string,
  participantId: ApiId | string,
) {
  const invalidate = useInvalidateLists();
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: (payload: UpdateParticipantRequest) =>
      listsApi.updateParticipant(listId, participantId, payload),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(listId);
    },
  });
}

export function useDeleteParticipantMutation(
  listId: ApiId | string,
  participantId: ApiId | string,
) {
  const invalidate = useInvalidateLists();
  const { upsertList } = useListCacheSync();

  return useMutation({
    mutationFn: () => listsApi.deleteParticipant(listId, participantId),
    onSuccess: (data) => {
      upsertList(data);
      void invalidate(listId);
    },
  });
}
