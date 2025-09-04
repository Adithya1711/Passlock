# Passlock: A Secure Password Manager

Welcome to Passlock, a secure, client-side password manager built with modern web technologies. This application allows you to store, manage, and access your sensitive information safely, with all encryption and decryption happening directly in your browser.

## ✨ Key Features

- **Local-First Security**: Your vault data never leaves your browser unencrypted. All cryptographic operations happen on the client-side using the browser's native Web Crypto API.
- **Full Vault Control**: Easily create a new secure vault or import an existing one. Export your encrypted vault at any time for backup or migration.
- **End-to-End Encryption**: Utilizes `AES-GCM` to encrypt your entire vault with a master password you choose. Your password is never stored.
- **Secret Management**: Add, view, edit, move, and delete secrets (logins, passwords, and secure notes) with a clean and intuitive interface.
- **Folder Organization**: Group your secrets into folders for better organization. Create, rename, and delete folders with ease.
- **Theme Customization**: Switch between light, dark, and system themes to suit your preference.
- **Responsive Design**: A clean, modern UI that works seamlessly across desktop and mobile devices.

## 🚀 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (with App Router)
- **UI**: [React](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Component Library**: [ShadCN UI](https://ui.shadcn.com/)
- **Cryptography**: Web Crypto API for browser-native encryption.

## Getting Started

The application is designed to be self-hosted and run entirely in the browser.

1.  **Launch the application.**
2.  On the home screen, choose to **Create a New Vault** or **Import an Existing Vault**.
3.  Once your vault is open, you can start adding secrets and organizing them into folders.
4.  Use the **Settings** page to customize your theme or securely export your vault for backup. Remember your master password, as it's the only way to decrypt your data!
