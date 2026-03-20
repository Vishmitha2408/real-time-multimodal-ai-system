import sys
import os
import whisper
import yt_dlp
import uuid
import warnings


sys.stdout.reconfigure(encoding='utf-8')
sys.stderr.reconfigure(encoding='utf-8')

warnings.filterwarnings("ignore", category=UserWarning)

def download_audio(url, output_filename):
    temp_base = output_filename.replace(".mp3", "")
    options = {
        'format': 'bestaudio/best',
        'outtmpl': temp_base + '.%(ext)s',
        'quiet': True,
        'no_warnings': True,
        'logger': None,
        'http_headers': {  #  Fix 403 Forbidden
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 '
                          '(KHTML, like Gecko) Chrome/110.0.0.0 Safari/537.36'
        },
        'postprocessors': [{
            'key': 'FFmpegExtractAudio',
            'preferredcodec': 'mp3',
            'preferredquality': '192',
        }],
    }

    with yt_dlp.YoutubeDL(options) as ydl:
        ydl.download([url])

if __name__ == "__main__":
    filename = None
    try:
        if len(sys.argv) < 2:
            print("ERROR: No YouTube URL provided", file=sys.stderr)
            sys.exit(1)

        video_url = sys.argv[1]
        task = sys.argv[2] if len(sys.argv) > 2 else "translate"
        filename = f"audio_{uuid.uuid4().hex}.mp3"

        #  Download audio
        download_audio(video_url, filename)
        if not os.path.exists(filename):
            print(f"ERROR: Audio file not found ({filename})", file=sys.stderr)
            sys.exit(1)

        #  Transcribe
        model = whisper.load_model("small")  # Change to 'base' if needed
        result = model.transcribe(filename, task=task, fp16=False)

        print(result["text"])

    except Exception as e:
        print("ERROR:", str(e), file=sys.stderr)
        sys.exit(1)

    finally:
        #  Always clean up
        if filename and os.path.exists(filename):
            try:
                os.remove(filename)
            except Exception:
                pass
