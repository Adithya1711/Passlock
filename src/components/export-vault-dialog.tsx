
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useState } from "react";
import { Loader2 } from "lucide-react";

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
import { encryptData } from "@/lib/crypto";

const formSchema = z.object({
  masterPassword: z
    .string()
    .min(1, { message: "Master password is required." }),
});

interface ExportVaultDialogProps {
  setOpen: (open: boolean) => void;
}

export function ExportVaultDialog({ setOpen }: ExportVaultDialogProps) {
  const { toast } = useToast();
  const { vaultData, vaultName } = useVault();
  const [isExporting, setIsExporting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      masterPassword: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    if (!vaultData || !vaultName) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "No vault data found to export.",
      });
      return;
    }

    setIsExporting(true);

    try {
      const dataToEncrypt = { vaultName, ...vaultData };
      const plaintext = JSON.stringify(dataToEncrypt);
      
      const { ciphertext, salt, iv } = await encryptData(plaintext, values.masterPassword);

      const exportObject = {
        encryptedVault: ciphertext,
        salt,
        iv,
      };

      const vaultContent = JSON.stringify(exportObject, null, 2);
      const blob = new Blob([vaultContent], { type: "application/json" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = `${vaultName.replace(/\s+/g, '_')}_pass.vault`;
      document.body.appendChild(a);
a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast({
        title: "Export Successful",
        description: "Your encrypted vault has been downloaded.",
      });
      form.reset();
      setOpen(false);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Export Failed",
        description: "Could not encrypt and export your vault. Please try again.",
      });
    } finally {
      setIsExporting(false);
    }
  }

  return (
    <DialogContent>
      <DialogHeader>
        <DialogTitle>Confirm Export</DialogTitle>
        <DialogDescription>
          Enter your master password to encrypt and export your vault. This password will be required to import it again.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
          <FormField
            control={form.control}
            name="masterPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Master Password</FormLabel>
                <FormControl>
                  <Input type="password" placeholder="••••••••" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <DialogFooter>
            <Button type="button" variant="outline" disabled={isExporting} onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={isExporting}>
              {isExporting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Exporting...
                </>
              ) : (
                "Confirm & Export"
              )}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
