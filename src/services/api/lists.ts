import { apiClient } from "@/services/api/client";
import type {
  ApiId,
  CreateItemInput,
  CreateListRequest,
  CreateParticipantInput,
  CreateSmartListRequest,
  PaginatedResponse,
  PurchaseItemRequest,
  ShoppingList,
  UpdateItemRequest,
  UpdateListRequest,
  UpdateParticipantRequest,
} from "@/types/list";

export const listsApi = {
  getLists: async () => {
    const response = await apiClient<PaginatedResponse<ShoppingList>>("/lists");
    return response.content;
  },
  getListById: (id: ApiId | string) => apiClient<ShoppingList>(`/lists/${id}`),
  createList: (payload: CreateListRequest) =>
    apiClient<ShoppingList>("/lists", { method: "POST", body: payload }),
  createSmartList: (payload: CreateSmartListRequest) =>
    apiClient<ShoppingList>("/lists/smart", { method: "POST", body: payload }),
  updateList: (id: ApiId | string, payload: UpdateListRequest) =>
    apiClient<ShoppingList>(`/lists/${id}`, { method: "PATCH", body: payload }),
  deleteList: (id: ApiId | string) =>
    apiClient<void>(`/lists/${id}`, { method: "DELETE" }),
  shareList: (id: ApiId | string) =>
    apiClient<void>(`/lists/${id}/share`, { method: "POST" }),
  addItem: (listId: ApiId | string, payload: CreateItemInput) =>
    apiClient<ShoppingList>(`/lists/${listId}/items`, {
      method: "POST",
      body: payload,
    }),
  updateItem: (
    listId: ApiId | string,
    itemId: ApiId | string,
    payload: UpdateItemRequest,
  ) =>
    apiClient<ShoppingList>(`/lists/${listId}/items/${itemId}`, {
      method: "PATCH",
      body: payload,
    }),
  purchaseItem: (
    listId: ApiId | string,
    itemId: ApiId | string,
    payload: PurchaseItemRequest,
  ) =>
    apiClient<ShoppingList>(`/lists/${listId}/items/${itemId}/purchase`, {
      method: "PATCH",
      body: payload,
    }),
  deleteItem: (listId: ApiId | string, itemId: ApiId | string) =>
    apiClient<ShoppingList>(`/lists/${listId}/items/${itemId}`, {
      method: "DELETE",
    }),
  addParticipant: (listId: ApiId | string, payload: CreateParticipantInput) =>
    apiClient<ShoppingList>(`/lists/${listId}/participants`, {
      method: "POST",
      body: payload,
    }),
  updateParticipant: (
    listId: ApiId | string,
    participantId: ApiId | string,
    payload: UpdateParticipantRequest,
  ) =>
    apiClient<ShoppingList>(`/lists/${listId}/participants/${participantId}`, {
      method: "PATCH",
      body: payload,
    }),
  deleteParticipant: (listId: ApiId | string, participantId: ApiId | string) =>
    apiClient<ShoppingList>(`/lists/${listId}/participants/${participantId}`, {
      method: "DELETE",
    }),
};
