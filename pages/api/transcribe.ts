import { IncomingForm } from 'formidable';
import fs from 'fs';
import { spawn } from 'child_process';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end('Method not allowed');

  const form = new IncomingForm({ uploadDir: './uploads', keepExtensions: true });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: 'File upload error' });

    const file = (files as { [key: string]: any }).file;
    const filePath = Array.isArray(file) ? file[0].filepath : file.filepath;

    // Call whisper from Python
    const python = spawn('python', ['transcribe.py', filePath]);

    let output = '';
    python.stdout.on('data', (data) => {
      output += data.toString();
    });

    python.stderr.on('data', (data) => {
      console.error(`stderr: ${data}`);
    });

    python.on('close', (code) => {
      console.log(`Python exited with code ${code}`);
      return res.status(200).json({ transcript: output });
    });
  });
}
