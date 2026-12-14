import { json } from '@sveltejs/kit';
import { env } from '$env/dynamic/private';
import type { RequestHandler } from './$types';

// Batas kirim per IP (disimpan di memori, reset saat server restart)
const LIMIT = 5;
const WINDOW_MS = 60 * 60 * 1000;
const hits = new Map<string, number[]>();

const tooMany = (ip: string) => {
	const now = Date.now();
	const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
	if (recent.length >= LIMIT) {
		hits.set(ip, recent);
		return true;
	}
	recent.push(now);
	hits.set(ip, recent);
	return false;
};

// Hilangkan baris baru agar tidak bisa menyisipkan header email
const oneLine = (value: string) => value.replace(/[\r\n]+/g, ' ').trim();

const text = (form: FormData, key: string) => {
	const value = form.get(key);
	return typeof value === 'string' ? value.trim() : '';
};

export const POST: RequestHandler = async ({ request, getClientAddress }) => {
	const form = await request.formData();

	// Honeypot: isian tersembunyi, hanya diisi bot. Pura-pura sukses.
	if (text(form, 'website')) return json({ ok: true });

	const name = oneLine(text(form, 'name'));
	const email = oneLine(text(form, 'email'));
	const phone = oneLine(text(form, 'phone'));
	const message = text(form, 'message');

	const errors: Record<string, string> = {};
	if (!name || name.length > 100) errors.name = 'Isi nama Anda.';
	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) {
		errors.email = 'Isi email yang valid.';
	}
	if (phone.length > 30) errors.phone = 'Nomor telepon terlalu panjang.';
	if (!message || message.length > 5000) errors.message = 'Tulis pesan Anda.';
	if (Object.keys(errors).length) return json({ ok: false, errors }, { status: 400 });

	if (tooMany(getClientAddress())) {
		return json(
			{ ok: false, message: 'Terlalu banyak pesan dari perangkat ini. Coba lagi nanti.' },
			{ status: 429 }
		);
	}

	const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_TO, CONTACT_FROM } = env;
	if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !CONTACT_TO) {
		console.error('[contact] env SMTP belum lengkap');
		return json(
			{ ok: false, message: 'Pesan belum bisa dikirim saat ini.' },
			{ status: 503 }
		);
	}

	try {
		const { default: nodemailer } = await import('nodemailer');
		const port = Number(SMTP_PORT) || 587;
		const transporter = nodemailer.createTransport({
			host: SMTP_HOST,
			port,
			secure: port === 465,
			auth: { user: SMTP_USER, pass: SMTP_PASS }
		});

		await transporter.sendMail({
			from: CONTACT_FROM || SMTP_USER,
			to: CONTACT_TO,
			replyTo: `${name.replace(/[<>"]/g, '')} <${email}>`,
			subject: `Pesan baru dari website: ${name}`,
			text: `Nama: ${name}\nEmail: ${email}\nTelepon: ${phone || '-'}\n\n${message}`
		});
	} catch (err) {
		console.error('[contact] gagal mengirim email', err);
		return json(
			{ ok: false, message: 'Pesan belum terkirim.' },
			{ status: 502 }
		);
	}

	return json({ ok: true });
};
