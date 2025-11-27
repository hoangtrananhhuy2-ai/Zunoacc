import { createClient } from '@supabase/supabase-js';

// Get Supabase credentials from environment variables
// In production (Vercel), these will be set in the Vercel dashboard
// In development, these come from .env file
export const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL || '';
export const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Validate that credentials are set
if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
    console.error('Missing Supabase credentials. Please check your .env file or Vercel environment variables.');
}

// Initialize Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Storage bucket names
export const BLOG_IMAGES_BUCKET = 'blog-images'; // For inline images in blog content
export const BLOG_COVER_BUCKET = 'blog-cover'; // For blog cover/featured images
export const PRODUCT_COVER_BUCKET = 'product-cover'; // For product cover/featured images
export const PRODUCT_IMAGE_BUCKET = 'product-image'; // For images in product descriptions
