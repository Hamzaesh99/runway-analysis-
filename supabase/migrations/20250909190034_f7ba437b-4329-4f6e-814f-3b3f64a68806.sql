-- حذف السياسات الموجودة للجدول slab_analyses إن وجدت
DROP POLICY IF EXISTS "Users can view their own analyses" ON public.slab_analyses;
DROP POLICY IF EXISTS "Users can create their own analyses" ON public.slab_analyses;
DROP POLICY IF EXISTS "Users can update their own analyses" ON public.slab_analyses;

-- إعادة إنشاء السياسات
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