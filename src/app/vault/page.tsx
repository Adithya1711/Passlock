
'use client';

import { Button } from "@/components/ui/button";
import { app_name } from "@/config";
import { SecretCard } from "@/components/secret-card";
import { useVault, type Secret, type Folder } from "@/context/vault-context";
import { useEffect, useState, useMemo, useCallback } from "react";
import { Dialog, DialogTrigger } from "@/components/ui/dialog";
import { AddSecretDialog } from "@/components/add-secret-dialog";
import { useRouter } from "next/navigation";
import { FolderPlus, PlusCircle, Home, ChevronRight, Loader2, Download } from "lucide-react";
import Link from "next/link";
import { AddFolderDialog } from "@/components/add-folder-dialog";
import { FolderCard } from "@/components/folder-card";
import { cn } from "@/lib/utils";
import { ExportVaultDialog } from "@/components/export-vault-dialog";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { ThemeToggle } from "@/components/theme-toggle";


export default function VaultPage() {
  const { vaultData, vaultName } = useVault();
  const router = useRouter();
  
  const [isAddSecretOpen, setIsAddSecretOpen] = useState(false);
  const [isAddFolderOpen, setIsAddFolderOpen] = useState(false);
  const [isExportOpen, setIsExportOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState<Array<{ id: string; name: string }>>([{ id: 'root', name: 'Home' }]);
  
  const currentFolderId = useMemo(() => currentPath[currentPath.length - 1].id, [currentPath]);

  useEffect(() => {
    if (vaultData) return;
    const redirectTimer = setTimeout(() => {
      // Check again in case it was loading
      if (!document.hidden && !vaultData) {
          router.replace("/");
      }
    }, 500);
    return () => clearTimeout(redirectTimer);
  }, [vaultData, router]);

  const handleNavigateToFolder = (folder: Folder) => {
    setCurrentPath(prev => [...prev, { id: folder.id, name: folder.name }]);
  };

  const handleNavigateToPath = useCallback((index: number) => {
    setCurrentPath(prev => prev.slice(0, index + 1));
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Prevent navigation when typing in an input field or textarea.
      const target = event.target as HTMLElement;
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName) || target.isContentEditable) {
        return;
      }
      
      // Navigate up one level if Backspace is pressed and we are not at the root.
      if (event.key === 'Backspace' && currentPath.length > 1) {
        event.preventDefault();
        handleNavigateToPath(currentPath.length - 2);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentPath, handleNavigateToPath]);

  const { itemsToShow, hasContent } = useMemo(() => {
    if (!vaultData) return { itemsToShow: { folders: [], secrets: [] }, hasContent: false };

    const folder = currentFolderId === 'root' ? null : vaultData.folders.find(f => f.id === currentFolderId);
    
    const items = {
        folders: currentFolderId === 'root' ? vaultData.folders : [],
        secrets: folder ? folder.secrets : (currentFolderId === 'root' ? vaultData.secrets : [])
    };

    return {
        itemsToShow: items,
        hasContent: items.folders.length > 0 || items.secrets.length > 0
    };
  }, [vaultData, currentFolderId]);


  if (!vaultData) {
    return (
      <div className="flex min-h-svh flex-1 items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 text-center p-4">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          <div className="flex flex-col gap-1">
            <h3 className="text-2xl font-bold tracking-tight">Verifying session...</h3>
            <p className="text-sm text-muted-foreground">Please wait while we securely load your session.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex min-h-svh w-full flex-col bg-muted/40">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-6">
            <h1 className="text-xl font-semibold">{vaultName || app_name}</h1>
            <div className="ml-auto flex items-center gap-2">
              {currentFolderId === 'root' && (
                <Dialog open={isAddFolderOpen} onOpenChange={setIsAddFolderOpen}>
                    <Button size="sm" variant="outline" className="h-8 gap-1" onClick={() => setIsAddFolderOpen(true)}>
                      <FolderPlus className="h-3.5 w-3.5" />
                      <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Add Folder
                      </span>
                    </Button>
                    <AddFolderDialog setOpen={setIsAddFolderOpen} />
                </Dialog>
              )}

              <Dialog open={isAddSecretOpen} onOpenChange={setIsAddSecretOpen}>
                  <Button size="sm" className="h-8 gap-1" onClick={() => setIsAddSecretOpen(true)}>
                    <PlusCircle className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                      Add Secret
                    </span>
                  </Button>
                  <AddSecretDialog setOpen={setIsAddSecretOpen} folderId={currentFolderId} />
              </Dialog>

              <ThemeToggle />
            </div>
        </header>

        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
            <div className="flex items-center gap-2 border-b bg-background/95 p-4 backdrop-blur-sm">
                <div className="flex items-center gap-2 flex-1">
                    {currentPath.map((part, index) => (
                        <div key={part.id} className="flex items-center gap-2">
                            {index > 0 && <ChevronRight className="h-4 w-4 text-muted-foreground" />}
                            <button
                                onClick={() => handleNavigateToPath(index)}
                                className={cn(
                                    "text-sm font-medium rounded-md px-2 py-1 flex items-center gap-1.5",
                                    index === currentPath.length - 1 
                                        ? "text-foreground"
                                        : "text-muted-foreground hover:text-foreground hover:bg-muted"
                                )}
                                disabled={index === currentPath.length - 1}
                            >
                                {part.name === 'Home' && <Home className="h-4 w-4" />}
                                {part.name !== 'Home' && part.name}
                            </button>
                        </div>
                    ))}
                </div>
                <div className="ml-auto">
                    <Dialog open={isExportOpen} onOpenChange={setIsExportOpen}>
                        <TooltipProvider>
                        <Tooltip>
                            <TooltipTrigger asChild>
                                <DialogTrigger asChild>
                                    <Button variant="ghost" size="icon" className="h-8 w-8">
                                        <Download className="h-4 w-4" />
                                    </Button>
                                </DialogTrigger>
                            </TooltipTrigger>
                            <TooltipContent side="bottom">
                                <p>Export Vault</p>
                            </TooltipContent>
                        </Tooltip>
                        </TooltipProvider>
                        <ExportVaultDialog setOpen={setIsExportOpen} />
                    </Dialog>
                </div>
            </div>
            
            <main className="flex-1 relative overflow-y-auto p-4 md:p-6 lg:p-8">
              {!hasContent ? (
                  <div className="text-center text-muted-foreground mt-24">
                      <h2 className="text-2xl font-semibold">
                          {currentFolderId === 'root' ? 'Your vault is empty' : 'This folder is empty'}
                      </h2>
                      <p className="mt-2">
                          {currentFolderId === 'root' 
                              ? 'Click "Add Secret" or "Add Folder" to get started.' 
                              : 'Click "Add Secret" to add a new secret to this folder.'
                          }
                      </p>
                  </div>
              ) : (
                  <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                      {itemsToShow.folders.map((folder) => (
                          <FolderCard 
                              key={folder.id} 
                              folder={folder} 
                              onNavigate={() => handleNavigateToFolder(folder)}
                          />
                      ))}
                      {itemsToShow.secrets.map((secret) => (
                          <SecretCard 
                              key={secret.id} 
                              secret={secret}
                              passwordDecrypted={secret.password_encrypted}
                              allFolders={vaultData.folders}
                              currentFolderId={currentFolderId}
                          />
                      ))}
                  </div>
              )}
            </main>
        </div>
      </div>
    </>
  );
}
