'use server'

import { supabase } from '@/lib/supabase';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export async function login(formData: FormData) {
  const email = formData.get('email');
  const password = formData.get('password');

  // Перевірка і імейла, і пароля з .env
  if (
    email === process.env.ADMIN_EMAIL && 
    password === process.env.ADMIN_PASSWORD
  ) {
    const cookieStore = await cookies();
    
    cookieStore.set('admin_session', 'true', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 60 * 60 * 24, // 1 день
      path: '/',
    });
    
    redirect('/admin/dashboard');
  } else {
    // Якщо дані невірні, повертаємо на логін з помилкою
    redirect('/admin?error=unauthorized');
  }
}

// Функція logout залишається без змін
export async function logout() {
  const cookieStore = await cookies();
  cookieStore.delete('admin_session');
  redirect('/admin');
}

export async function updateBrief(formData: FormData) {
  const cookieStore = await cookies();
  if (cookieStore.get('admin_session')?.value !== 'true') {
    throw new Error("Unauthorized");
  }

  const id = formData.get('id') as string;

  const updatedData = {
    contact_name: formData.get('contact_name') as string,
    email: formData.get('email') as string,
    phone: formData.get('phone') as string,
    company_name: formData.get('company_name') as string,
    project_description: formData.get('project_description') as string,
    key_features: formData.get('key_features') as string,
    budget_range: formData.get('budget_range') as string,
    timeline: formData.get('timeline') as string,
    additional_info: formData.get('additional_info') as string,
  };

  const { error } = await supabase
    .from('project_briefs')
    .update(updatedData)
    .eq('id', id);

  if (error) throw new Error(error.message);

  // Оновлюємо кеш сторінки, щоб побачити зміни
  revalidatePath(`/admin/dashboard/${id}`);
  return { success: true };
}