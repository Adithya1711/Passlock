

const ALGORITHM_NAME = 'AES-GCM';
const KEY_DERIVATION_ALGORITHM = 'PBKDF2';
const HASH_ALGORITHM = 'SHA-256';
const KEY_LENGTH = 256;
const ITERATIONS = 100000;
const SALT_LENGTH = 16;
const IV_LENGTH = 12;

const textEncoder = new TextEncoder();
const textDecoder = new TextDecoder();

// Helper to convert ArrayBuffer to Base64 string
function arrayBufferToBase64(buffer: ArrayBuffer): string {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

// Helper to convert Base64 string to ArrayBuffer
function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary_string = atob(base64);
  const len = binary_string.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary_string.charCodeAt(i);
  }
  return bytes.buffer;
}

function generateSalt(): Uint8Array {
  return crypto.getRandomValues(new Uint8Array(SALT_LENGTH));
}

function generateIv(): Uint8Array {
    return crypto.getRandomValues(new Uint8Array(IV_LENGTH));
}

/**
 * Derives a cryptographic key from a password and salt.
 * @param password The user's password.
 * @param salt The salt for key derivation.
 * @returns A promise that resolves to a CryptoKey.
 */
async function deriveKey(password: string, salt: Uint8Array): Promise<CryptoKey> {
  const passwordBuffer = textEncoder.encode(password);
  const importedKey = await crypto.subtle.importKey(
    'raw',
    passwordBuffer,
    { name: KEY_DERIVATION_ALGORITHM },
    false,
    ['deriveKey']
  );

  return crypto.subtle.deriveKey(
    {
      name: KEY_DERIVATION_ALGORITHM,
      salt: salt,
      iterations: ITERATIONS,
      hash: HASH_ALGORITHM,
    },
    importedKey,
    { name: ALGORITHM_NAME, length: KEY_LENGTH },
    true,
    ['encrypt', 'decrypt']
  );
}

/**
 * Encrypts data using a password.
 * @param plaintext The string data to encrypt.
 * @param password The user's password.
 * @returns A promise that resolves to an object containing the encrypted data (ciphertext), salt, and IV, all as Base64 strings.
 */
export async function encryptData(plaintext: string, password: string): Promise<{ ciphertext: string, salt: string, iv: string }> {
  const salt = generateSalt();
  const iv = generateIv();
  const key = await deriveKey(password, salt);
  const plaintextBuffer = textEncoder.encode(plaintext);

  const ciphertextBuffer = await crypto.subtle.encrypt(
    {
      name: ALGORITHM_NAME,
      iv: iv,
    },
    key,
    plaintextBuffer
  );

  return {
    ciphertext: arrayBufferToBase64(ciphertextBuffer),
    salt: arrayBufferToBase64(salt),
    iv: arrayBufferToBase64(iv),
  };
}

/**
 * Decrypts data using a password, salt, and IV.
 * @param ciphertextBase64 The Base64 encoded encrypted data.
 * @param password The user's password.
 * @param saltBase64 The Base64 encoded salt used for encryption.
 * @param ivBase64 The Base64 encoded IV used for encryption.
 * @returns A promise that resolves to the decrypted plaintext string.
 */
export async function decryptData(ciphertextBase64: string, password: string, saltBase64: string, ivBase64: string): Promise<string> {
    const salt = new Uint8Array(base64ToArrayBuffer(saltBase64));
    const iv = new Uint8Array(base64ToArrayBuffer(ivBase64));
    const ciphertext = base64ToArrayBuffer(ciphertextBase64);

    const key = await deriveKey(password, salt);

    const decryptedBuffer = await crypto.subtle.decrypt(
        {
            name: ALGORITHM_NAME,
            iv: iv,
        },
        key,
        ciphertext
    );

    return textDecoder.decode(decryptedBuffer);
}
