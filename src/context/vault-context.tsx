
"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { produce } from 'immer';

export interface Secret {
  id: string;
  accountName: string;
  password_encrypted: string;
  notes_encrypted: string | null;
}

export interface Folder {
  id:string;
  name: string;
  secrets: Secret[];
}

export interface VaultData {
  secrets: Secret[]; // For unassigned secrets
  folders: Folder[];
  salt: string;
  iv: string;
}

// Omit 'id' when creating a new secret, as it will be generated.
type NewSecretPayload = Omit<Secret, 'id'>;

interface VaultContextType {
  vaultName: string | null;
  setVaultName: (name: string | null) => void;
  masterPassword: string | null;
  setMasterPassword: (password: string | null) => void;
  vaultData: VaultData | null;
  setVaultData: (data: VaultData | null) => void;
  addSecret: (secret: NewSecretPayload, folderId: string | null) => void;
  updateSecret: (secretId: string, updatedSecretData: Partial<Omit<Secret, 'id'>>) => void;
  deleteSecret: (secretId: string) => void;
  addFolder: (folderName: string) => string; // Returns the new folder's ID
  renameFolder: (folderId: string, newName: string) => void;
  removeFolder: (folderId: string) => void;
  deleteFolder: (folderId: string) => void;
  moveSecret: (secretId: string, targetFolderId: string | null) => void;
  mergeAndRemoveFolder: (sourceFolderId: string, destinationFolderId: string) => void;
  clearVault: () => void;
}

const VaultContext = createContext<VaultContextType | undefined>(undefined);

