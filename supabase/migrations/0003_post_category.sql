-- An optional blog category for each post, chosen in the panel. When it is
-- empty the site uses the category listed for the post's address in
-- lib/blog-categories.ts, or guesses one from its words.
alter table public.posts
  add column if not exists category text
  check (category is null or category in (
    'kaygi-ve-stres',
    'iliski-ve-cift',
    'terapi-ve-bdt',
    'duygu-duzenleme',
    'ozguven-ve-sinirlar',
    'travma-ve-cocukluk',
    'kisilik-ve-iletisim',
    'is-yasami-ve-aliskanliklar'
  ));

grant update (category) on public.posts to authenticated;
