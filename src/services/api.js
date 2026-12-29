import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export const apiClient = axios.create({
  baseURL: API_BASE_URL || undefined,
  timeout: 12000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Submit a business inquiry or partner onboarding application.
 * Uses Axios to dispatch to the configured backend API (`VITE_API_BASE_URL`).
 * When no backend endpoint is configured in local/static preview environments,
 * returns an explicit preview-mode acknowledgment without fabricating server persistence.
 */
export async function submitBusinessInquiry(payload, endpoint = '/api/inquiries') {
  const sanitizedPayload = {
    fullName: payload.fullName?.trim(),
    companyName: payload.companyName?.trim(),
    businessEmail: payload.businessEmail?.trim(),
    phoneNumber: payload.phoneNumber?.trim(),
    businessType: payload.businessType,
    cityState: payload.cityState?.trim(),
    estimatedVolume: payload.estimatedVolume,
    message: payload.message?.trim(),
    sourcePage: payload.sourcePage || 'contact',
    submittedAt: new Date().toISOString(),
  };

  if (!API_BASE_URL) {
    // Brief network-like delay so loading states and UX can be verified reliably
    await new Promise((resolve) => setTimeout(resolve, 650));
    return {
      ok: true,
      mode: 'preview',
      message:
        'Your inquiry details passed client-side validation. Because no backend endpoint (VITE_API_BASE_URL) is connected in this preview build, no server record was transmitted.',
      payload: sanitizedPayload,
    };
  }

  try {
    const response = await apiClient.post(endpoint, sanitizedPayload);
    return {
      ok: true,
      mode: 'live',
      status: response.status,
      message:
        response.data?.message ||
        'Your inquiry has been received by our partner onboarding team.',
      data: response.data,
    };
  } catch (error) {
    const serverMessage =
      error.response?.data?.message ||
      error.message ||
      'Unable to reach the inquiry service. Please verify your connection and try again.';
    throw new Error(serverMessage);
  }
}