export const VaultProvider = ({ children }: { children: ReactNode }) => {
  const [vaultName, setVaultName] = useState<string | null>(null);
  const [masterPassword, setMasterPassword] = useState<string | null>(null);
  const [vaultData, setVaultData] = useState<VaultData | null>(null);

  const addSecret = useCallback((newSecretPayload: NewSecretPayload, folderId: string | null) => {
    setVaultData(produce(draft => {
      if (!draft) return;
      
      const newSecret: Secret = {
        ...newSecretPayload,
        id: Date.now().toString(),
      };

      if (folderId && folderId !== 'root') {
        const folder = draft.folders.find(f => f.id === folderId);
        if (folder) {
          folder.secrets.push(newSecret);
        }
      } else {
        draft.secrets.push(newSecret);
      }
    }));
  }, []);

  const updateSecret = useCallback((secretId: string, updatedData: Partial<Omit<Secret, 'id'>>) => {
      setVaultData(produce(draft => {
          if (!draft) return;

          // Search in root secrets
          let secret = draft.secrets.find(s => s.id === secretId);
          if (secret) {
              Object.assign(secret, updatedData);
              return;
          }

          // Search in folders
          for (const folder of draft.folders) {
              secret = folder.secrets.find(s => s.id === secretId);
              if (secret) {
                  Object.assign(secret, updatedData);
                  return;
              }
          }
      }));
  }, []);
  
  const deleteSecret = useCallback((secretId: string) => {
    setVaultData(produce(draft => {
      if (!draft) return;

      // Try to remove from root secrets
      const initialLength = draft.secrets.length;
      draft.secrets = draft.secrets.filter(s => s.id !== secretId);
      if (draft.secrets.length < initialLength) return; // Found and deleted

      // If not found, search in folders
      for (const folder of draft.folders) {
        const initialFolderLength = folder.secrets.length;
        folder.secrets = folder.secrets.filter(s => s.id !== secretId);
        if (folder.secrets.length < initialFolderLength) return; // Found and deleted
      }
    }));
  }, []);

  const addFolder = useCallback((folderName: string): string => {
    const newFolderId = Date.now().toString();
    setVaultData(produce(draft => {
      if (!draft) return;
      const newFolder: Folder = {
        id: newFolderId,
        name: folderName,
        secrets: [],
      };
      draft.folders.push(newFolder);
    }));
    return newFolderId;
  }, []);
  
  const renameFolder = useCallback((folderId: string, newName: string) => {
    setVaultData(produce(draft => {
        if (!draft) return;
        const folder = draft.folders.find(f => f.id === folderId);
        if (folder) {
            folder.name = newName;
        }
    }));
  }, []);

  const removeFolder = useCallback((folderId: string) => {
    setVaultData(produce(draft => {
        if (!draft) return;
        const folderIndex = draft.folders.findIndex(f => f.id === folderId);
        if (folderIndex > -1) {
            const folder = draft.folders[folderIndex];
            // Move secrets to root
            draft.secrets.push(...folder.secrets);
            // Remove folder
            draft.folders.splice(folderIndex, 1);
        }
    }));
  }, []);

  const deleteFolder = useCallback((folderId: string) => {
    setVaultData(produce(draft => {
        if (!draft) return;
        draft.folders = draft.folders.filter(f => f.id !== folderId);
    }));
  }, []);

  const moveSecret = useCallback((secretId: string, targetFolderId: string | null) => {
    setVaultData(produce(draft => {
        if (!draft) return;

        let draggedSecret: Secret | undefined;
        let source: 'root' | string = 'root'; // 'root' or folderId

        // 1. Find and remove the secret from its source
        // Check root secrets first
        const rootSecretIndex = draft.secrets.findIndex(s => s.id === secretId);
        if (rootSecretIndex > -1) {
            draggedSecret = draft.secrets[rootSecretIndex];
            draft.secrets.splice(rootSecretIndex, 1);
            source = 'root';
        } else {
            // Check in folders
            for (const folder of draft.folders) {
                const folderSecretIndex = folder.secrets.findIndex(s => s.id === secretId);
                if (folderSecretIndex > -1) {
                    draggedSecret = folder.secrets[folderSecretIndex];
                    folder.secrets.splice(folderSecretIndex, 1);
                    source = folder.id;
                    break;
                }
            }
        }

        if (!draggedSecret) {
            console.error("Dragged secret not found.");
            return; // Exit if secret wasn't found
        }
        
        // Prevent dropping in the same place
        if ((source === 'root' && targetFolderId === null) || source === targetFolderId) {
            // Re-add to source to cancel move
            if (source === 'root') {
                draft.secrets.push(draggedSecret);
            } else {
                const sourceFolder = draft.folders.find(f => f.id === source);
                sourceFolder?.secrets.push(draggedSecret);
            }
            return;
        }

        // 2. Add the secret to its new destination
        if (targetFolderId === null) { // Moving to root
            draft.secrets.push(draggedSecret);
        } else { // Moving to a folder
            const targetFolder = draft.folders.find(f => f.id === targetFolderId);
            if (targetFolder) {
                targetFolder.secrets.push(draggedSecret);
            } else {
                console.error("Target folder not found. Returning secret to source.");
                // Re-add to source if target is invalid
                if (source === 'root') {
                    draft.secrets.push(draggedSecret);
                } else {
                    const sourceFolder = draft.folders.find(f => f.id === source);
                    sourceFolder?.secrets.push(draggedSecret);
                }
            }
        }
    }));
  }, []);

  const mergeAndRemoveFolder = useCallback((sourceFolderId: string, destinationFolderId: string) => {
    setVaultData(produce(draft => {
        if (!draft) return;
        const sourceFolderIndex = draft.folders.findIndex(f => f.id === sourceFolderId);
        const destinationFolderIndex = draft.folders.findIndex(f => f.id === destinationFolderId);

        if (sourceFolderIndex === -1 || destinationFolderIndex === -1) return;

        const sourceFolder = draft.folders[sourceFolderIndex];
        const destinationFolder = draft.folders[destinationFolderIndex];

        // Move secrets
        destinationFolder.secrets.push(...sourceFolder.secrets);

        // Remove source folder
        draft.folders.splice(sourceFolderIndex, 1);
    }));
  }, []);


  const clearVault = useCallback(() => {
    setVaultName(null);
    setMasterPassword(null);
    setVaultData(null);
  }, []);

  const value = {
    vaultName,
    setVaultName,
    masterPassword,
    setMasterPassword,
    vaultData,
    setVaultData,
    addSecret,
    updateSecret,
    deleteSecret,
    addFolder,
    renameFolder,
    removeFolder,
    deleteFolder,
    moveSecret,
    mergeAndRemoveFolder,
    clearVault,
  };

  return <VaultContext.Provider value={value}>{children}</VaultContext.Provider>;
};

export const useVault = () => {
  const context = useContext(VaultContext);
  if (context === undefined) {
    throw new Error('useVault must be used within a VaultProvider');
  }
  return context;
};
