
"use client"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Folder as FolderIcon, MoreVertical, Pencil, Trash2, Library, PackageOpen } from "lucide-react";
import type { Folder } from "@/context/vault-context";
import { cn } from "@/lib/utils";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Dialog } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { useVault } from "@/context/vault-context";
import { EditFolderDialog } from "./edit-folder-dialog";

interface FolderCardProps {
  folder: Folder;
  onNavigate: () => void;
}

export function FolderCard({ folder, onNavigate }: FolderCardProps) {
  const secretCount = folder.secrets.length;
  const { toast } = useToast();
  const { removeFolder, deleteFolder } = useVault();

  const [isRenameOpen, setIsRenameOpen] = useState(false);
  const [isRemoveOpen, setIsRemoveOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const handleRemove = () => {
    removeFolder(folder.id);
    toast({
        title: "Folder Removed",
        description: `"${folder.name}" was removed and its secrets were moved to Home.`
    });
  }
  
  const handleDelete = () => {
    deleteFolder(folder.id);
    toast({
        title: "Folder Deleted",
        variant: "destructive",
        description: `"${folder.name}" and all its secrets have been permanently deleted.`
    });
  }

  return (
    <>
      <Card
        onClick={onNavigate}
        className="hover:shadow-md transition-all cursor-pointer group"
      >
        <CardHeader className="flex flex-row items-start justify-between">
            <div className="flex items-center gap-4 flex-1 overflow-hidden">
                <FolderIcon className="h-8 w-8 text-primary" />
                <div className="flex-1 overflow-hidden">
                    <CardTitle className="text-lg truncate" title={folder.name}>
                    {folder.name}
                    </CardTitle>
                    <p className="text-sm text-muted-foreground">
                    {secretCount} {secretCount === 1 ? "secret" : "secrets"}
                    </p>
                </div>
            </div>
            <div onClick={handleActionClick} className="flex-shrink-0">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity">
                            <MoreVertical className="h-4 w-4" />
                            <span className="sr-only">Folder options</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        <DropdownMenuItem onSelect={() => setIsRenameOpen(true)}>
                            <Pencil className="mr-2 h-4 w-4" />
                            <span>Rename</span>
                        </DropdownMenuItem>
                        <DropdownMenuItem onSelect={() => setIsRemoveOpen(true)}>
                            <PackageOpen className="mr-2 h-4 w-4" />
                            <span>Remove & Keep Secrets</span>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem
                            onSelect={() => setIsDeleteOpen(true)}
                            className="text-destructive hover:!text-destructive focus:text-destructive focus:bg-destructive/10"
                        >
                            <Trash2 className="mr-2 h-4 w-4" />
                            <span>Delete Permanently</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </CardHeader>
      </Card>
      
      <Dialog open={isRenameOpen} onOpenChange={setIsRenameOpen}>
        <EditFolderDialog folder={folder} setOpen={setIsRenameOpen} />
      </Dialog>
      
      <AlertDialog open={isRemoveOpen} onOpenChange={setIsRemoveOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Remove "{folder.name}"?</AlertDialogTitle>
            <AlertDialogDescription>
              This will move all {secretCount} {secretCount === 1 ? "secret" : "secrets"} inside this folder to your Home (root) and then delete the folder. Are you sure?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleRemove}>Confirm</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the folder "{folder.name}" and all {secretCount} {secretCount === 1 ? "secret" : "secrets"} it contains.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDelete}
              className={buttonVariants({ variant: "destructive" })}
            >
              Delete Permanently
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
