'use server';

import { revalidatePath } from 'next/cache';

// Removes the cached version of the page.
// The next request generates it again.
export async function regenerate() {
  revalidatePath('/rendering/isr');
}
