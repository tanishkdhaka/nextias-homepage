import fs from 'fs';
import path from 'path';
import HtmlBlock from '@/components/HtmlBlock';

export default function HomePage() {
  const html = fs.readFileSync(
    path.join(process.cwd(), 'public/html/homepage.html'),
    'utf-8'
  );

  return <HtmlBlock html={html} />;
}