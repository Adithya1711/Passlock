
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useMemo } from "react";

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
import { useVault } from "@/context/vault-context";

interface AddFolderDialogProps {
    setOpen: (open: boolean) => void;
}

export function AddFolderDialog({ setOpen }: AddFolderDialogProps) {
  const { toast } = useToast();
  const { vaultData, addFolder } = useVault();

  const formSchema = useMemo(() => {
    const existingFolderNames = vaultData?.folders.map(f => f.name.trim().toLowerCase()) || [];
    return z.object({
      folderName: z.string()
        .min(1, { message: "Folder name is required." })
        .refine(val => val.trim().length > 0, { message: "Folder name cannot be only spaces."})
        .refine(
          (val) => !existingFolderNames.includes(val.trim().toLowerCase()),
          { message: "A folder with this name already exists." }
        ),
    });
  }, [vaultData?.folders]);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      folderName: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    const finalName = values.folderName.trim();
    addFolder(finalName);

    toast({
      title: "Folder Added!",
      description: `The folder "${finalName}" has been created.`,
    });
    form.reset();
    setOpen(false);
  }

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Add New Folder</DialogTitle>
        <DialogDescription>
          Choose a name for your new folder.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
          <FormField
            control={form.control}
            name="folderName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Folder Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Social Media" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Create Folder</Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
