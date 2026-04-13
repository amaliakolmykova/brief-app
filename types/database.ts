export interface ProjectBrief {
  // Контакти
  contact_name: string;
  email: string;
  phone?: string;
  company_name?: string;
  
  // Проєкт
  project_description: string;
  target_audience?: string;
  key_features: string;
  
  // Технічні деталі
  tech_stack_preferences?: string;
  integrations?: string; // CRM, ERP, Payment systems
  current_project?: string;
  competitors?: string;
  
  // Бізнес та терміни
  budget_range?: string;
  timeline?: string;
  support_options: 'none' | 'technical' | 'full' | 'not_sure';
  
  additional_info?: string;
}