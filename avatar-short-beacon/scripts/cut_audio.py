"""Cut a stretch of a Beacon recording's microphone.wav into its own WAV, for a HeyGen audio upload.

usage: python3 -I cut_audio.py <recording.brec> <media_start_s> <seconds> <out.wav>
media_start_s is the clip's mediaStart (seconds into the recording), not its timeline time.
"""
import sys
import wave

brec, start, secs, out = sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), sys.argv[4]
src = wave.open(f"{brec}/microphone.wav")
rate = src.getframerate()
src.setpos(round(start * rate))
data = src.readframes(round(secs * rate))
dst = wave.open(out, "wb")
dst.setparams(src.getparams())
dst.writeframes(data)
dst.close()
print(out, len(data), "bytes")
