-- 旅行足迹 数据库建表脚本
-- 请在 Supabase SQL Editor 中执行此文件全部内容

-- 1. 用户资料表
CREATE TABLE public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  username TEXT NOT NULL,
  avatar_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. 旅行记录表
CREATE TABLE public.travel_records (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  place_name TEXT NOT NULL,
  lat FLOAT8 NOT NULL,
  lng FLOAT8 NOT NULL,
  description TEXT DEFAULT '',
  visit_date DATE NOT NULL,
  photos TEXT[] DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. 评论表
CREATE TABLE public.comments (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  travel_record_id BIGINT NOT NULL REFERENCES public.travel_records(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. 启用 RLS
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.travel_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.comments ENABLE ROW LEVEL SECURITY;

-- 5. profiles RLS 策略
CREATE POLICY "所有人可查看资料" ON public.profiles
  FOR SELECT USING (true);

CREATE POLICY "用户可更新自己的资料" ON public.profiles
  FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "用户可插入自己的资料" ON public.profiles
  FOR INSERT WITH CHECK (auth.uid() = id);

-- 6. travel_records RLS 策略
CREATE POLICY "所有人可查看旅行记录" ON public.travel_records
  FOR SELECT USING (true);

CREATE POLICY "用户可创建自己的旅行记录" ON public.travel_records
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "用户可更新自己的旅行记录" ON public.travel_records
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "用户可删除自己的旅行记录" ON public.travel_records
  FOR DELETE USING (auth.uid() = user_id);

-- 7. comments RLS 策略
CREATE POLICY "所有人可查看评论" ON public.comments
  FOR SELECT USING (true);

CREATE POLICY "用户可创建评论" ON public.comments
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "用户可删除自己的评论" ON public.comments
  FOR DELETE USING (auth.uid() = user_id);

-- 8. 新用户注册时自动创建 profile
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, username)
  VALUES (new.id, COALESCE(new.raw_user_meta_data ->> 'username', new.email));
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- 9. 照片存储桶
INSERT INTO storage.buckets (id, name, public)
VALUES ('travel-photos', 'travel-photos', true)
ON CONFLICT (id) DO NOTHING;

CREATE POLICY "所有人可查看照片" ON storage.objects
  FOR SELECT USING (bucket_id = 'travel-photos');

CREATE POLICY "用户可上传照片" ON storage.objects
  FOR INSERT WITH CHECK (bucket_id = 'travel-photos' AND auth.role() = 'authenticated');

CREATE POLICY "用户可删除自己的照片" ON storage.objects
  FOR DELETE USING (bucket_id = 'travel-photos' AND auth.uid() = owner);
