-- إضافة RLS policies للجدول archives
CREATE POLICY "Users can view their own archives" 
ON public.archives 
FOR SELECT 
USING (
  -- يمكن للمستخدم رؤية الأرشيف إذا كان مالك البلاطة أو العيب
  (slab_id IN (SELECT id FROM public.slabs WHERE created_by = auth.uid()))
  OR
  (defect_id IN (SELECT id FROM public.defects WHERE created_by = auth.uid()))
);

CREATE POLICY "Users can create archives for their data" 
ON public.archives 
FOR INSERT 
WITH CHECK (
  -- يمكن للمستخدم إنشاء أرشيف إذا كان مالك البلاطة أو العيب
  (slab_id IN (SELECT id FROM public.slabs WHERE created_by = auth.uid()))
  OR
  (defect_id IN (SELECT id FROM public.defects WHERE created_by = auth.uid()))
);

CREATE POLICY "Users can update their own archives" 
ON public.archives 
FOR UPDATE 
USING (
  -- يمكن للمستخدم تحديث الأرشيف إذا كان مالك البلاطة أو العيب
  (slab_id IN (SELECT id FROM public.slabs WHERE created_by = auth.uid()))
  OR
  (defect_id IN (SELECT id FROM public.defects WHERE created_by = auth.uid()))
);