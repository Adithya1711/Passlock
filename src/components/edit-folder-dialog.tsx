
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState, useEffect } from "react";

import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { useVault, type Folder } from "@/context/vault-context";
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

interface EditFolderDialogProps {
    folder: Folder;
    setOpen: (open: boolean) => void;
}

const formSchema = z.object({
  folderName: z.string()
    .min(1, { message: "Folder name is required." })
    .refine(val => val.trim().length > 0, { message: "Folder name cannot be only spaces."}),
});

export function EditFolderDialog({ folder, setOpen }: EditFolderDialogProps) {
  const { toast } = useToast();
  const { vaultData, renameFolder, mergeAndRemoveFolder } = useVault();
  const [mergeTarget, setMergeTarget] = useState<Folder | null>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      folderName: folder.name,
    },
  });

  useEffect(() => {
    form.reset({ folderName: folder.name });
  }, [folder, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    const finalName = values.folderName.trim();
    
    if (finalName.toLowerCase() === folder.name.toLowerCase()) {
        setOpen(false);
        return;
    }

    const existingFolder = vaultData?.folders.find(
      (f) => f.name.trim().toLowerCase() === finalName.toLowerCase() && f.id !== folder.id
    );

    if (existingFolder) {
      setMergeTarget(existingFolder);
    } else {
      renameFolder(folder.id, finalName);
      toast({
        title: "Folder Renamed!",
        description: `The folder has been renamed to "${finalName}".`,
      });
      setOpen(false);
    }
  }

  function handleMerge() {
    if (!mergeTarget) return;
    
    mergeAndRemoveFolder(folder.id, mergeTarget.id);

    toast({
        title: "Folders Merged",
        description: `Secrets from "${folder.name}" were moved to "${mergeTarget.name}".`
    });

    setMergeTarget(null);
    setOpen(false);
  }

  return (
    <>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Rename Folder</DialogTitle>
          <DialogDescription>
            Choose a new name for the folder "{folder.name}".
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
              control={form.control}
              name="folderName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Folder Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
              <Button type="submit">Save Changes</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
      
      <AlertDialog open={!!mergeTarget} onOpenChange={(isOpen) => !isOpen && setMergeTarget(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Folder already exists</AlertDialogTitle>
            <AlertDialogDescription>
              A folder named "{mergeTarget?.name}" already exists. Would you like to move all secrets from "{folder.name}" into it? The old folder will be deleted.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setMergeTarget(null)}>Choose Different Name</AlertDialogCancel>
            <AlertDialogAction onClick={handleMerge}>Merge Folders</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
