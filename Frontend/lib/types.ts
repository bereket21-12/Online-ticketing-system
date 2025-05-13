// Event Category types
export type Category = {
  id: string;
  name: string;
  description?: string;
};

// Venue types
export type Venue = {
  id: string;
  name: string;
  address: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  capacity: number;
};

// Event types
export type Event = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  date: Date;
  time: string;
  categoryId: string;
  category?: Category;
  venueId: string;
  venue?: Venue;
  ticketTypes: TicketType[];
  totalTickets: number;
  soldTickets: number;
  isFeatured: boolean;
  createdAt: Date;
  updatedAt: Date;
};

// Ticket types
export enum TicketTypeEnum {
  VIP = "VIP",
  GENERAL_ADMISSION = "GENERAL_ADMISSION",
  OTHER = "OTHER",
}

export type TicketType = {
  id: string;
  eventId: string;
  type: TicketTypeEnum;
  name: string;
  description?: string;
  price: number;
  quantity: number;
  soldQuantity: number;
  createdAt: string;
};

export type Ticket = {
  id: string;
  eventId: string;
  event?: Event;
  userId: string;
  user?: User;
  ticketTypeId: string;
  ticketType?: TicketType;
  purchaseDate: Date;
  isUsed: boolean;
  checkinDate?: Date;
  barcode: string;
};

// User types
export type User = {
  id: string;
  email: string;
  password: string;
  name: string;
  image: string;
  phone?: string;
  city?: string;
  roleIds: string[];
  roles?: Role[];
  createdAt: Date;
  updatedAt: Date;
};

// Role and Permission types
export type Permission = {
  id: string;
  name: string;
  description?: string;
};

export type Role = {
  id: string;
  name: string;
  description?: string;
  permissionIds: string[];
  permissions?: Permission[];
};

// Filter types
export type EventFilters = {
  location?: string;
  date?: Date;
  categoryId?: string;
  search?: string;
};
