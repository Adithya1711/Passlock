
"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { useVault, type Secret, type Folder } from "@/context/vault-context";
import { ScrollArea } from "./ui/scroll-area";

interface MoveSecretDialogProps {
    secret: Secret;
    allFolders: Folder[];
    currentFolderId: string;
    setOpen: (open: boolean) => void;
}

// Validation schema to ensure at least one option is chosen
const formSchema = z.object({
  destination: z.string().optional(),
  newFolderName: z.string().optional(),
}).refine(
  (data) => {
    const newName = data.newFolderName?.trim();
    return data.destination || (newName && newName.length > 0);
  },
  {
    message: 'Please select a folder or enter a name for a new one.',
    path: ['destination'], // Assign error to the first field for display
  }
);


export function MoveSecretDialog({ secret, allFolders, currentFolderId, setOpen }: MoveSecretDialogProps) {
    const { toast } = useToast();
    const { moveSecret, addFolder } = useVault();

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            destination: "",
            newFolderName: ""
        },
    });

    const isAtRoot = currentFolderId === 'root';
    const availableFolders = allFolders.filter(f => f.id !== currentFolderId);

    function onSubmit(values: z.infer<typeof formSchema>) {
        const newFolderName = values.newFolderName?.trim();

        // Priority 1: A new folder name was entered
        if (newFolderName && newFolderName.length > 0) {
            const existingFolder = allFolders.find(f => f.name.trim().toLowerCase() === newFolderName.toLowerCase());
            
            if (existingFolder) {
                 // Move to existing folder if name matches
                moveSecret(secret.id, existingFolder.id);
                toast({ title: "Secret Moved", description: `Moved "${secret.accountName}" to folder "${existingFolder.name}".` });
            } else {
                // Create new folder and move
                const newFolderId = addFolder(newFolderName);
                moveSecret(secret.id, newFolderId);
                toast({ title: "Folder Created & Secret Moved", description: `Moved "${secret.accountName}" to new folder "${newFolderName}".` });
            }
        } 
        // Priority 2: An existing destination was selected
        else if (values.destination) {
            if (values.destination === 'root') {
                moveSecret(secret.id, null);
                toast({ title: "Secret Moved", description: `Moved "${secret.accountName}" to Home.` });
            } else {
                const targetFolder = allFolders.find(f => f.id === values.destination);
                if (targetFolder) {
                    moveSecret(secret.id, targetFolder.id);
                    toast({ title: "Secret Moved", description: `Moved "${secret.accountName}" to folder "${targetFolder.name}".` });
                }
            }
        }
        
        setOpen(false);
    }
    
    return (
        <DialogContent className="sm:max-w-md">
            <DialogHeader>
                <DialogTitle>Move "{secret.accountName}"</DialogTitle>
                <DialogDescription>
                    Choose an existing location or create a new folder.
                </DialogDescription>
            </DialogHeader>
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                    <FormField
                        control={form.control}
                        name="destination"
                        render={({ field }) => (
                            <FormItem className="space-y-3">
                                <FormLabel>Select Existing Folder</FormLabel>
                                <FormControl>
                                    <RadioGroup
                                        onValueChange={field.onChange}
                                        defaultValue={field.value}
                                        className="flex flex-col space-y-1"
                                    >
                                        {!isAtRoot && (
                                            <FormItem className="flex items-center space-x-3 space-y-0">
                                                <FormControl>
                                                    <RadioGroupItem value="root" />
                                                </FormControl>
                                                <FormLabel className="font-normal cursor-pointer">
                                                    Home (Root)
                                                </FormLabel>
                                            </FormItem>
                                        )}
                                        {availableFolders.length > 0 && (
                                            <ScrollArea className="h-24 pr-4">
                                                {availableFolders.map(folder => (
                                                    <FormItem key={folder.id} className="flex items-center space-x-3 space-y-0 py-1">
                                                        <FormControl>
                                                            <RadioGroupItem value={folder.id} />
                                                        </FormControl>
                                                        <FormLabel className="font-normal cursor-pointer">
                                                            {folder.name}
                                                        </FormLabel>
                                                    </FormItem>
                                                ))}
                                            </ScrollArea>
                                        )}
                                    </RadioGroup>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />
                    
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-background px-2 text-muted-foreground">
                            Or
                            </span>
                        </div>
                    </div>

                    <FormField
                        control={form.control}
                        name="newFolderName"
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Create New Folder</FormLabel>
                                <FormControl>
                                    <Input placeholder="Enter a new folder name..." {...field} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
                        <Button type="submit">Move Secret</Button>
                    </DialogFooter>
                </form>
            </Form>
        </DialogContent>
    );
}
