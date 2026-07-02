type BookItem = {
  book: string;
  unit: string;
  learningAim: string;
  title: string;
  content: string;
};

let cache: BookItem[] | null = null;

async function loadBooks(): Promise<BookItem[]> {
  if (cache) return cache;

  const res = await fetch("/knowledge/books.json");

  cache = await res.json();

  return cache ?? [];
}

export async function searchKnowledge(question: string) {
  const books = await loadBooks();

  const q = question.toLowerCase();

  let best: BookItem | null = null;

  let score = 0;

  for (const item of books) {
    let s = 0;

    if (item.title.toLowerCase().includes(q)) s += 5;

    if (item.content.toLowerCase().includes(q)) s += 3;

    if (item.unit.toLowerCase().includes(q)) s += 2;

    if (s > score) {
      score = s;
      best = item;
    }
  }

  return best;
}