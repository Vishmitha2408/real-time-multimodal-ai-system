import type { NextApiRequest, NextApiResponse } from 'next';
import { spawn } from 'child_process';
import path from 'path';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST allowed' });

  const { url } = req.body;
  if (!url) return res.status(400).json({ error: 'YouTube URL is required' });

  try {
    const scriptPath = path.resolve(process.cwd(), 'transcribe.py'); // make sure this is correct
    const pythonCmd = 'python'; // or python3 depending on your system

    // Always set task to 'translate' for English output
    const childProcess = spawn(pythonCmd, [scriptPath, url, 'translate']);

    let output = '';
    let errorOutput = '';

    childProcess.stdout.on('data', (data) => {
      output += data.toString();
    });

    childProcess.stderr.on('data', (data) => {
      const errText = data.toString();
      console.error('[PYTHON STDERR]', errText);
      errorOutput += errText;
    });

    childProcess.on('close', (code) => {
      if (code !== 0 || errorOutput.includes('ERROR')) {
        return res.status(500).json({
          error: errorOutput || `Transcription script failed with code ${code}`,
        });
      }

      return res.status(200).json({ text: output.trim() });
    });
  } catch (err: any) {
    console.error('[API ERROR]', err.message);
    return res.status(500).json({ error: 'Server error: ' + err.message });
  }
}
