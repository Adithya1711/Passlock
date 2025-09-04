
"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Eye, EyeOff, FileText, MoreVertical, Pencil, Trash2, Move } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Dialog } from "@/components/ui/dialog";
import { useVault, type Secret, type Folder } from "@/context/vault-context";
import { EditSecretDialog } from "./edit-secret-dialog";
import { EditNotesDialog } from "./edit-notes-dialog";
import { MoveSecretDialog } from "./move-secret-dialog";

interface SecretCardProps {
  secret: Secret;
  passwordDecrypted: string;
  allFolders: Folder[];
  currentFolderId: string;
}

export function SecretCard({ secret, passwordDecrypted, allFolders, currentFolderId }: SecretCardProps) {
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [isNotesDialogOpen, setIsNotesDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isMoveDialogOpen, setIsMoveDialogOpen] = useState(false);
  const { toast } = useToast();
  const { deleteSecret } = useVault();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard!",
    });
  };

  const hasFolders = allFolders.length > 0;
  const isAtRoot = currentFolderId === 'root';
  // The "Move" option should be available if there are folders to move to,
  // or if the secret is currently in a folder (allowing it to be moved out).
  const canMove = hasFolders || !isAtRoot;


  return (
    <div>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-lg truncate" title={secret.accountName}>{secret.accountName}</CardTitle>
          <div className="flex items-center gap-1 flex-shrink-0">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" onClick={() => setPasswordVisible(!passwordVisible)}>
                    {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{passwordVisible ? "Hide" : "Show"} password</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                  <MoreVertical className="h-4 w-4" />
                  <span className="sr-only">More actions</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setIsEditDialogOpen(true)}>
                  <Pencil className="mr-2 h-4 w-4" />
                  <span>Edit</span>
                </DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setIsNotesDialogOpen(true)}>
                  <FileText className="mr-2 h-4 w-4" />
                  <span>Notes</span>
                </DropdownMenuItem>
                
                {canMove && (
                  <DropdownMenuItem onSelect={() => setIsMoveDialogOpen(true)}>
                    <Move className="mr-2 h-4 w-4" />
                    <span>Move</span>
                  </DropdownMenuItem>
                )}
                
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onSelect={() => setIsDeleteDialogOpen(true)}
                  className="text-destructive hover:!text-destructive focus:text-destructive focus:bg-destructive/10"
                >
                  <Trash2 className="mr-2 h-4 w-4" />
                  <span>Delete</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </CardHeader>
        <CardContent>
          <div 
            className="flex items-center cursor-pointer"
            onClick={() => copyToClipboard(passwordDecrypted)}
          >
            <p className="font-mono text-sm flex-1 tracking-wider break-all">
              {passwordVisible ? passwordDecrypted : "•••••••"}
            </p>
          </div>
        </CardContent>
      </Card>
      
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <EditSecretDialog secret={secret} setOpen={setIsEditDialogOpen} />
      </Dialog>
      
      <Dialog open={isNotesDialogOpen} onOpenChange={setIsNotesDialogOpen}>
        <EditNotesDialog secret={secret} setOpen={setIsNotesDialogOpen} />
      </Dialog>
      
      <Dialog open={isMoveDialogOpen} onOpenChange={setIsMoveDialogOpen}>
        <MoveSecretDialog 
          secret={secret}
          allFolders={allFolders}
          currentFolderId={currentFolderId}
          setOpen={setIsMoveDialogOpen}
        />
      </Dialog>
          
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the secret for{' '}
              <span className="font-semibold">{secret.accountName}</span>.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => {
                deleteSecret(secret.id)
                toast({
                  title: "Secret Deleted",
                  description: `The secret for ${secret.accountName} has been deleted.`,
                })
              }} 
              className={buttonVariants({ variant: "destructive" })}
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
