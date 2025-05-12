import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import useUpdateEntityById from "@/hooks/useUpdateEntityById";
import { Loader2 } from "lucide-react";

type PermissionPayload = {
  action: string;
  subject: string;
};

type UpdatePermissionModalProps = {
  permission: { id: string; action: string; subject: string } | null;
  onClose: () => void;
};

export function UpdatePermissionModal({
  permission,

  onClose,
}: UpdatePermissionModalProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState<PermissionPayload>({
    action: "",
    subject: "",
  });

  const { mutateAsync: updatePermission } =
    useUpdateEntityById<PermissionPayload>("permission");

  useEffect(() => {
    if (permission) {
      setFormData({
        action: permission.action,
        subject: permission.subject,
      });
    }
  }, [permission]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!permission) return;

    setIsLoading(true);
    updatePermission({ id: permission.id, formData }).then(() => {
      setIsLoading(false);
      onClose();
    });
  };

  return (
    <Dialog open={!!permission} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Update Permission</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="action" className="text-right">
              Action
            </Label>
            <Input
              id="action"
              name="action"
              value={formData.action}
              onChange={handleChange}
              placeholder="e.g., create, read, update, delete"
              className="col-span-3"
              required
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="subject" className="text-right">
              Subject
            </Label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="e.g., user, post, product"
              className="col-span-3"
              required
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? "Updating..." : "Update"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
