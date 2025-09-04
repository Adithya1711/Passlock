
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2 } from "lucide-react";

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
import { useVault, type VaultData, type Folder } from "@/context/vault-context";
import { decryptData } from "@/lib/crypto";

const formSchema = z.object({
  vaultFile: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, "Vault file is required."),
  masterPassword: z
    .string()
    .min(1, { message: "Master password is required." }),
});

interface ImportedVaultFile {
  encryptedVault: string;
  salt: string;
  iv: string;
}

interface DecryptedVault extends VaultData {
  vaultName: string;
}

// Type for the old, flat data structure for migration purposes
interface OldStructureVault {
  vaultName: string;
  secrets: Array<{ folderId?: string | null } & VaultData['secrets'][0]>;
  folders: Array<{ id: string, name: string }>;
  salt: string;
  iv: string;
}

export function ImportVaultDialog() {
  const router = useRouter();
  const { toast } = useToast();
  const { setVaultName, setMasterPassword, setVaultData } = useVault();
  const [isImporting, setIsImporting] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      vaultFile: undefined,
      masterPassword: "",
    },
  });

  const fileRef = form.register("vaultFile");
  
  const migrateVaultData = (oldData: OldStructureVault): DecryptedVault => {
    const newFolders: Folder[] = oldData.folders.map(f => ({ ...f, secrets: [] }));
    const rootSecrets: VaultData['secrets'] = [];

    oldData.secrets.forEach(secret => {
      const { folderId, ...restOfSecret } = secret;
      const targetFolder = folderId ? newFolders.find(f => f.id === folderId) : null;
      if (targetFolder) {
        targetFolder.secrets.push(restOfSecret);
      } else {
        rootSecrets.push(restOfSecret);
      }
    });

    return {
        vaultName: oldData.vaultName,
        secrets: rootSecrets,
        folders: newFolders,
        salt: oldData.salt,
        iv: oldData.iv,
    };
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    const file = values.vaultFile[0];
    if (!file) return;

    setIsImporting(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const fileContent = e.target?.result as string;
        const importedFile: ImportedVaultFile = JSON.parse(fileContent);

        if (!importedFile.encryptedVault || !importedFile.salt || !importedFile.iv) {
          throw new Error("Invalid vault file format.");
        }

        const decryptedJson = await decryptData(
          importedFile.encryptedVault,
          values.masterPassword,
          importedFile.salt,
          importedFile.iv
        );
        
        let importedData: DecryptedVault = JSON.parse(decryptedJson);

        // Check for old structure and migrate if necessary
        const isOldStructure = importedData.secrets?.some(s => 'folderId' in s);
        if(isOldStructure) {
            importedData = migrateVaultData(importedData as unknown as OldStructureVault);
        }

        // Ensure folders array exists, with nested secrets array for each
        if (!importedData.folders) importedData.folders = [];
        importedData.folders.forEach(f => {
          if (!f.secrets) f.secrets = [];
        });
        if(!importedData.secrets) importedData.secrets = [];

        const { vaultName, ...vaultData } = importedData;
        setVaultName(vaultName);
        setMasterPassword(values.masterPassword);
        setVaultData(vaultData);

        toast({
          title: "Import Successful!",
          description: "Your vault has been securely imported.",
        });

        router.push("/vault");

      } catch (error) {
        console.error("Import failed:", error);
        toast({
          variant: "destructive",
          title: "Import Failed",
          description: "Invalid password or corrupted vault file. Please check and try again.",
        });
      } finally {
        setIsImporting(false);
      }
    };
    reader.onerror = () => {
        toast({
            variant: "destructive",
            title: "File Error",
            description: "Could not read the selected file.",
        });
        setIsImporting(false);
    };
    reader.readAsText(file);
  }

  return (
    <DialogContent className="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Import Existing Vault</DialogTitle>
        <DialogDescription>
          Select your vault file and enter your master password to unlock it.
        </DialogDescription>
      </DialogHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
          <FormField
            control={form.control}
            name="vaultFile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Vault File</FormLabel>
                <FormControl>
                  <Input type="file" accept=".json,.vault" {...fileRef} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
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
             <DialogClose asChild>
              <Button type="button" variant="outline" disabled={isImporting}>Cancel</Button>
            </DialogClose>
            <Button type="submit" disabled={isImporting}>
                {isImporting ? (
                    <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Importing...
                    </>
                ) : (
                    "Import Vault"
                )}
            </Button>
          </DialogFooter>
        </form>
      </Form>
    </DialogContent>
  );
}
