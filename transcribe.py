import sys
import os
import whisper
import yt_dlp
import uuid
import warnings
import subprocess

warnings.filterwarnings("ignore", category=UserWarning)

def update_yt_dlp():
    """Ensure yt_dlp is up-to-date."""
    try:
        subprocess.run([sys.executable, "-m", "pip", "install", "-U", "yt-dlp"], check=True)
    except Exception as e:
        print("WARNING: Could not update yt_dlp:", e, file=sys.stderr)

def download_audio(url, output_filename):
    temp_base = output_filename.replace(".mp3", "")

    options = {
        'format': 'bestaudio/best',
        'outtmpl': temp_base + '.%(ext)s',
        'quiet': True,
        'no_warnings': True,
        'ignoreerrors': True,
        'postprocessors': [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': 'mp3',
            'preferredquality': '192',
        }],
    }

    try:
        with yt_dlp.YoutubeDL(options) as ydl:
            ydl.download([url])
    except Exception as e:
        print("ERROR during download:", e, file=sys.stderr)
        print("Retrying with fallback format...", file=sys.stderr)

        # Retry with a fallback format
        fallback_options = options.copy()
        fallback_options['format'] = 'best[ext=mp4]/best'
        with yt_dlp.YoutubeDL(fallback_options) as ydl:
            ydl.download([url])

if __name__ == "__main__":
    try:
        if len(sys.argv) < 2:
            print("ERROR: No YouTube URL provided", file=sys.stderr)
            sys.exit(1)

        update_yt_dlp()

        video_url = sys.argv[1]
        task = sys.argv[2] if len(sys.argv) > 2 else "translate"
        filename = f"audio_{uuid.uuid4().hex}.mp3"

        # Download
        download_audio(video_url, filename)
        if not os.path.exists(filename):
            print(f"ERROR: Audio file not found ({filename})", file=sys.stderr)
            sys.exit(1)

        # Transcribe & translate to English if needed
        model = whisper.load_model("small")  # or 'base', 'medium', 'large'
        result = model.transcribe(filename, task=task, fp16=False)
        print(result["text"])

    except Exception as e:
        print("ERROR:", str(e), file=sys.stderr)
        sys.exit(1)
    finally:
        if 'filename' in locals() and os.path.exists(filename):
            os.remove(filename)
