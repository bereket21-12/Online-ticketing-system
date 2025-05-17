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
import TicketCategoryFormModal from "@/components/TicketCategoryFormModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";

interface TicketCategory {
  id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
}

interface TicketCategoryFormData {
  name: string;
}

const TicketCategoryPage = () => {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentCategory, setCurrentCategory] = useState<TicketCategory | null>(
    null
  );
  const [formData, setFormData] = useState<TicketCategoryFormData>({
    name: "",
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<string | null>(null);

  // Data fetching
  const { data: categories = [] } =
    useFetchEntity<TicketCategory[]>("category");

  // CRUD operations
  const createCategory = useCreateEntity("category");
  const updateCategory = useUpdateEntityById("category");
  const deleteCategory = useDeleteEntity("category");

  // Table columns configuration
  const categoryColumns = [
    { accessorKey: "name", header: "Name" },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }: { row: { original: TicketCategory } }) => (
        <span>{new Date(row.original.createdAt).toLocaleDateString()}</span>
      ),
    },
    {
      accessorKey: "updatedAt",
      header: "Updated At",
      cell: ({ row }: { row: { original: TicketCategory } }) => (
        <span>{new Date(row.original.updatedAt).toLocaleDateString()}</span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: { row: { original: TicketCategory } }) => {
        const category = row.original;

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
              <DropdownMenuItem onClick={() => handleEditClick(category)}>
                <PencilIcon className="h-4 w-4 mr-2" /> Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => handleDeleteClick(category.id)}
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
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleEditClick = (category: TicketCategory) => {
    setCurrentCategory(category);
    setFormData({
      name: category.name,
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (categoryId: string) => {
    setCategoryToDelete(categoryId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (categoryToDelete) {
      deleteCategory.mutate(categoryToDelete, {
        onSuccess: () => {
          toast({
            title: "Success",
            description: "Ticket category deleted successfully",
          });
          setIsDeleteModalOpen(false);
          setCategoryToDelete(null);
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
          description: currentCategory
            ? "Ticket category updated successfully"
            : "Ticket category created successfully",
        });
        setIsModalOpen(false);
        setCurrentCategory(null);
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

    if (currentCategory) {
      updateCategory.mutate(
        { id: currentCategory.id, formData },
        mutationOptions
      );
    } else {
      createCategory.mutate(formData, mutationOptions);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
    });
    setCurrentCategory(null);
  };

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Ticket Categories</h1>
          <p className="text-muted-foreground">
            Manage ticket categories for events
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
        >
          Create Category
        </Button>
      </div>

      <DataTable
        columns={categoryColumns}
        data={categories}
        searchColumn="name"
        searchPlaceholder="Search categories..."
      />

      <TicketCategoryFormModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        formData={formData}
        isEditMode={!!currentCategory}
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
          setCategoryToDelete(null);
        }}
        entityName="ticket category"
      />
    </div>
  );
};

export default TicketCategoryPage;
