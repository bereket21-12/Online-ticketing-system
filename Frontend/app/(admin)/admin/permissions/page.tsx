"use client";

import React from "react";
import { ColumnDef } from "@tanstack/react-table";
import {
  MoreHorizontal,
  PencilIcon,
  TrashIcon,
  PlusCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { DataTable } from "@/components/ui/data-table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { PermissionModal } from "@/components/permisson/permissionModal";
import { UpdatePermissionModal } from "@/components/permisson/updatePermissionModal";
import { useState } from "react";
import useFetchEntity from "@/hooks/useFetchEntity";
import useDeleteEntity from "@/hooks/useDeleteEntity";
import useUpdateEntityById from "@/hooks/useUpdateEntityById";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";

type Permission = {
  id: string;
  action: string;
  subject: string;
  createdAt: string;
};

export default function PermissionsPage() {
  const { toast } = useToast();
  const [editPermission, setEditPermission] = useState<Permission | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [permissionToDelete, setPermissionToDelete] = useState<string | null>(
    null
  );

  const handleDeleteClick = (permissionId: string) => {
    setPermissionToDelete(permissionId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (permissionToDelete) {
      deletePermission.mutate(permissionToDelete, {
        onSuccess: () => {
          toast({
            title: "Success",
            description: "Permission deleted successfully",
          });
          setIsDeleteModalOpen(false);
          setPermissionToDelete(null);
        },
      });
    }
  };

  const { data: permissions, isLoading } =
    useFetchEntity<Permission[]>("permission");

  const deletePermission = useDeleteEntity("permission");

  const updatePermission = useUpdateEntityById<Permission>("permission");

  const columns: ColumnDef<Permission>[] = [
    {
      accessorKey: "action",
      header: "Action",
      cell: ({ row }: { row: { original: Permission } }) => {
        return <div className="font-medium">{row.original.action}</div>;
      },
    },
    {
      accessorKey: "subject",
      header: "Subject",
      cell: ({ row }: { row: { original: Permission } }) => {
        return <div>{row.original.subject}</div>;
      },
    },
    {
      accessorKey: "createdAt",
      header: "Created At",
      cell: ({ row }: { row: { original: Permission } }) => {
        return (
          <div className="text-sm text-muted-foreground">
            {new Date(row.original.createdAt).toLocaleDateString()}
          </div>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ row }: { row: { original: Permission } }) => {
        return (
          <Badge
            variant="outline"
            className="bg-green-500/10 text-green-500 border-green-500/20"
          >
            Active
          </Badge>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }: { row: { original: Permission } }) => {
        const permission = row.original;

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
              <DropdownMenuItem
                onClick={() => {
                  setEditPermission(permission);
                  setIsModalOpen(true);
                }}
              >
                <PencilIcon className="h-4 w-4 mr-2" />
                Edit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => handleDeleteClick(permission.id)}
              >
                <TrashIcon className="h-4 w-4 mr-2" />
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        );
      },
    },
  ];

  return (
    <div className="container py-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Permissions</h1>
          <p className="text-muted-foreground">
            Manage user permissions and access controls
          </p>
        </div>
        <PermissionModal
          // open={isModalOpen}
          // onOpenChange={setIsModalOpen}
          // permission={editPermission}
          onSuccess={() => {}}
        />
      </div>

      <Separator className="my-6" />

      <DataTable
        columns={columns}
        data={permissions || []}
        searchColumn="action"
        searchPlaceholder="Search permissions..."
        // isLoading={isLoading}
      />

      <UpdatePermissionModal
        permission={editPermission}
        onClose={() => setEditPermission(null)}
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        onConfirm={confirmDelete}
        onCancel={() => {
          setIsDeleteModalOpen(false);
        }}
        entityName="permission"
      />
    </div>
  );
}
