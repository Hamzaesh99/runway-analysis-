-- إنشاء trigger لإضافة المستخدمين الجدد تلقائياً
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.users (auth_uid, email, full_name)
  VALUES (
    new.id,
    new.email,
    COALESCE(new.raw_user_meta_data->>'full_name', new.email)
  );
  RETURN new;
END;
$$ language plpgsql security definer set search_path = public;

-- إنشاء trigger يتم تشغيله عند تسجيل مستخدم جديد
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW 
  EXECUTE FUNCTION public.handle_new_user();

-- التأكد من وجود RLS policies للجدول users
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;

-- سياسة للسماح للمستخدمين بقراءة بياناتهم الخاصة
DROP POLICY IF EXISTS "Users can view own profile" ON public.users;
CREATE POLICY "Users can view own profile" 
ON public.users 
FOR SELECT 
USING (auth.uid() = auth_uid);

-- سياسة للسماح للمستخدمين بتحديث بياناتهم الخاصة
DROP POLICY IF EXISTS "Users can update own profile" ON public.users;
CREATE POLICY "Users can update own profile" 
ON public.users 
FOR UPDATE 
USING (auth.uid() = auth_uid);

-- إضافة فهرسة لتحسين الأداء
CREATE INDEX IF NOT EXISTS idx_users_auth_uid ON public.users(auth_uid);

-- إنشاء جدول للحفظ تحليلات الصور إذا احتجنا لاحقاً
CREATE TABLE IF NOT EXISTS public.slab_analyses (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES public.users(id),
  slab_id UUID REFERENCES public.slabs(id),
  image_url TEXT,
  analysis_results JSONB,
  overall_condition INTEGER,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- تمكين RLS للجدول الجديد
ALTER TABLE public.slab_analyses ENABLE ROW LEVEL SECURITY;

-- سياسات الوصول للتحليلات
CREATE POLICY "Users can view their own analyses" 
ON public.slab_analyses 
FOR SELECT 
USING (user_id IN (SELECT id FROM public.users WHERE auth_uid = auth.uid()));

CREATE POLICY "Users can create their own analyses" 
ON public.slab_analyses 
FOR INSERT 
WITH CHECK (user_id IN (SELECT id FROM public.users WHERE auth_uid = auth.uid()));

CREATE POLICY "Users can update their own analyses" 
ON public.slab_analyses 
FOR UPDATE 
USING (user_id IN (SELECT id FROM public.users WHERE auth_uid = auth.uid()));

-- trigger لتحديث updated_at
CREATE TRIGGER update_slab_analyses_updated_at
BEFORE UPDATE ON public.slab_analyses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();