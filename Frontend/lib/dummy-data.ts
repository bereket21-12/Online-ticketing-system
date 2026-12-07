import { 
  Category, 
  Event, 
  EventFilters, 
  Role, 
  Ticket, 
  TicketType, 
  TicketTypeEnum, 
  User, 
  Venue 
} from "./types";
import { addDays, format, subDays } from "date-fns";

// Categories
export const categories: Category[] = [
  { id: "1", name: "Concerts", description: "Live music events" },
  { id: "2", name: "Sports", description: "Sporting events" },
  { id: "3", name: "Theater", description: "Plays and performances" },
  { id: "4", name: "Conferences", description: "Business and tech conferences" },
  { id: "5", name: "Festivals", description: "Multi-day celebrations" },
];

// Venues
export const venues: Venue[] = [
  { 
    id: "1", 
    name: "Grand Arena", 
    address: "123 Main St", 
    city: "New York", 
    state: "NY", 
    postalCode: "10001", 
    country: "USA", 
    capacity: 20000 
  },
  { 
    id: "2", 
    name: "Tech Convention Center", 
    address: "456 Innovation Blvd", 
    city: "San Francisco", 
    state: "CA", 
    postalCode: "94107", 
    country: "USA", 
    capacity: 5000 
  },
  { 
    id: "3", 
    name: "Metropolitan Theater", 
    address: "789 Arts Ave", 
    city: "Chicago", 
    state: "IL", 
    postalCode: "60601", 
    country: "USA", 
    capacity: 1500 
  },
  { 
    id: "4", 
    name: "Riverside Stadium", 
    address: "101 Sports Blvd", 
    city: "Boston", 
    state: "MA", 
    postalCode: "02108", 
    country: "USA", 
    capacity: 35000 
  },
  { 
    id: "5", 
    name: "Cultural Center", 
    address: "202 Heritage St", 
    city: "Austin", 
    state: "TX", 
    postalCode: "78701", 
    country: "USA", 
    capacity: 3000 
  },
];

// Ticket Types
export const createTicketTypes = (eventId: string): TicketType[] => [
  {
    id: `${eventId}-vip`,
    eventId,
    type: TicketTypeEnum.VIP,
    name: "VIP Experience",
    description: "Premium seating and exclusive perks",
    price: 299.99,
    quantity: 100,
    soldQuantity: Math.floor(Math.random() * 100),
    createdAt: new Date().toISOString(),
  },
  {
    id: `${eventId}-ga`,
    eventId,
    type: TicketTypeEnum.GENERAL_ADMISSION,
    name: "General Admission",
    description: "Standard entry ticket",
    price: 99.99,
    quantity: 500,
    soldQuantity: Math.floor(Math.random() * 500),
    createdAt: new Date().toISOString(),
  },
  {
    id: `${eventId}-other`,
    eventId,
    type: TicketTypeEnum.OTHER,
    name: "Early Bird",
    description: "Limited time discount tickets",
    price: 79.99,
    quantity: 200,
    soldQuantity: 200, // Sold out
    createdAt: new Date().toISOString(),
  },
];

// Events
export const events: Event[] = [
  {
    id: "1",
    title: "Summer Music Festival",
    description: "The biggest music festival of the summer featuring top artists from around the world. Join us for three days of amazing performances, food, and fun!",
    imageUrl: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
    eventDate: addDays(new Date(), 30),
    categoryId: "1",
    category: categories[0],
    venueId: "1",
    venue: venues[0],
    ticketTypes: createTicketTypes("1"),
    totalTickets: 800,
    soldTickets: 450,
    isFeatured: true,
    createdAt: subDays(new Date(), 60),
    updatedAt: subDays(new Date(), 30),
  },
  {
    id: "2",
    title: "Tech Innovation Summit",
    description: "Join industry leaders and innovators for a two-day summit on the future of technology. Featuring keynote speakers, workshops, and networking opportunities.",
    imageUrl: "https://images.pexels.com/photos/2833037/pexels-photo-2833037.jpeg",
    eventDate: addDays(new Date(), 45),
    categoryId: "4",
    category: categories[3],
    venueId: "2",
    venue: venues[1],
    ticketTypes: createTicketTypes("2"),
    totalTickets: 1000,
    soldTickets: 750,
    isFeatured: true,
    createdAt: subDays(new Date(), 90),
    updatedAt: subDays(new Date(), 15),
  },
  {
    id: "3",
    title: "Broadway Classic: Romeo & Juliet",
    description: "Experience Shakespeare's timeless tragedy in this stunning new production featuring an all-star cast and innovative staging.",
    imageUrl: "https://images.pexels.com/photos/11061235/pexels-photo-11061235.jpeg",
    eventDate: addDays(new Date(), 15),
    categoryId: "3",
    category: categories[2],
    venueId: "3",
    venue: venues[2],
    ticketTypes: createTicketTypes("3"),
    totalTickets: 500,
    soldTickets: 350,
    isFeatured: false,
    createdAt: subDays(new Date(), 45),
    updatedAt: subDays(new Date(), 10),
  },
  {
    id: "4",
    title: "Championship Finals",
    description: "Don't miss the exciting conclusion to this year's championship series! Watch as the top two teams battle for the trophy.",
    imageUrl: "https://images.pexels.com/photos/46798/the-ball-stadion-football-the-pitch-46798.jpeg",
    eventDate: addDays(new Date(), 10),
    categoryId: "2",
    category: categories[1],
    venueId: "4",
    venue: venues[3],
    ticketTypes: createTicketTypes("4"),
    totalTickets: 2000,
    soldTickets: 1500,
    isFeatured: true,
    createdAt: subDays(new Date(), 30),
    updatedAt: subDays(new Date(), 5),
  },
  {
    id: "5",
    title: "Cultural Heritage Festival",
    description: "Celebrate the rich diversity of cultures through music, dance, art, and cuisine at this annual festival.",
    imageUrl: "https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg",
    eventDate: addDays(new Date(), 60),
    categoryId: "5",
    category: categories[4],
    venueId: "5",
    venue: venues[4],
    ticketTypes: createTicketTypes("5"),
    totalTickets: 1500,
    soldTickets: 900,
    isFeatured: false,
    createdAt: subDays(new Date(), 120),
    updatedAt: subDays(new Date(), 20),
  },
  {
    id: "6",
    title: "Jazz Night",
    description: "An evening of smooth jazz performed by acclaimed musicians in an intimate setting.",
    imageUrl: "https://images.pexels.com/photos/4940620/pexels-photo-4940620.jpeg",
    eventDate: addDays(new Date(), 5),
    categoryId: "1",
    category: categories[0],
    venueId: "3",
    venue: venues[2],
    ticketTypes: createTicketTypes("6"),
    totalTickets: 300,
    soldTickets: 200,
    isFeatured: false,
    createdAt: subDays(new Date(), 25),
    updatedAt: subDays(new Date(), 2),
  },
];

