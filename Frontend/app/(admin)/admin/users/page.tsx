"use client";

import { useState } from "react";
import { roles } from "@/lib/dummy-data";
import { User } from "@/lib/types";
import { ColumnDef } from "@tanstack/react-table";
import { format } from "date-fns";
import {
  Calendar,
  MoreHorizontal,
  PencilIcon,
  TrashIcon,
  UserCog,
} from "lucide-react";
import { DataTable } from "@/components/ui/data-table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DeleteConfirmationModal from "@/components/DeleteConfirmationModal";
import useFetchEntity from "@/hooks/useFetchEntity";
import useCreateEntity from "@/hooks/useCreateEntity";
import useUpdateEntityById from "@/hooks/useUpdateEntityById";
import useDeleteEntity from "@/hooks/useDeleteEntity";
import UserFormModal from "@/components/UserFormModal";

export default function UsersPage() {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [userToDelete, setUserToDelete] = useState<string | null>(null);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const { data: users = [] } = useFetchEntity<User[]>("users");
  const createUser = useCreateEntity("users");
  const updateUser = useUpdateEntityById("users");
  const deleteUser = useDeleteEntity("users");

  const handleDeleteClick = (userId: string) => {
    setUserToDelete(userId);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (userToDelete) {
      deleteUser.mutate(userToDelete, {
        onSuccess: () => {
          console.log("User deleted successfully");
          setIsDeleteModalOpen(false);
          setUserToDelete(null);
        },
      });
    }
  };

  const handleUserSubmit = (formData: FormData) => {
    const userData: any = {
      name: formData.get("name"),
      email: formData.get("email"),
      phone: formData.get("phone"),
      city: formData.get("city"),
    };
    const password = formData.get("password");
    if (password) userData.password = password;
    const roleId = formData.get("roleId");
    if (roleId) userData.roleId = roleId;
    const image = formData.get("image");
    if (image) userData.image = image;
    
    if (currentUser) {
      updateUser.mutate(
        { id: currentUser.id, formData: userData },
        {
          onSuccess: () => {
            console.log("User updated successfully");
            setIsUserModalOpen(false);
            setCurrentUser(null);
          },
          onError: (error) => {
            console.error("Error updating user:", error);
          },
        }
      );
    } else {
      createUser.mutate(userData, {
        onSuccess: () => {
          console.log("User created successfully");
          setIsUserModalOpen(false);
        },
        onError: (error) => {
          console.error("Error creating user:", error);
        },
      });
    }
  };

  const handleEditClick = (user: User) => {
    console.log("user", user);

    setCurrentUser(user);
    setIsUserModalOpen(true);
  };

  const columns: ColumnDef<User>[] = [
    {
      accessorKey: "name",
      header: "User",
      cell: ({ row }: { row: { original: User } }) => {
        const user = row.original;
        const initials = user.name
          .split(" ")
          .map((n) => n[0])
          .join("")
          .toUpperCase();

        return (
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full bg-primary/10 flex items-center justify-center text-sm font-semibold text-primary">
              {initials}
            </div>
            <div>
              <div className="font-medium">{user.name}</div>
              <div className="text-xs text-muted-foreground">{user.email}</div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "city",
      header: "Location",
      cell: ({ row }: { row: { original: User } }) => {
        return <div>{row.original.city || "—"}</div>;
      },
    },
    {
      accessorKey: "phone",
      header: "Phone",
      cell: ({ row }: { row: { original: User } }) => {
        return <div>{row.original.phone || "—"}</div>;
      },
    },
    {
      accessorKey: "roles",
      header: "Role",
      cell: ({ row }: { row: { original: User } }) => {
        const user = row.original;
        const userRoles = roles.filter((role) =>
          user.roleIds?.includes(role.id)
        );

        return (
          <div className="flex gap-2">
            {userRoles.map((role) => (
              <Badge key={role.id} variant="outline">
                {role.name}
              </Badge>
            ))}
          </div>
        );
      },
    },
    {
      accessorKey: "createdAt",
      header: "Joined",
      cell: ({ row }: { row: { original: User } }) => {
        return (
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span>
              {format(new Date(row.original.createdAt), "MMM d, yyyy")}
            </span>
          </div>
        );
      },
    },
    {
      id: "actions",
      cell: ({ row }: { row: { original: User } }) => {
        const user = row.original;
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
              <DropdownMenuItem onClick={() => handleEditClick(user)}>
                <PencilIcon className="h-4 w-4 mr-2" />
                Edit Details
              </DropdownMenuItem>
              <DropdownMenuItem>
                <UserCog className="h-4 w-4 mr-2" />
                Manage Roles
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                className="text-destructive"
                onClick={() => handleDeleteClick(user.id)}
              >
                <TrashIcon className="h-4 w-4 mr-2" />
                Delete User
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
          <h1 className="text-3xl font-bold tracking-tight">Users</h1>
          <p className="text-muted-foreground">Manage users and permissions</p>
        </div>
        <Button
          onClick={() => {
            setCurrentUser(null);
            setIsUserModalOpen(true);
          }}
        >
          Add User
        </Button>
      </div>

      <Separator className="my-6" />

      <DataTable
        columns={columns}
        data={users}
        searchColumn="name"
        searchPlaceholder="Search users..."
      />

      <DeleteConfirmationModal
        isOpen={isDeleteModalOpen}
        onOpenChange={setIsDeleteModalOpen}
        onConfirm={confirmDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
        entityName="user"
      />

      <UserFormModal
        isOpen={isUserModalOpen}
        onOpenChange={(open) => {
          setIsUserModalOpen(open);
          if (!open) setCurrentUser(null);
        }}
        onSubmit={handleUserSubmit}
        initialData={currentUser
          ? {
              name: currentUser.name,
              email: currentUser.email,
              phone: currentUser.phone || "",
              city: currentUser.city || "",
              roleId: currentUser.roleIds?.[0],
            }
          : undefined}
        isEditMode={!!currentUser}
      />
    </div>
  );
}
