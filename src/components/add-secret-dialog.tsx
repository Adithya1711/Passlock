
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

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
import { useVault } from "@/context/vault-context";

const formSchema = z.object({
  accountName: z.string().min(1, { message: "Account name is required." }),
  password: z.string().min(1, { message: "Password is required." }),
  notes: z.string().optional(),
});

interface AddSecretDialogProps {
    setOpen: (open: boolean) => void;
    folderId: string | null;
}

export function AddSecretDialog({ setOpen, folderId }: AddSecretDialogProps) {
  const { toast } = useToast();
  const { addSecret } = useVault();
  const [showNotes, setShowNotes] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      accountName: "",
      password: "",
      notes: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    addSecret({
        accountName: values.accountName,
        password_encrypted: values.password,
        notes_encrypted: values.notes || null,
    }, folderId);

    toast({
      title: "Secret Added!",
      description: `The secret for ${values.accountName} has been added.`,
    });
    form.reset();
    setShowNotes(false);
    setOpen(false);
  }

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Add New Secret</DialogTitle>
        <DialogDescription>
          Enter the details for the new secret you want to store.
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
                <div className="relative">
                  <FormControl>
                    <Input 
                      type={passwordVisible ? "text" : "password"} 
                      placeholder="••••••••" 
                      {...field} 
                      className="pr-10"
                    />
                  </FormControl>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute inset-y-0 right-0 h-full px-3"
                    onClick={() => setPasswordVisible(!passwordVisible)}
                  >
                    {passwordVisible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    <span className="sr-only">{passwordVisible ? "Hide" : "Show"} password</span>
                  </Button>
                </div>
                <FormMessage />
              </FormItem>
            )}
          />
          <div className="flex items-center space-x-2">
            <Switch id="notes-switch" checked={showNotes} onCheckedChange={setShowNotes} />
            <Label htmlFor="notes-switch">Add Notes</Label>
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
            <Button type="submit">Save Secret</Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
