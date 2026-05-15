-- ============================================================
-- VNIT ERP — Supabase PostgreSQL Schema
-- Run this in the Supabase SQL Editor to set up all tables
-- ============================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ── profiles ──────────────────────────────────────────────
create table if not exists profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  email           text not null,
  role            text not null check (role in ('professor', 'student')),
  name            text not null,
  roll_no         text,
  department      text,
  avatar_initials text,
  created_at      timestamptz default now()
);

-- ── academic_sessions ─────────────────────────────────────
create table if not exists academic_sessions (
  id            uuid primary key default uuid_generate_v4(),
  academic_year text not null,
  session       text not null check (session in ('W', 'S')),
  created_at    timestamptz default now(),
  unique (academic_year, session)
);

-- ── departments ───────────────────────────────────────────
create table if not exists departments (
  id           uuid primary key default uuid_generate_v4(),
  name         text not null unique,
  code         text not null unique,
  course_count int default 0
);

-- ── courses ───────────────────────────────────────────────
create table if not exists courses (
  id                   uuid primary key default uuid_generate_v4(),
  name                 text not null,
  code                 text not null,
  department_id        uuid references departments(id),
  credits              int not null,
  professor_id         uuid references profiles(id),
  academic_session_id  uuid references academic_sessions(id),
  type                 text default 'Core',
  created_at           timestamptz default now()
);

-- ── student_course_enrollments ────────────────────────────
create table if not exists student_course_enrollments (
  id                 uuid primary key default uuid_generate_v4(),
  student_id         uuid references profiles(id) on delete cascade,
  course_id          uuid references courses(id) on delete cascade,
  marks              int,
  grade              text,
  attendance_percent int default 0,
  is_reexam          boolean default false,
  is_exstudent       boolean default false,
  created_at         timestamptz default now(),
  unique (student_id, course_id)
);

-- ── grade_intervals ───────────────────────────────────────
create table if not exists grade_intervals (
  id          uuid primary key default uuid_generate_v4(),
  course_id   uuid references courses(id) on delete cascade,
  grade_label text not null,
  min_marks   int not null,
  max_marks   int not null,
  points      int not null,
  description text
);

-- ── hostels ───────────────────────────────────────────────
create table if not exists hostels (
  id    uuid primary key default uuid_generate_v4(),
  name  text not null,
  block text not null
);

-- ── hostel_allotments ─────────────────────────────────────
create table if not exists hostel_allotments (
  id                  uuid primary key default uuid_generate_v4(),
  student_id          uuid references profiles(id) on delete cascade,
  hostel_id           uuid references hostels(id),
  room_number         text not null,
  allotment_date      date,
  academic_session_id uuid references academic_sessions(id),
  created_at          timestamptz default now()
);

-- ── fee_records ───────────────────────────────────────────
create table if not exists fee_records (
  id                  uuid primary key default uuid_generate_v4(),
  student_id          uuid references profiles(id) on delete cascade,
  fee_type            text not null check (fee_type in ('tuition', 'hostel')),
  amount              numeric(12,2) not null,
  due_date            date,
  paid_at             timestamptz,
  is_verified         boolean default false,
  transaction_id      text,
  status              text default 'Pending' check (status in ('Pending', 'Paid', 'Overdue')),
  academic_session_id uuid references academic_sessions(id),
  billing_cycle       text,
  created_at          timestamptz default now()
);

-- ── transaction_history ───────────────────────────────────
create table if not exists transaction_history (
  id                  uuid primary key default uuid_generate_v4(),
  student_id          uuid references profiles(id) on delete cascade,
  transaction_ref     text not null unique,
  category            text not null,
  amount              numeric(12,2) not null,
  date                date not null,
  academic_session_id uuid references academic_sessions(id),
  created_at          timestamptz default now()
);

-- ── professor_pay ─────────────────────────────────────────
create table if not exists professor_pay (
  id            uuid primary key default uuid_generate_v4(),
  professor_id  uuid references profiles(id) on delete cascade,
  month         text not null,
  basic_pay     numeric(12,2) not null,
  allowances    numeric(12,2) default 0,
  deductions    numeric(12,2) default 0,
  net_pay       numeric(12,2) not null,
  status        text default 'Pending' check (status in ('Pending', 'Paid')),
  academic_year text,
  created_at    timestamptz default now()
);

