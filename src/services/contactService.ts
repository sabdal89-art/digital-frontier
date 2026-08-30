import { ContactSubmission } from '../types';

export interface ContactServiceResult {
  success: boolean;
  message?: string;
  error?: string;
}

export async function submitContactForm(data: ContactSubmission): Promise<ContactServiceResult> {
  const apiUrl = (import.meta.env.VITE_CONTACT_API_URL as string | undefined) || '/api/contact';

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      let errorMsg = `Server error (${response.status})`;
      try {
        const errorData = await response.json();
        if (errorData?.message) {
          errorMsg = errorData.message;
        }
      } catch {
        // Response wasn't JSON
      }
      return {
        success: false,
        error: errorMsg,
      };
    }

    const result = await response.json().catch(() => ({}));
    return {
      success: true,
      message: result?.message || 'Inquiry submitted successfully.',
    };
  } catch (err: unknown) {
    const errorMessage = err instanceof Error ? err.message : 'Network request failed';
    return {
      success: false,
      error: errorMessage,
    };
  }
}
