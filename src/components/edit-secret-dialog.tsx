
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
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useVault, type Secret } from "@/context/vault-context";

const formSchema = z.object({
  accountName: z.string().min(1, { message: "Account name is required." }),
  password: z.string().min(1, { message: "Password is required." }),
  notes: z.string().optional(),
});

interface EditSecretDialogProps {
    secret: Secret;
    setOpen: (open: boolean) => void;
}

export function EditSecretDialog({ secret, setOpen }: EditSecretDialogProps) {
  const { toast } = useToast();
  const { updateSecret } = useVault();
  const [showNotes, setShowNotes] = useState(!!secret.notes_encrypted);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountName: secret.accountName,
      password: secret.password_encrypted,
      notes: secret.notes_encrypted || "",
    },
  });

  useEffect(() => {
    setShowNotes(!!secret.notes_encrypted);
    form.reset({
        accountName: secret.accountName,
        password: secret.password_encrypted,
        notes: secret.notes_encrypted || "",
    });
  }, [secret, form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    updateSecret(secret.id, {
        accountName: values.accountName,
        password_encrypted: values.password,
        notes_encrypted: values.notes || null,
    });

    toast({
      title: "Secret Updated!",
      description: `The secret for ${values.accountName} has been updated.`,
    });
    setOpen(false);
  }

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Edit Secret</DialogTitle>
        <DialogDescription>
          Update the details for this secret.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
          <FormField
            control={form.control}
            name="accountName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Account Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Google (me@example.com)" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex items-center space-x-2">
            <Switch id="notes-switch-edit" checked={showNotes} onCheckedChange={setShowNotes} />
            <Label htmlFor="notes-switch-edit">Edit Notes</Label>
          </div>
          {showNotes && (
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
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          )}
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit">Save Changes</Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
