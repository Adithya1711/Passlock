
"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { app_name } from "@/config";
import { CreateVaultDialog } from "@/components/create-vault-dialog";
import { ImportVaultDialog } from "@/components/import-vault-dialog";
import { useVault } from "@/context/vault-context";
import Link from "next/link";

export default function Home() {
  const { clearVault } = useVault();

  // Clear the vault data when the user lands on the home page.
  useEffect(() => {
    clearVault();
  }, [clearVault]);

  return (
    <main className="relative flex items-center justify-center min-h-svh bg-background p-4">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">{app_name}</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" className="w-full">Create New Vault</Button>
            </DialogTrigger>
            <CreateVaultDialog />
          </Dialog>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="lg" variant="outline" className="w-full">Import Existing Vault</Button>
            </DialogTrigger>
            <ImportVaultDialog />
          </Dialog>
          <div className="text-center">
            <Button asChild variant="link" className="text-muted-foreground">
                <Link href="/tutorial">View Tutorial</Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </main>
  );
}
