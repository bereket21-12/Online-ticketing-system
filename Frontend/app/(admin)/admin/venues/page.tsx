"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import { useToast } from "@/hooks/use-toast";
import useFetchEntity from "@/hooks/useFetchEntity";
import useCreateEntity from "@/hooks/useCreateEntity";
import useUpdateEntityById from "@/hooks/useUpdateEntityById";
import useDeleteEntity from "@/hooks/useDeleteEntity";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, PencilIcon, TrashIcon } from "lucide-react";
import VenueFormModal from "@/components/VenueFormModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";

interface Venue {
  id: string;
  name: string;
  address: string;
  capacity: number;
  createdAt: string;
  updatedAt: string;
}

interface VenueFormData {
  name: string;
  address: string;
  capacity: number;
}

const VenuePage = () => {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentVenue, setCurrentVenue] = useState<Venue | null>(null);
  const [formData, setFormData] = useState<VenueFormData>({
    name: "",
    address: "",
    capacity: 0,
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [venueToDelete, setVenueToDelete] = useState<string | null>(null);

  // Data fetching
  const { data: venues = [] } = useFetchEntity<Venue[]>("venue");

  // CRUD operations
  const createVenue = useCreateEntity("venue");
  const updateVenue = useUpdateEntityById("venue");
  const deleteVenue = useDeleteEntity("venue");

  // Table columns configuration
  const venueColumns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "address", header: "Address" },
    {
      accessorKey: "capacity",
      header: "Capacity",
      cell: ({ row }: { row: { original: Venue } }) => (
        <span>{row.original.capacity.toLocaleString()}</span>
      ),
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }: { row: { original: Venue } }) => (
        <span>{new Date(row.original.createdAt).toLocaleDateString()}</span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: { row: { original: Venue } }) => {
        const venue = row.original;

        return (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Open menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem onClick={() => handleEditClick(venue)}>
                <PencilIcon className="h-4 w-4 mr-2" /> Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => handleDeleteClick(venue.id)}
              >
                <TrashIcon className="h-4 w-4 mr-2" /> Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  // Event handlers
  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;
    const val = type === "number" ? parseInt(value) || 0 : value;
    setFormData((prev) => ({ ...prev, [name]: val }));
  };

  const handleEditClick = (venue: Venue) => {
    setCurrentVenue(venue);
    setFormData({
      name: venue.name,
      address: venue.address,
      capacity: venue.capacity,
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (venueId: string) => {
    setVenueToDelete(venueId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (venueToDelete) {
      deleteVenue.mutate(venueToDelete, {
        onSuccess: () => {
          toast({
            title: "Success",
            description: "Venue deleted successfully",
          });
          setIsDeleteModalOpen(false);
          setVenueToDelete(null);
        },
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const mutationOptions = {
      onSuccess: () => {
        toast({
          title: "Success",
          description: currentVenue
            ? "Venue updated successfully"
            : "Venue created successfully",
        });
        setIsModalOpen(false);
        setCurrentVenue(null);
        resetForm();
      },
      onError: (error: Error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    };

    if (currentVenue) {
      updateVenue.mutate({ id: currentVenue.id, formData }, mutationOptions);
    } else {
      createVenue.mutate(formData, mutationOptions);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      address: "",
      capacity: 0,
    });
    setCurrentVenue(null);
  };

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Venues</h1>
          <p className="text-muted-foreground">
            Manage event venues and their details
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
        >
          Create Venue
        </Button>
      </div>

      <DataTable
        columns={venueColumns}
        data={venues}
        searchColumn="name"
        searchPlaceholder="Search venues..."
      />

      <VenueFormModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        formData={formData}
        isEditMode={!!currentVenue}
        onChange={handleFormChange}
        onSubmit={handleSubmit}
        onCancel={() => {
          setIsModalOpen(false);
          resetForm();
        }}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        onConfirm={confirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false);
          setVenueToDelete(null);
        }}
        entityName="venue"
      />
    </div>
  );
};

export default VenuePage;
