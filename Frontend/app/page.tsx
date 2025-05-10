import Link from "next/link";
import { CalendarDays, Clock, MapPin, Search, Ticket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import EventCard from "@/components/events/EventCard";
import { 
  getFeaturedEvents, 
  getUpcomingEvents, 
  categories,
  venues 
} from "@/lib/dummy-data";

// Hero image and animated gradient styles
const heroStyle = {
  backgroundImage: `linear-gradient(to bottom, rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.9)), url(https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg)`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
};

export default function Home() {
  const featuredEvents = getFeaturedEvents(3);
  const upcomingEvents = getUpcomingEvents(6);
  
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative" style={heroStyle}>
        <div className="container mx-auto px-4 py-24 md:py-32 text-white">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 animate-fade-up">
              Discover Amazing Events
            </h1>
            <p className="text-lg md:text-xl opacity-80 animate-fade-up animation-delay-200">
              Find and book tickets for concerts, sports, theater, festivals, and more.
            </p>
            
            {/* Search Form */}
            <div className="mt-8 bg-white/10 backdrop-blur-md rounded-lg p-4 space-y-4 animate-fade-up animation-delay-400">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search events"
                    className="pl-10 bg-white/20 border-white/20 text-white placeholder:text-gray-300"
                  />
                </div>
                
                <Select>
                  <SelectTrigger className="bg-white/20 border-white/20 text-white">
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    {categories.map((category) => (
                      <SelectItem key={category.id} value={category.id}>
                        {category.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <Select>
                  <SelectTrigger className="bg-white/20 border-white/20 text-white">
                    <SelectValue placeholder="Select location" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Locations</SelectItem>
                    {venues.map((venue) => (
                      <SelectItem key={venue.id} value={venue.city}>
                        {venue.city}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="flex justify-center">
                <Button className="px-8" size="lg">
                  Find Events
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Animated Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
          <svg
            className="relative block w-full h-12 md:h-16"
            data-name="Layer 1"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z"
              className="fill-background"
            ></path>
          </svg>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 bg-gradient-to-b from-background to-muted/30">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold tracking-tight">Featured Events</h2>
              <p className="text-muted-foreground mt-2">
                Discover our handpicked selection of must-attend events
              </p>
            </div>
            <Button variant="outline" className="mt-4 md:mt-0" asChild>
              <Link href="/events">View All Events</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <div key={event.id} className="transform transition-all duration-300 hover:-translate-y-1">
                <EventCard event={event} variant="featured" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Browse by Category */}
      <section className="py-16">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight mb-8">Browse by Category</h2>
          
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="mb-8">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="concerts">Concerts</TabsTrigger>
              <TabsTrigger value="sports">Sports</TabsTrigger>
              <TabsTrigger value="theater">Theater</TabsTrigger>
              <TabsTrigger value="festivals">Festivals</TabsTrigger>
            </TabsList>
            
            <TabsContent value="upcoming" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {upcomingEvents.map((event) => (
                  <EventCard key={event.id} event={event} />
                ))}
              </div>
            </TabsContent>
            
            <TabsContent value="concerts" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {upcomingEvents
                  .filter(event => event.categoryId === "1")
                  .map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
              </div>
            </TabsContent>
            
            <TabsContent value="sports" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {upcomingEvents
                  .filter(event => event.categoryId === "2")
                  .map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
              </div>
            </TabsContent>
            
            <TabsContent value="theater" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {upcomingEvents
                  .filter(event => event.categoryId === "3")
                  .map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
              </div>
            </TabsContent>
            
            <TabsContent value="festivals" className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {upcomingEvents
                  .filter(event => event.categoryId === "5")
                  .map((event) => (
                    <EventCard key={event.id} event={event} />
                  ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-muted/30">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tight text-center mb-12">How It Works</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card">
              <div className="h-12 w-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                <Search className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Find Events</h3>
              <p className="text-muted-foreground">
                Browse through our extensive collection of events or use our search to find exactly what you're looking for.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card">
              <div className="h-12 w-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                <Ticket className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Book Tickets</h3>
              <p className="text-muted-foreground">
                Select your preferred seats or ticket types and complete your purchase securely in just a few clicks.
              </p>
            </div>
            
            <div className="flex flex-col items-center text-center p-6 rounded-lg bg-card">
              <div className="h-12 w-12 flex items-center justify-center rounded-full bg-primary/10 text-primary mb-4">
                <Clock className="h-6 w-6" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Enjoy The Event</h3>
              <p className="text-muted-foreground">
                Receive your e-tickets instantly, and you're all set to enjoy an unforgettable experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tight">
              Ready to Discover Your Next Experience?
            </h2>
            <p className="text-primary-foreground/80 text-lg">
              Join thousands of event-goers and never miss out on your favorite events again.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
              <Button size="lg" variant="secondary" asChild>
                <Link href="/events">Browse Events</Link>
              </Button>
              <Button size="lg" asChild className="bg-white text-primary hover:bg-white/90">
                <Link href="/auth/register">Create Account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}