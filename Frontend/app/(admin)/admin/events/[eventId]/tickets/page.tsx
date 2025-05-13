"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TicketType, TicketTypeEnum } from "@/lib/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Edit, Ticket } from "lucide-react";

export default function ManageTicketsPage() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId");

  const [tickets, setTickets] = useState<TicketType[]>([]);
  const [newTicket, setNewTicket] = useState({
    name: "",
    type: TicketTypeEnum.GENERAL_ADMISSION,
    price: 0,
    quantity: 0,
    eventId: eventId as string,
    soldQuantity: 0,
  });

  const handleAddTicket = () => {
    if (!newTicket.name || newTicket.price <= 0 || newTicket.quantity <= 0) {
      return; // Basic validation
    }

    setTickets([
      ...tickets,
      {
        ...newTicket,
        id: `${Date.now()}`,
        createdAt: new Date().toISOString(),
      },
    ]);
    setNewTicket({
      name: "",
      type: TicketTypeEnum.GENERAL_ADMISSION,
      price: 0,
      quantity: 0,
      eventId: eventId as string,
      soldQuantity: 0,
    });
  };

  const handleDeleteTicket = (id: string) => {
    setTickets(tickets.filter((ticket) => ticket.id !== id));
  };

  const getTypeBadgeVariant = (type: TicketTypeEnum) => {
    switch (type) {
      case TicketTypeEnum.VIP:
        return "default";
      case TicketTypeEnum.GENERAL_ADMISSION:
        return "default";
      case TicketTypeEnum.OTHER:
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="container py-8 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Manage Tickets</h1>
        <p className="text-muted-foreground">
          Manage tickets for event ID:{" "}
          <Badge variant="outline">{eventId}</Badge>
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            Add New Ticket
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            <div className="space-y-1">
              <label className="text-sm font-medium leading-none">
                Ticket Name
              </label>
              <Input
                placeholder="e.g. Early Bird Access"
                value={newTicket.name}
                onChange={(e) =>
                  setNewTicket({ ...newTicket, name: e.target.value })
                }
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium leading-none">Price</label>
              <div className="relative">
                <span className="absolute left-3 top-2.5 text-muted-foreground">
                  $
                </span>
                <Input
                  type="number"
                  className="pl-8"
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                  value={newTicket.price}
                  onChange={(e) =>
                    setNewTicket({
                      ...newTicket,
                      price: parseFloat(e.target.value) || 0,
                    })
                  }
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium leading-none">
                Quantity
              </label>
              <Input
                type="number"
                min="0"
                placeholder="0"
                value={newTicket.quantity}
                onChange={(e) =>
                  setNewTicket({
                    ...newTicket,
                    quantity: parseInt(e.target.value, 10) || 0,
                  })
                }
              />
            </div>

            <div className="space-y-1">
              <label className="text-sm font-medium leading-none">Type</label>
              <Select
                onValueChange={(value) =>
                  setNewTicket({ ...newTicket, type: value as TicketTypeEnum })
                }
                value={newTicket.type}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={TicketTypeEnum.VIP}>VIP</SelectItem>
                  <SelectItem value={TicketTypeEnum.GENERAL_ADMISSION}>
                    General Admission
                  </SelectItem>
                  <SelectItem value={TicketTypeEnum.OTHER}>Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button
              onClick={handleAddTicket}
              className="h-10"
              disabled={
                !newTicket.name ||
                newTicket.price <= 0 ||
                newTicket.quantity <= 0
              }
            >
              <Plus className="mr-2 h-4 w-4" />
              Add Ticket
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Existing Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          {tickets.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 space-y-2 text-muted-foreground">
              <Ticket className="h-10 w-10" />
              <p>No tickets created yet</p>
              <p className="text-sm">Add your first ticket above</p>
            </div>
          ) : (
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead className="text-right">Price</TableHead>
                    <TableHead className="text-right">Available</TableHead>
                    <TableHead className="text-right">Sold</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {tickets.map((ticket) => (
                    <TableRow key={ticket.id}>
                      <TableCell className="font-medium">
                        {ticket.name}
                      </TableCell>
                      <TableCell>
                        <Badge variant={getTypeBadgeVariant(ticket.type)}>
                          {ticket.type}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-right">
                        ${ticket.price.toFixed(2)}
                      </TableCell>
                      <TableCell className="text-right">
                        {ticket.quantity}
                      </TableCell>
                      <TableCell className="text-right">
                        {ticket.soldQuantity}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button variant="ghost" size="icon">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteTicket(ticket.id)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
