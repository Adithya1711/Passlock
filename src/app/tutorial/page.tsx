
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { app_name } from "@/config";
import { KeyRound, FolderPlus, ShieldCheck, Download, PlusCircle, ArrowRightLeft, Edit, Trash2 } from "lucide-react";
import Link from "next/link";
  
  export default function TutorialPage() {
    return (
      <div className="min-h-svh bg-background text-foreground">
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background/95 px-6 backdrop-blur-sm">
          <h1 className="text-xl font-semibold">{app_name} - Tutorial</h1>
          <div className="ml-auto">
            <Button asChild variant="outline">
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </header>
        <main className="container mx-auto max-w-3xl py-12 px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold tracking-tight">Welcome to {app_name}!</h2>
            <p className="text-lg text-muted-foreground mt-4">
              A quick guide to help you get started with your secure, client-side password manager.
            </p>
          </div>
  
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger>
                <div className="flex items-center gap-3">
                    <div className="bg-primary/10 text-primary p-2 rounded-lg">
                        <KeyRound className="h-6 w-6" />
                    </div>
                    <span className="text-lg font-medium">Step 1: Getting Started</span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pl-14 text-base">
                Your first step is to open your vault. You have two options on the home page:
                <ul className="list-disc pl-6 mt-2 space-y-1">
                  <li><b>Create New Vault:</b> If you&apos;re new, click this. Just give your vault a name and you&apos;re ready to go!</li>
                  <li><b>Import Existing Vault:</b> If you have a `.vault` file from a previous session, select this to load it. You&apos;ll need the master password you used when exporting it.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>
            
            <AccordionItem value="item-2">
                <AccordionTrigger>
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <PlusCircle className="h-6 w-6" />
                        </div>
                        <span className="text-lg font-medium">Step 2: Adding Your Secrets</span>
                    </div>
                </AccordionTrigger>
              <AccordionContent className="pl-14 text-base">
                Once inside your vault, you can add secrets and folders.
                <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>
                        <b>Adding a Secret:</b> Click the <b className="inline-flex items-center gap-1"><PlusCircle className="h-4 w-4" /> Add Secret</b> button. Fill in the account name and password. You can also add optional notes.
                    </li>
                    <li>
                        <b>Adding a Folder:</b> Click the <b className="inline-flex items-center gap-1"><FolderPlus className="h-4 w-4" /> Add Folder</b> button to create a folder for organizing your secrets. Note: You can only create folders at the top level (Home).
                    </li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3">
                <AccordionTrigger>
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <ArrowRightLeft className="h-6 w-6" />
                        </div>
                        <span className="text-lg font-medium">Step 3: Managing Your Vault</span>
                    </div>
                </AccordionTrigger>
              <AccordionContent className="pl-14 text-base">
                Keep your vault tidy and up-to-date with these actions, found in the dropdown menu on each card:
                <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li><b className="inline-flex items-center gap-1"><Edit className="h-4 w-4" /> Edit:</b> Update a secret&apos;s details.</li>
                    <li><b className="inline-flex items-center gap-1"><Trash2 className="h-4 w-4" /> Delete:</b> Permanently remove a secret or folder.</li>
                    <li><b className="inline-flex items-center gap-1"><ArrowRightLeft className="h-4 w-4" /> Move:</b> Move a secret into a different folder or back to Home.</li>
                    <li><b>Navigation:</b> Click on a folder to enter it. Use the breadcrumb links at the top (e.g., Home / Work) or press the `Backspace` key to go back up.</li>
                </ul>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4">
                <AccordionTrigger>
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 text-primary p-2 rounded-lg">
                            <ShieldCheck className="h-6 w-6" />
                        </div>
                        <span className="text-lg font-medium">Step 4: Staying Secure</span>
                    </div>
                </AccordionTrigger>
              <AccordionContent className="pl-14 text-base">
                Your data is only stored in your browser. To keep it safe and use it on other devices, you must export it.
                <ul className="list-disc pl-6 mt-2 space-y-2">
                    <li>
                        <b>Export Vault:</b> Click the <b className="inline-flex items-center gap-1"><Download className="h-4 w-4" /> Export</b> icon in the navigation bar. You will be prompted to create a strong master password. 
                        <b>This password is the ONLY key to your data. Do not forget it!</b>
                    </li>
                    <li>
                        <b>Saving Your File:</b> Your browser will download a `your-vault-name_pass.vault` file. Keep this file in a safe place, like a secure cloud drive or an encrypted USB stick.
                    </li>
                </ul>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </main>
      </div>
    );
  }
  