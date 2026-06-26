import 'dotenv/config';
import cors from 'cors';
import express from 'express';
import multer from 'multer';
import mongoose from 'mongoose';
import nodemailer from 'nodemailer';
import { randomUUID } from 'node:crypto';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const dataDir = path.join(rootDir, 'data');
const uploadDir = path.join(rootDir, 'uploads');
const clientDistDir = path.resolve(rootDir, '..', 'client', 'dist');
const contentFile = path.join(dataDir, 'siteContent.json');
const inquiriesFile = path.join(dataDir, 'inquiries.json');

const app = express();
const port = process.env.PORT || 5000;
let mongoReady = false;

await fs.mkdir(uploadDir, { recursive: true });
await fs.mkdir(dataDir, { recursive: true });

const SiteContent = mongoose.model(
  'SiteContent',
  new mongoose.Schema(
    {
      key: { type: String, unique: true, default: 'main' },
      content: { type: mongoose.Schema.Types.Mixed, required: true }
    },
    { timestamps: true }
  )
);

const Inquiry = mongoose.model(
  'Inquiry',
  new mongoose.Schema(
    {
      name: String,
      phone: String,
      region: String,
      projectType: String,
      description: String,
      files: [{ originalName: String, path: String }]
    },
    { timestamps: true }
  )
);

if (process.env.MONGO_URI) {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    mongoReady = true;
    console.log('MongoDB connecte');
  } catch (error) {
    console.warn(`MongoDB indisponible, fallback JSON actif: ${error.message}`);
  }
}

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename: (_req, file, cb) => {
    const safeName = file.originalname.replace(/[^a-z0-9_.-]/gi, '-').toLowerCase();
    cb(null, `${Date.now()}-${safeName}`);
  }
});

const upload = multer({
  storage,
  limits: { files: 6, fileSize: 5 * 1024 * 1024 }
});

app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(uploadDir));

const readJson = async (file, fallback) => {
  try {
    return JSON.parse(await fs.readFile(file, 'utf8'));
  } catch {
    return fallback;
  }
};

const writeJson = async (file, data) => {
  await fs.writeFile(file, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
};

const sendInquiryEmail = async (inquiry) => {
  if (!process.env.SMTP_HOST || !process.env.CONTACT_EMAIL) return false;

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_PORT === '465',
    auth: process.env.SMTP_USER
      ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      : undefined
  });

  await transporter.sendMail({
    from: process.env.SMTP_USER || process.env.CONTACT_EMAIL,
    to: process.env.CONTACT_EMAIL,
    subject: `Nouvelle demande de devis - ${inquiry.name}`,
    text: [
      `Nom: ${inquiry.name}`,
      `Telephone: ${inquiry.phone}`,
      `Gouvernorat: ${inquiry.region}`,
      `Projet: ${inquiry.projectType}`,
      '',
      inquiry.description,
      '',
      `Photos: ${inquiry.files.map((file) => file.path).join(', ') || 'Aucune'}`
    ].join('\n')
  });

  return true;
};

app.get('/api/content', async (_req, res) => {
  if (mongoReady) {
    const document = await SiteContent.findOne({ key: 'main' }).lean();
    if (document?.content) return res.json(document.content);
  }

  res.json(await readJson(contentFile, {}));
});

app.put('/api/content', async (req, res) => {
  if (mongoReady) {
    await SiteContent.findOneAndUpdate(
      { key: 'main' },
      { key: 'main', content: req.body },
      { upsert: true, new: true }
    );
  }

  await writeJson(contentFile, req.body);
  res.json({ ok: true });
});

app.post('/api/inquiries', upload.array('photos', 6), async (req, res) => {
  const inquiry = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    name: req.body.name?.trim(),
    phone: req.body.phone?.trim(),
    region: req.body.region?.trim(),
    projectType: req.body.projectType?.trim(),
    description: req.body.description?.trim(),
    files: (req.files || []).map((file) => ({
      originalName: file.originalname,
      path: `/uploads/${file.filename}`
    }))
  };

  if (!inquiry.name || !inquiry.phone || !inquiry.projectType || !inquiry.description) {
    return res.status(400).json({ message: 'Merci de remplir les champs obligatoires.' });
  }

  const inquiries = await readJson(inquiriesFile, []);
  inquiries.unshift(inquiry);
  await writeJson(inquiriesFile, inquiries);

  if (mongoReady) {
    await Inquiry.create(inquiry);
  }

  let emailed = false;
  try {
    emailed = await sendInquiryEmail(inquiry);
  } catch (error) {
    console.error('Email failed:', error.message);
  }

  res.status(201).json({ ok: true, emailed });
});

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'sac-baticore-api' });
});

try {
  await fs.access(clientDistDir);
  app.use(express.static(clientDistDir));
  app.use((req, res, next) => {
    if (req.path.startsWith('/api/') || req.path.startsWith('/uploads/')) return next();
    res.sendFile(path.join(clientDistDir, 'index.html'));
  });
} catch {
  console.log('Client dist absent: utilisez npm run build pour servir le site en production.');
}

app.listen(port, () => {
  console.log(`API SAC Bat'icore prete sur http://localhost:${port}`);
});
