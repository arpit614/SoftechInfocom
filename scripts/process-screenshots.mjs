// Converts the product screenshots into web-sized WebP files under public/products/.
// Sources: samayo-showcase/, Hr-app/ (Conversant) and nivora-design/.
// Run with: node scripts/process-screenshots.mjs
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const shots = {
  samayo: {
    dir: 'samayo-showcase',
    desktop: { landing: '1-landing.png', reading: '4-reading.png', 'astro-logic': '5-astro-logic.png' },
    phone: { 'birth-details': '2-birth-details.png', 'first-questions': '3-chat-ready.png' },
  },
  conversant: {
    dir: 'Hr-app',
    desktop: {
      home: 'desktop-02-office-head-home.png',
      attendance: 'desktop-03-attendance-month.png',
      leave: 'desktop-06-leave-calendar.png',
      payroll: 'desktop-07-payroll-month.png',
      payslip: 'desktop-08-payslip.png',
    },
    phone: { 'phone-home': 'phone-02-employee-home.png', 'phone-attendance': 'phone-03-my-attendance.png', 'phone-leave': 'phone-05-apply-leave.png' },
  },
  nivora: {
    dir: 'nivora-design',
    desktop: { overview: 'overview.png', holdings: 'holdings.png', 'sign-in': 'signin.png' },
    phone: {},
  },
};

for (const [id, p] of Object.entries(shots)) {
  const out = `public/products/${id}`;
  mkdirSync(out, { recursive: true });
  for (const [name, file] of Object.entries(p.desktop)) {
    for (const w of [1600, 800]) {
      await sharp(`${p.dir}/${file}`).resize({ width: w }).webp({ quality: 80 }).toFile(`${out}/${name}-${w}.webp`);
    }
    console.log('✔', `${out}/${name}`);
  }
  for (const [name, file] of Object.entries(p.phone)) {
    await sharp(`${p.dir}/${file}`).resize({ width: 600 }).webp({ quality: 80 }).toFile(`${out}/${name}-600.webp`);
    console.log('✔', `${out}/${name}`);
  }
}
