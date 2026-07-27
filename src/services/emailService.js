import { supabase, isSupabaseConfigured } from '../lib/supabase';

/**
 * Sends email notifications for new client inquiry submissions.
 * 1. Admin Email Notification to royprashant.ar@gmail.com
 * 2. Automatic Client Confirmation Email to inquiry.email
 * 
 * @param {Object} inquiry - The submitted inquiry payload
 */
export const sendInquiryNotificationEmails = async (inquiry) => {
  console.log('[EmailService] Triggering inquiry email dispatch...', inquiry);

  const payload = {
    inquiry: {
      name: inquiry.name,
      email: inquiry.email,
      phone: inquiry.phone || 'Not Provided',
      projectType: inquiry.projectType || inquiry.project_type || 'General Inquiry',
      budget: inquiry.budget && String(inquiry.budget).trim() ? inquiry.budget : 'Not Provided',
      message: inquiry.message,
      date: inquiry.date || inquiry.submitted_at || new Date().toLocaleString(),
      status: inquiry.status || 'Unread'
    }
  };

  if (isSupabaseConfigured) {
    try {
      const { data, error } = await supabase.functions.invoke('send-inquiry-email', {
        body: payload
      });

      if (error) {
        console.warn('[EmailService] Supabase Edge Function warning:', error);
      } else {
        console.log('[EmailService] Emails dispatched successfully via Edge Function:', data);
      }
    } catch (err) {
      console.warn('[EmailService] Exception during Edge Function execution:', err);
    }
  } else {
    console.warn('[EmailService] Supabase not configured. Skipping email dispatch.');
  }
};
