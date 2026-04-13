'use server'
import { supabase } from '@/lib/supabase';
import { redirect } from 'next/navigation';

export async function submitBrief(formData: FormData) {
  // Отримуємо дані
  const contact_name = formData.get('contact_name');
  const email = formData.get('email');
  const project_description = formData.get('project_description');
  const key_features = formData.get('key_features');

  // Перевірка на обов'язкові поля (Серверна валідація)
  if (!contact_name || !email || !project_description || !key_features) {
    return { error: "Будь ласка, заповніть усі обов'язкові поля (*)" };
  }

  const rawData = {
    contact_name: contact_name as string,
    email: email as string,
    phone: formData.get('phone') as string,
    company_name: formData.get('company_name') as string,
    business_niche: formData.get('business_niche') as string,
    target_audience: formData.get('target_audience') as string,
    project_description: project_description as string,
    key_features: key_features as string,
    competitors: formData.get('competitors') as string,
    integrations: formData.get('integrations') as string,
    tech_stack_preferences: formData.get('tech_stack_preferences') as string,
    budget_range: formData.get('budget_range') as string,
    timeline: formData.get('timeline') as string,
    additional_info: formData.get('additional_info') as string,
    support_options: formData.get('support_options') as string,
  };

  const { error } = await supabase
    .from('project_briefs')
    .insert([rawData]);

  if (error) {
    console.error('Supabase Error:', error);
    throw new Error(error.message);
  }

  redirect('/thanks');
}