
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useVault, type Secret } from "@/context/vault-context";
import { useEffect } from "react";

const formSchema = z.object({
  notes: z.string().optional(),
});

interface EditNotesDialogProps {
    secret: Secret;
    setOpen: (open: boolean) => void;
}

export function EditNotesDialog({ secret, setOpen }: EditNotesDialogProps) {
  const { toast } = useToast();
  const { updateSecret } = useVault();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      notes: secret.notes_encrypted || "",
    },
  });

  useEffect(() => {
    form.reset({
        notes: secret.notes_encrypted || ""
    })
  }, [secret, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    updateSecret(secret.id, {
        notes_encrypted: values.notes || null,
    });

    toast({
      title: "Notes Updated!",
      description: `The notes for ${secret.accountName} have been updated.`,
    });
    setOpen(false);
  }

  return (
    <DialogContent className="sm:max-w-md">
        <DialogHeader>
            <DialogTitle>Edit Notes for {secret.accountName}</DialogTitle>
            <DialogDescription>
            Add, edit, or remove your notes below.
            </DialogDescription>
        </DialogHeader>
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
            <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                <FormItem>
                    <FormLabel>Notes</FormLabel>
                    <FormControl>
                    <Textarea
                        placeholder="Enter any additional notes here..."
                        className="resize-none"
                        rows={8}
                        {...field}
                    />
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
  );
}
