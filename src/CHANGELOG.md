# Changelog

All notable changes to this project will be documented in this file.

## [Unreleased]

### Added
- Implemented a tutorial page at `/tutorial` to guide new users through the application's features.
- Implemented password visibility toggle in the "Add Secret" dialog for improved user experience during input.
- Implemented a keyboard shortcut allowing users to navigate up a folder level by pressing the `Backspace` key.
- Implemented advanced folder management:
  - Added a dropdown menu to folder cards with "Rename", "Remove", and "Delete" options.
  - Implemented "Remove Folder" to move all secrets to Home before deleting the folder.
  - Implemented "Delete Folder" to permanently delete the folder and all its contents.
  - Added confirmation dialogs for all destructive folder actions.
- Implemented a "Move Secret" dialog that allows moving secrets between folders, to Home, or into a new folder created on the fly.
- Implemented foundational folder functionality:
  - Updated vault data structure to support folders.
  - Added "Add Folder" dialog to create new folders.
- Added an edit function to secret cards, allowing users to update secret details through a dialog.
- Implemented a delete function on secret cards, allowing users to remove secrets from the vault after a confirmation prompt.
- Implemented secure vault export, which now encrypts the entire vault data with a user-provided master password.
- Implemented secure vault import, which now decrypts the vault file using a master password and handles decryption errors.
- Added a `clearVault` function to the `VaultContext` to enhance security by clearing session data.
- Implemented the core vault functionality:
    - Created the main vault page at `/vault` with a header for navigation.
    - Implemented a `VaultContext` for global state management of vault data (name, secrets, etc.).
    - Created `CreateVaultDialog` and `ImportVaultDialog` for initial vault setup.
    - Created `AddSecretDialog` to add new secrets to the vault.
    - Created `SecretCard` to display each secret, featuring:
        - Show/hide password visibility.
        - Click-to-copy password functionality with a toast notification.
        - A persistent icon to view associated notes.
- Added `src/lib/crypto.ts` with placeholder functions for future vault encryption and decryption.
- Established a clean, mobile-first UI centered around a card on the main page.
- Created a `config.ts` file for application-wide settings, starting with `app_name`.
- Created this `CHANGELOG.md` file to track project progress.

### Changed
- Improved password display on secret cards: the hidden state now shows a fixed length of dots (`•••••••`), and long revealed passwords will wrap to prevent overflow.
- The exported vault file is now saved as "{vault_name}_pass.vault" for better identification and supports the `.vault` extension on import.
- Replaced the `/settings` page with an inline theme toggle button in the vault header for a more minimalistic and streamlined user experience.
- Replaced the vault export shortcut on the home breadcrumb with a dedicated download icon on the right side of the navigation bar for a more intuitive user experience.
- The application now defaults to dark mode.
- Improved the folder renaming process: when a user enters a name that already exists, they are now prompted to either merge the folders or choose a different name.
- Replaced drag-and-drop functionality with a "Move" option in the secret card's dropdown menu for better usability.
- Implemented folder navigation with a clickable breadcrumb path (e.g., Home / Work) below the header.
- The "Add Folder" button is now hidden when inside a folder to prevent nesting.
- The vault page now displays folders and secrets in a single, unified grid.
- Folder creation now prevents duplicates, ignoring case and whitespace.
- Updated the project `README.md` with detailed information about the Passlock application, its features, and the tech stack.
- Consolidated secret card actions (Edit, Notes, Delete) into a dropdown menu to improve UI clarity.
- Enhanced the `VaultContext` with `updateSecret` and `deleteSecret` functions to manage vault state.
- The "Create New Vault" dialog no longer asks for a master password upfront; it is now only requested during the export process.
- The application now automatically clears the vault state when a user navigates to the home page (`/`) to prevent data leaks.
- The vault page header buttons are now responsive, showing icons on mobile and text on larger screens.
- The application flow now starts with dialogs for creating or importing a vault, rather than navigating directly.
- The root layout is now wrapped with `VaultProvider` to make vault data accessible globally.

### Removed
- Removed the experimental `/guide` page and its associated components to streamline the project.
- Removed the `/settings` page and its associated navigation links to simplify the overall application structure.

### Fixed
- Resolved a layout "jump" on mobile devices by switching from `min-h-screen` to `min-h-svh`.
- Corrected a runtime error caused by a missing `DialogFooter` import in the `EditFolderDialog`.
- Added the `immer` package dependency to fix a "Module not found" build error.
- The "Export Vault" dialog now closes automatically after a successful export.
- Resolved a runtime error on the settings page by correctly nesting the `ExportVaultDialog` within a `Dialog` component.
- Replaced disruptive console error overlays with user-friendly toast notifications for failed import/export operations.
- Corrected various responsive spacing and alignment issues in the vault page header to ensure a consistent look on all screen sizes.
- Corrected invalid HTML in `src/app/layout.tsx` by self-closing `<link>` tags.
- Resolved header spacing and alignment issues on the `/vault` page for a consistent look across all screen sizes.
