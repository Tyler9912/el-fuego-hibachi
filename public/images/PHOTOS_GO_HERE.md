# Where to Put Your Photos

Drop your photos into the folders below, then update the `src=` values in the code.

## Folder Structure

```
public/
  images/
    hero.jpg          ← Main home page background (landscape, ~1920×1080)
    about.jpg         ← About page hero background
    story.jpg         ← Restaurant interior (shown in story section on home page)

    gallery/
      photo-1.jpg     ← Gallery page photos (add as many as you want)
      photo-2.jpg
      photo-3.jpg
      ...

    menu/
      pad-thai.jpg    ← Optional: dish photos on the menu page
      curry.jpg
      ...
```

## How to reference them in code

Once you drop a file in `public/images/`, use it like this in any page:

```jsx
<Image src="/images/hero.jpg" alt="..." fill className="object-cover" />
```

Note: the path starts with `/images/` not `/public/images/` — Next.js
serves everything in `public/` from the root automatically.

## Where each image is used — files to edit

| Image | File to edit | Line to change |
|-------|-------------|----------------|
| Hero (home) | `app/(dashboard)/page.tsx` | Search `photo-1504674900247` |
| Story section | `app/(dashboard)/page.tsx` | Search `photo-1414235077428` |
| Featured dish 1 (Tom Kha) | `app/(dashboard)/page.tsx` | Search `photo-1547592166` |
| Featured dish 2 (Pad Thai) | `app/(dashboard)/page.tsx` | Search `photo-1569050467` |
| Featured dish 3 (Curry) | `app/(dashboard)/page.tsx` | Search `photo-1455619452` |
| Gallery preview photos | `app/(dashboard)/page.tsx` | Search `galleryPreviews` |
| About hero | `app/(dashboard)/about/page.tsx` | Search `photo-1414235077428` |
| About chef photo | `app/(dashboard)/about/page.tsx` | Search `photo-1556909114` |
| Gallery page | `app/(dashboard)/gallery/page.tsx` | Search `const photos = [` |

## Quick swap example

Find this in `page.tsx`:
```jsx
src="https://images.unsplash.com/photo-1504674900247...
```

Replace with your own photo:
```jsx
src="/images/hero.jpg"
```

That's it — no other changes needed.
