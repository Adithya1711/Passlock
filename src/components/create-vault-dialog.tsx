
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import {
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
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

const formSchema = z.object({
  vaultName: z.string().min(1, { message: "Vault name is required." }),
});

export function CreateVaultDialog() {
  const router = useRouter();
  const { toast } = useToast();
  const { setVaultName, setMasterPassword, setVaultData } = useVault();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      vaultName: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    setVaultName(values.vaultName);
    setMasterPassword(null);
    setVaultData({
      secrets: [],
      folders: [],
      salt: 'placeholder-salt', 
      iv: 'placeholder-iv',
    });

    toast({
      title: "Vault Created!",
      description: "Your new vault has been created successfully.",
    });
    router.push("/vault");
  }

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Create New Vault</DialogTitle>
        <DialogDescription>
          Choose a name for your vault. You will be asked for a master password when you export it.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
          <FormField
            control={form.control}
            name="vaultName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vault Name</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., Personal Vault" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Create Vault</Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
