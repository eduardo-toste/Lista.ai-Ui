export type ApiId = number;

export type ItemUnit = "UN" | "KG" | "G" | "L" | "ML" | "BOX" | "PACK";

export interface Participant {
  id: ApiId;
  name: string;
  phoneNumber: string;
}

export interface ListItem {
  id: ApiId;
  name: string;
  quantity: number;
  unit: ItemUnit;
  purchased: boolean;
}

export interface ShoppingList {
  id: ApiId;
  name: string;
  participants: Participant[];
  items: ListItem[];
}

export interface CreateParticipantInput {
  name: string;
  phoneNumber: string;
}

export interface CreateItemInput {
  name: string;
  quantity: number;
  unit: ItemUnit;
}

export interface CreateListRequest {
  name: string;
  items: CreateItemInput[];
  participants: CreateParticipantInput[];
}

export interface CreateSmartListRequest {
  name: string;
  participants: CreateParticipantInput[];
  recipeMessage: string;
}

export interface UpdateListRequest {
  name: string;
}

export interface UpdateItemRequest {
  name: string;
  quantity: number;
  unit: ItemUnit;
}

export interface PurchaseItemRequest {
  purchased: boolean;
}

export interface UpdateParticipantRequest {
  name?: string;
  phoneNumber?: string;
}

export interface PaginatedResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
