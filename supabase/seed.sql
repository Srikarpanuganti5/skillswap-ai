-- SkillSwap AI demo seed data
--
-- The app includes the same eight students as built-in fallback matches, so it works
-- even when your Supabase project has only one real authenticated user.
--
-- Because profiles.id references auth.users(id), SQL-only profile inserts require
-- matching Supabase Auth users to already exist. Create eight test users in
-- Supabase Auth, copy their user IDs below, then run these inserts.

-- Replace these IDs with real auth.users IDs before running.
-- Alex Kumar
-- Maya Patel
-- Daniel Lee
-- Sophia Chen
-- Chris Johnson
-- Priya Sharma
-- Ethan Brown
-- Aisha Mohammed

-- Example after replacing IDs:
/*
insert into public.profiles (id, full_name, university, major, year_level, location, bio, availability, ai_summary) values
('00000000-0000-0000-0000-000000000001', 'Alex Kumar', 'University of Florida', 'Computer Science', 'Junior', 'Gainesville, FL', 'Front-end developer interested in mobile apps.', 'Weekday evenings and Sunday afternoons', 'Alex can teach React, JavaScript, and AWS, and is looking for a mobile development partner.'),
('00000000-0000-0000-0000-000000000002', 'Maya Patel', 'University of Florida', 'Data Science', 'Senior', 'Gainesville, FL', 'Data science student who likes practical notebooks and explainable models.', 'Friday afternoons and weekends', 'Maya can teach Python, Pandas, and machine learning while learning web development.'),
('00000000-0000-0000-0000-000000000003', 'Daniel Lee', 'University of Florida', 'Information Systems', 'Sophomore', 'Gainesville, FL', 'Analytics-focused student building stronger programming habits.', 'Tuesday and Thursday evenings', 'Daniel can teach SQL, Excel, and Tableau and wants to learn Python and backend development.'),
('00000000-0000-0000-0000-000000000004', 'Sophia Chen', 'University of Florida', 'Computer Engineering', 'Junior', 'Gainesville, FL', 'Systems-minded builder who enjoys algorithms and clean UI.', 'Weekends and Monday mornings', 'Sophia can teach C++, data structures, and algorithms, and wants to learn UI design and React.'),
('00000000-0000-0000-0000-000000000005', 'Chris Johnson', 'University of Florida', 'Business Analytics', 'Senior', 'Gainesville, FL', 'Business analytics student focused on dashboards and storytelling.', 'Wednesday evenings and Saturday mornings', 'Chris can teach Power BI, SQL, and presentation skills while learning Python and AI tools.'),
('00000000-0000-0000-0000-000000000006', 'Priya Sharma', 'University of Florida', 'Computer Science', 'Graduate', 'Gainesville, FL', 'Backend developer learning modern full-stack tools.', 'Evenings after 6 and Sunday', 'Priya can teach Java, Spring Boot, and backend APIs, and wants to learn Next.js and Tailwind CSS.'),
('00000000-0000-0000-0000-000000000007', 'Ethan Brown', 'University of Florida', 'Digital Arts', 'Sophomore', 'Gainesville, FL', 'Visual designer exploring interactive websites.', 'Friday mornings and Sunday evenings', 'Ethan can teach Figma, UI design, and branding, and wants to learn JavaScript and web development.'),
('00000000-0000-0000-0000-000000000008', 'Aisha Mohammed', 'University of Florida', 'Cybersecurity', 'Junior', 'Gainesville, FL', 'Security student who enjoys practical labs and automation.', 'Tuesday afternoons and weekends', 'Aisha can teach Linux, networking, and cybersecurity basics, and wants to learn Python automation.')
on conflict (id) do update set
  full_name = excluded.full_name,
  university = excluded.university,
  major = excluded.major,
  year_level = excluded.year_level,
  location = excluded.location,
  bio = excluded.bio,
  availability = excluded.availability,
  ai_summary = excluded.ai_summary;

insert into public.skills (user_id, skill_name, skill_type, level) values
('00000000-0000-0000-0000-000000000001', 'React', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000001', 'JavaScript', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000001', 'AWS', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000001', 'Flutter', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000001', 'Mobile App Development', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000002', 'Python', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000002', 'Pandas', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000002', 'Machine Learning', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000002', 'Web Development', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000002', 'React', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000003', 'SQL', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000003', 'Excel', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000003', 'Tableau', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000003', 'Python', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000003', 'Backend Development', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000004', 'C++', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000004', 'Data Structures', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000004', 'Algorithms', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000004', 'UI Design', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000004', 'React', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000005', 'Power BI', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000005', 'SQL', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000005', 'Presentation Skills', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000005', 'Python', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000005', 'AI Tools', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000006', 'Java', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000006', 'Spring Boot', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000006', 'Backend APIs', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000006', 'Next.js', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000006', 'Tailwind CSS', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000007', 'Figma', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000007', 'UI Design', 'teach', 'Advanced'),
('00000000-0000-0000-0000-000000000007', 'Branding', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000007', 'JavaScript', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000007', 'Web Development', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000008', 'Linux', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000008', 'Networking', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000008', 'Cybersecurity Basics', 'teach', 'Intermediate'),
('00000000-0000-0000-0000-000000000008', 'Python', 'learn', 'Beginner'),
('00000000-0000-0000-0000-000000000008', 'Automation', 'learn', 'Beginner');
*/