// Users
export const users: User[] = [
  {
    id: "1",
    email: "admin@tickets.com",
    password: "password",
    name: "Admin User",
    image: "",
    phone: "555-123-4567",
    city: "New York",
    roleIds: ["1"],
    createdAt: subDays(new Date(), 365),
    updatedAt: subDays(new Date(), 30),
  },
  {
    id: "2",
    email: "user@example.com",
    password: "password",
    name: "Regular User",
    image: "",
    phone: "555-987-6543",
    city: "San Francisco",
    roleIds: ["2"],
    createdAt: subDays(new Date(), 180),
    updatedAt: subDays(new Date(), 15),
  },
];

// Roles
export const roles: Role[] = [
  {
    id: "1",
    name: "Admin",
    description: "Full system access",
    permissionIds: ["1", "2", "3", "4"],
  },
  {
    id: "2",
    name: "User",
    description: "Standard user access",
    permissionIds: ["1"],
  },
];

// Tickets
export const tickets: Ticket[] = [
  {
    id: "1",
    eventId: "1",
    event: events[0],
    userId: "2",
    ticketTypeId: events[0].ticketTypes[1].id,
    ticketType: events[0].ticketTypes[1],
    purchaseDate: subDays(new Date(), 10),
    isUsed: false,
    barcode: "TICK-123456-GA",
  },
  {
    id: "2",
    eventId: "3",
    event: events[2],
    userId: "2",
    ticketTypeId: events[2].ticketTypes[0].id,
    ticketType: events[2].ticketTypes[0],
    purchaseDate: subDays(new Date(), 5),
    isUsed: false,
    barcode: "TICK-789012-VIP",
  },
];

// Filter functions
export const filterEvents = (events: Event[], filters?: EventFilters): Event[] => {
  if (!filters) return events;
  
  return events.filter(event => {
    // Filter by location (city)
    if (filters.location && event.venue) {
      if (!event.venue.city.toLowerCase().includes(filters.location.toLowerCase())) {
        return false;
      }
    }
    
    // Filter by date
    if (filters.date) {
      const eventDate = new Date(event.eventDate);
      const filterDate = new Date(filters.date);
      
      if (
        eventDate.getFullYear() !== filterDate.getFullYear() ||
        eventDate.getMonth() !== filterDate.getMonth() ||
        eventDate.getDate() !== filterDate.getDate()
      ) {
        return false;
      }
    }
    
    // Filter by category
    if (filters.categoryId && event.categoryId !== filters.categoryId) {
      return false;
    }
    
    // Filter by search query (title or description)
    if (filters.search) {
      const query = filters.search.toLowerCase();
      if (
        !event.title.toLowerCase().includes(query) &&
        !event.description.toLowerCase().includes(query)
      ) {
        return false;
      }
    }
    
    return true;
  });
};

// Helper function to get upcoming events
export const getUpcomingEvents = (limit?: number): Event[] => {
  const today = new Date();
  const upcoming = events
    .filter(event => new Date(event.eventDate) >= today)
    .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());
  
  return limit ? upcoming.slice(0, limit) : upcoming;
};

// Helper function to get featured events
export const getFeaturedEvents = (limit?: number): Event[] => {
  const featured = events.filter(event => event.isFeatured);
  return limit ? featured.slice(0, limit) : featured;
};

// Helper function to format date
export const formatEventDate = (date: Date): string => {
  return format(new Date(date), "EEEE, MMMM d, yyyy");
};

// Helper function to get user tickets
export const getUserTickets = (userId: string): Ticket[] => {
  return tickets.filter(ticket => ticket.userId === userId);
};