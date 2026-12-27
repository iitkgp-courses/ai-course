create table public.faqs (
  id bigint primary key generated always as identity,
  question text not null,
  answer text not null
);

insert into public.faqs (question, answer) values
  ('Where is my order?', 'Sample order NH-2041 left the Nimbus warehouse yesterday and is due in Pune in three days.'),
  ('How do I return an item?', 'Fictional returns are accepted within 14 days. A practice return code is RETURN-DEMO.'),
  ('When is the help desk open?', 'The sample desk is open 9am to 6pm IST, Monday to Saturday.');

-- Visitors can read the FAQs but not change them.
alter table public.faqs enable row level security;
grant select on public.faqs to anon;
create policy "Public can read faqs" on public.faqs
  for select to anon using (true);