-- ── professor_quarters ────────────────────────────────────
create table if not exists professor_quarters (
  id              uuid primary key default uuid_generate_v4(),
  professor_id    uuid references profiles(id) on delete cascade,
  quarter_number  text not null,
  block           text,
  address         text,
  allotment_date  date,
  status          text default 'Occupied',
  created_at      timestamptz default now()
);

-- ── course_feedback ───────────────────────────────────────
create table if not exists course_feedback (
  id                  uuid primary key default uuid_generate_v4(),
  student_id          uuid references profiles(id) on delete cascade,
  course_id           uuid references courses(id) on delete cascade,
  academic_session_id uuid references academic_sessions(id),
  ratings             jsonb,
  overall_rating      numeric(4,2),
  remarks             text,
  submitted_at        timestamptz default now(),
  unique (student_id, course_id, academic_session_id)
);

-- ── notifications ─────────────────────────────────────────
create table if not exists notifications (
  id         uuid primary key default uuid_generate_v4(),
  user_id    uuid references profiles(id) on delete cascade,
  message    text not null,
  read       boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

alter table profiles                  enable row level security;
alter table academic_sessions         enable row level security;
alter table departments               enable row level security;
alter table courses                   enable row level security;
alter table student_course_enrollments enable row level security;
alter table grade_intervals           enable row level security;
alter table hostels                   enable row level security;
alter table hostel_allotments         enable row level security;
alter table fee_records               enable row level security;
alter table transaction_history       enable row level security;
alter table professor_pay             enable row level security;
alter table professor_quarters        enable row level security;
alter table course_feedback           enable row level security;
alter table notifications             enable row level security;

-- profiles: users can read their own profile
create policy "Users can view own profile"
  on profiles for select using (auth.uid() = id);

create policy "Users can update own profile"
  on profiles for update using (auth.uid() = id);

-- academic_sessions: all authenticated users can read
create policy "Authenticated users can read sessions"
  on academic_sessions for select using (auth.role() = 'authenticated');

-- departments: all authenticated users can read
create policy "Authenticated users can read departments"
  on departments for select using (auth.role() = 'authenticated');

-- courses: all authenticated users can read
create policy "Authenticated users can read courses"
  on courses for select using (auth.role() = 'authenticated');

-- Professors can update their own courses
create policy "Professors can update own courses"
  on courses for update using (
    auth.uid() = professor_id
  );

-- student_course_enrollments: students see own, professors see their course students
create policy "Students see own enrollments"
  on student_course_enrollments for select using (
    auth.uid() = student_id
  );

create policy "Professors see enrollments for their courses"
  on student_course_enrollments for select using (
    exists (
      select 1 from courses c
      where c.id = course_id and c.professor_id = auth.uid()
    )
  );

create policy "Professors can update marks"
  on student_course_enrollments for update using (
    exists (
      select 1 from courses c
      where c.id = course_id and c.professor_id = auth.uid()
    )
  );

-- grade_intervals: professors manage their course intervals
create policy "Professors manage grade intervals"
  on grade_intervals for all using (
    exists (
      select 1 from courses c
      where c.id = course_id and c.professor_id = auth.uid()
    )
  );

create policy "Students can read grade intervals"
  on grade_intervals for select using (auth.role() = 'authenticated');

-- hostel_allotments: students see own
create policy "Students see own hostel allotment"
  on hostel_allotments for select using (auth.uid() = student_id);

-- fee_records: students see own
create policy "Students see own fee records"
  on fee_records for select using (auth.uid() = student_id);

-- transaction_history: students see own
create policy "Students see own transactions"
  on transaction_history for select using (auth.uid() = student_id);

-- professor_pay: professors see own
create policy "Professors see own pay records"
  on professor_pay for select using (auth.uid() = professor_id);

-- professor_quarters: professors see own
create policy "Professors see own quarters"
  on professor_quarters for select using (auth.uid() = professor_id);

-- course_feedback: students manage own, professors read their course feedback
create policy "Students manage own feedback"
  on course_feedback for all using (auth.uid() = student_id);

create policy "Professors read feedback for their courses"
  on course_feedback for select using (
    exists (
      select 1 from courses c
      where c.id = course_id and c.professor_id = auth.uid()
    )
  );

-- notifications: users see own
create policy "Users see own notifications"
  on notifications for select using (auth.uid() = user_id);

create policy "Users can mark own notifications read"
  on notifications for update using (auth.uid() = user_id);

-- ============================================================
-- Trigger: auto-create profile on signup
-- ============================================================
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, email, role, name, avatar_initials)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'role', 'student'),
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    upper(left(coalesce(new.raw_user_meta_data->>'name', new.email), 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
