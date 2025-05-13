import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { MultiSelect } from "@/components/ui/multi-select";
import useFetchEntity from "@/hooks/useFetchEntity";

interface UserFormModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (data: FormData) => void;
  initialData?: {
    name: string;
    email: string;
    password?: string;
    phone: string;
    city: string;
    roleId?: string;
    image?: File | string | null;
  };
  isEditMode?: boolean;
}

const UserFormModal: React.FC<UserFormModalProps> = ({
  isOpen,
  onOpenChange,
  onSubmit,
  initialData = {
    name: "",
    email: "",
    phone: "",
    city: "",
  },
  isEditMode = false,
}) => {
  const [formValues, setFormValues] = useState(initialData);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const { data: roles = [] } =
    useFetchEntity<{ id: string; name: string }[]>("role");

  useEffect(() => {
    setFormValues(initialData);
    setImageFile(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [JSON.stringify(initialData)]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("name", formValues.name);
    formData.append("email", formValues.email);
    formData.append("phone", formValues.phone);
    formData.append("city", formValues.city);

    if (formValues.password) {
      formData.append("password", formValues.password);
    }

    if (formValues.roleId) {
      formData.append("roleId", formValues.roleId);
    }

    if (imageFile) {
      formData.append("image", imageFile);
    } else if (isEditMode && typeof formValues.image === "string") {
      formData.append("existingImage", formValues.image);
    }

    onSubmit(formData);
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit User" : "Create User"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              value={formValues.name}
              onChange={handleChange}
              placeholder="Enter name"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formValues.email}
              onChange={handleChange}
              placeholder="Enter email"
              required
            />
          </div>
          {!isEditMode && (
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                name="password"
                type="password"
                value={formValues.password || ""}
                onChange={handleChange}
                placeholder="Enter password"
                required
              />
            </div>
          )}
          <div className="space-y-2">
            <Label htmlFor="phone">Phone</Label>
            <Input
              id="phone"
              name="phone"
              value={formValues.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City</Label>
            <Input
              id="city"
              name="city"
              value={formValues.city}
              onChange={handleChange}
              placeholder="Enter city"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="image">Image</Label>
            <Input
              id="image"
              name="image"
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
            />
            {isEditMode &&
              typeof formValues.image === "string" &&
              !imageFile && (
                <p className="text-sm text-muted-foreground">
                  Current image will be kept
                </p>
              )}
          </div>
          <div className="space-y-2">
            <Label htmlFor="roleId">Role</Label>
            <MultiSelect
              options={roles.map((role) => ({
                label: role.name,
                value: role.id,
              }))}
              value={formValues.roleId ? [formValues.roleId] : []}
              onChange={(selected: string[]) =>
                setFormValues((prev) => ({
                  ...prev,
                  roleId: selected[0] || "",
                }))
              }
            />
          </div>
          <div className="flex justify-end gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit">
              {isEditMode ? "Update User" : "Create User"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default UserFormModal;
