"use client";
import { useParams } from "next/navigation";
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
import useCreateEntity from "@/hooks/useCreateEntity";
import useFetchEntity from "@/hooks/useFetchEntity";
import useUpdateEntityById from "@/hooks/useUpdateEntityById";
import useDeleteEntity from "@/hooks/useDeleteEntity";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { toast } from "@/hooks/use-toast";

interface CreateTicketTypeDto {
  eventId: number;
  type: TicketTypeEnum;
  name: string;
  description?: string;
  price: number;
  quantity: number;
}

export default function ManageTicketsPage() {
  const searchParams = useParams();
  const eventId = searchParams?.eventId;
  // Fetch existing tickets for this event
  const {
    data: existingTickets = [],
    isLoading: isFetching,
    error: fetchError,
    refetch: refetchTickets,
  } = useFetchEntity<TicketType>(`tickettype/event/${eventId}`, {
    eventId: eventId,
  });

  const [newTicket, setNewTicket] = useState({
    name: "",
    type: TicketTypeEnum.GENERAL_ADMISSION,
    price: 0,
    quantity: 0,
    description: "",
    eventId: eventId,
  });

  const { mutate: createTicket, isPending: isCreating } =
    useCreateEntity<CreateTicketTypeDto>("tickettype");

  const [editModalOpen, setEditModalOpen] = useState(false);
  const [ticketToEdit, setTicketToEdit] = useState<TicketType | null>(null);
  const [editTicket, setEditTicket] = useState<CreateTicketTypeDto | null>(
    null
  );
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const { mutate: updateTicket, isPending: isUpdating } =
    useUpdateEntityById<CreateTicketTypeDto>("tickettype");
  const { mutate: deleteTicket, isPending: isDeleting } =
    useDeleteEntity("tickettype");

  const handleAddTicket = () => {
    if (!newTicket.name || newTicket.price <= 0 || newTicket.quantity <= 0) {
      toast({
        title: "Validation Error",
        description: "Please fill all required fields with valid values",
        variant: "destructive",
      });
      return;
    }

    if (!eventId || isNaN(Number(eventId))) {
      toast({
        title: "Invalid Event ID",
        description: "Event ID is missing or invalid.",
        variant: "destructive",
      });
      return;
    }
    createTicket({
      ...newTicket,
      eventId: Number(eventId),
      price: Number(newTicket.price),
      quantity: Number(newTicket.quantity),
    });
  };

  const openEditModal = (ticket: TicketType) => {
    setTicketToEdit(ticket);
    setEditTicket({
      eventId: Number(ticket.eventId),
      name: ticket.name,
      type: ticket.type,
      price: Number(ticket.price),
      quantity: ticket.quantity,
      description: ticket.description || "",
    });
    setEditModalOpen(true);
  };

  const handleEditChange = (field: keyof CreateTicketTypeDto, value: any) => {
    if (!editTicket) return;
    setEditTicket({ ...editTicket, [field]: value });
  };

  const handleUpdateTicket = () => {
    if (!ticketToEdit || !editTicket) return;
    updateTicket(
      { id: String(ticketToEdit.id), formData: editTicket },
      {
        onSuccess: () => {
          setEditModalOpen(false);
          refetchTickets();
          toast({ title: "Ticket updated" });
        },
        onError: (err: any) => {
          toast({
            title: "Update failed",
            description: err?.message,
            variant: "destructive",
          });
        },
      }
    );
  };

  const handleDeleteTicket = (id: string) => {
    setDeleteId(String(id));
    deleteTicket(String(id), {
      onSuccess: () => {
        setDeleteId(null);
        refetchTickets();
        toast({ title: "Ticket deleted" });
      },
      onError: (err: any) => {
        toast({
          title: "Delete failed",
          description: err?.message,
          variant: "destructive",
        });
      },
    });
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

  if (isFetching) {
    return <div>Loading tickets...</div>;
  }

  if (fetchError) {
    return <div>Error loading tickets: {fetchError.message}</div>;
  }

  const ticketsArray = Array.isArray(existingTickets) ? existingTickets : [];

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
                newTicket.quantity <= 0 ||
                isCreating
              }
            >
              <Plus className="mr-2 h-4 w-4" />
              {isCreating ? "Creating..." : "Add Ticket"}
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Existing Tickets</CardTitle>
        </CardHeader>
        <CardContent>
          {ticketsArray.length === 0 ? (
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
                  {ticketsArray.map((ticket: TicketType) => (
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
                        ${ticket.price}
                      </TableCell>
                      <TableCell className="text-right">
                        {ticket.quantity}
                      </TableCell>
                      <TableCell className="text-right">
                        {ticket.soldQuantity || 0}
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => openEditModal(ticket)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleDeleteTicket(ticket.id)}
                            disabled={
                              deleteId === String(ticket.id) && isDeleting
                            }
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

      <Dialog open={editModalOpen} onOpenChange={setEditModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Ticket</DialogTitle>
          </DialogHeader>
          {editTicket && (
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-medium leading-none">
                  Ticket Name
                </label>
                <Input
                  placeholder="e.g. Early Bird Access"
                  value={editTicket.name}
                  onChange={(e) => handleEditChange("name", e.target.value)}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium leading-none">
                  Price
                </label>
                <Input
                  type="number"
                  min="0"
                  step="0.01"
                  value={editTicket.price}
                  onChange={(e) =>
                    handleEditChange("price", parseFloat(e.target.value) || 0)
                  }
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium leading-none">
                  Quantity
                </label>
                <Input
                  type="number"
                  min="0"
                  value={editTicket.quantity}
                  onChange={(e) =>
                    handleEditChange(
                      "quantity",
                      parseInt(e.target.value, 10) || 0
                    )
                  }
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-medium leading-none">Type</label>
                <Select
                  value={editTicket.type}
                  onValueChange={(value) =>
                    handleEditChange("type", value as TicketTypeEnum)
                  }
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
              <div className="space-y-1">
                <label className="text-sm font-medium leading-none">
                  Description
                </label>
                <Input
                  placeholder="Description"
                  value={editTicket.description}
                  onChange={(e) =>
                    handleEditChange("description", e.target.value)
                  }
                />
              </div>
            </div>
          )}
          <DialogFooter>
            <Button onClick={handleUpdateTicket} disabled={isUpdating}>
              {isUpdating ? "Saving..." : "Save Changes"}
            </Button>
            <Button variant="outline" onClick={() => setEditModalOpen(false)}>
              Cancel
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
