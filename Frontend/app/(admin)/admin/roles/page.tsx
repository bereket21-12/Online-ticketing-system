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
import RoleFormModal from "@/components/RoleFormModal";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";

interface Permission {
  id: string;
  name: string;
  action: string;
  subject: string;
}

interface Role {
  id: string;
  name: string;
  active: boolean;
  permissionIds: string[];
}

interface RoleFormData {
  name: string;
  active: boolean;
  permissionIds: string[];
}

const RolePage = () => {
  const { toast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentRole, setCurrentRole] = useState<Role | null>(null);
  const [formData, setFormData] = useState<RoleFormData>({
    name: "",
    active: true,
    permissionIds: [],
  });
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [roleToDelete, setRoleToDelete] = useState<string | null>(null);

  // Data fetching
  const { data: roles = [] } = useFetchEntity<Role[]>("role");
  const { data: permissions = [] } = useFetchEntity<Permission[]>("permission");

  // CRUD operations
  const createRole = useCreateEntity("role");
  const updateRole = useUpdateEntityById("role");
  const deleteRole = useDeleteEntity("role");

  // Table columns configuration
  const roleColumns = [
    { accessorKey: "name", header: "Name" },
    {
      accessorKey: "active",
      header: "Status",
      cell: ({ row }: { row: { original: Role } }) => (
        <span
          className={row.original.active ? "text-green-500" : "text-red-500"}
        >
          {row.original.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      id: "actions",
      cell: ({ row }: { row: { original: Role } }) => {
        const role = row.original;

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
              <DropdownMenuItem onClick={() => handleEditClick(role)}>
                <PencilIcon className="h-4 w-4 mr-2" /> Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => handleDeleteClick(role.id)}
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

  const handlePermissionChange = (selectedIds: string[]) => {
    setFormData((prev) => ({ ...prev, permissionIds: selectedIds }));
  };

  const handleEditClick = (role: Role) => {
    setCurrentRole(role);
    setFormData({
      name: role.name,
      active: role.active,
      permissionIds: role.permissionIds,
    });
    setIsModalOpen(true);
  };

  const handleDeleteClick = (roleId: string) => {
    setRoleToDelete(roleId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (roleToDelete) {
      deleteRole.mutate(roleToDelete, {
        onSuccess: () => {
          toast({
            title: "Success",
            description: "Role deleted successfully",
          });
          setIsDeleteModalOpen(false);
          setRoleToDelete(null);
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
          description: currentRole
            ? "Role updated successfully"
            : "Role created successfully",
        });
        setIsModalOpen(false);
        setCurrentRole(null);
      },
      onError: (error: Error) => {
        toast({
          title: "Error",
          description: error.message,
          variant: "destructive",
        });
      },
    };

    if (currentRole) {
      updateRole.mutate({ id: currentRole.id, formData }, mutationOptions);
    } else {
      createRole.mutate(formData, mutationOptions);
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      active: true,
      permissionIds: [],
    });
    setCurrentRole(null);
  };

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Roles</h1>
          <p className="text-muted-foreground">
            Manage user roles and permissions
          </p>
        </div>
        <Button
          onClick={() => {
            resetForm();
            setIsModalOpen(true);
          }}
        >
          Create Role
        </Button>
      </div>

      <DataTable
        columns={roleColumns}
        data={roles}
        searchColumn="name"
        searchPlaceholder="Search roles..."
      />

      <RoleFormModal
        isOpen={isModalOpen}
        onOpenChange={setIsModalOpen}
        formData={formData}
        permissions={permissions}
        isEditMode={!!currentRole}
        onChange={handleFormChange}
        onPermissionChange={handlePermissionChange}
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
          setRoleToDelete(null);
        }}
        entityName="role"
      />
    </div>
  );
};

export default RolePage;
