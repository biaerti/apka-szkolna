"""Wysyla mp4 filmikow do prywatnego bucketu Supabase Storage "filmiki".

Uzycie:
  python filmiki/wyslij.py                       # wszystkie z output/filmiki
  python filmiki/wyslij.py czasownik-film1.mp4   # wybrane
  python filmiki/wyslij.py --tylko-kompresja     # tylko zrob male wersje, nic nie wysylaj
  python filmiki/wyslij.py --root D:/VS-Projekty/apka-szkolna ...   # z worktree

Przed wyslaniem kazdy film idzie przez ffmpeg do output/filmiki-male/ (obraz
CRF 25 + tune stillimage, glos AAC 48 kb/s mono, faststart). Plik jest o ok.
polowe mniejszy, a slajdy z napisami wygladaja tak samo. Darmowy plan Supabase
ma 1 GB na caly Storage i 5 GB transferu na miesiac, dlatego tak (2026-11-30).
Oryginal z renderu zostaje w output/filmiki/.

Klucz: SUPABASE_SERVICE_ROLE_KEY z .env.local (jak audio-czytanki/wyslij.py).
Nowy film trzeba tez dopisac do src/data/filmiki.ts.
"""

import subprocess
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FFMPEG_MALY = [
    "-c:v", "libx264", "-preset", "slow", "-crf", "25", "-tune", "stillimage", "-pix_fmt", "yuv420p",
    "-c:a", "aac", "-b:a", "48k", "-ac", "1",
    "-movflags", "+faststart",
]


def env(root: Path) -> dict[str, str]:
    wynik = {}
    for line in (root / ".env.local").read_text(encoding="utf-8").splitlines():
        if "=" in line and not line.lstrip().startswith("#"):
            k, v = line.split("=", 1)
            wynik[k.strip()] = v.strip().strip('"')
    return wynik


def maly(oryginal: Path, cel_dir: Path) -> Path:
    """Mala wersja filmu (robiona raz, od nowa tylko gdy oryginal jest nowszy)."""
    cel_dir.mkdir(parents=True, exist_ok=True)
    cel = cel_dir / oryginal.name
    if cel.exists() and cel.stat().st_mtime >= oryginal.stat().st_mtime:
        return cel
    tmp = cel.with_suffix(".tmp.mp4")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", str(oryginal), *FFMPEG_MALY, str(tmp)],
        check=True,
    )
    tmp.replace(cel)
    return cel


def wyslij(url: str, key: str, plik: Path) -> None:
    req = urllib.request.Request(
        f"{url}/storage/v1/object/filmiki/{plik.name}",
        data=plik.read_bytes(),
        method="POST",
        headers={
            "apikey": key,
            "Authorization": f"Bearer {key}",
            "Content-Type": "video/mp4",
            "x-upsert": "true",
            "Cache-Control": "max-age=86400",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=300):
            pass
    except urllib.error.HTTPError as err:
        sys.exit(f"BLAD {plik.name}: {err.code} {err.read().decode('utf-8', 'replace')}")


def main() -> None:
    args = sys.argv[1:]
    root = ROOT
    if "--root" in args:
        i = args.index("--root")
        root = Path(args[i + 1])
        del args[i : i + 2]
    tylko_kompresja = "--tylko-kompresja" in args
    args = [a for a in args if a != "--tylko-kompresja"]

    mp4 = root / "output" / "filmiki"
    male = root / "output" / "filmiki-male"
    nazwy = args or sorted(p.name for p in mp4.glob("*.mp4"))

    if not tylko_kompresja:
        e = env(root)
        url = e["VITE_SUPABASE_URL"].rstrip("/")
        key = e.get("SUPABASE_SERVICE_ROLE_KEY")
        if not key:
            sys.exit("Dopisz SUPABASE_SERVICE_ROLE_KEY=... do .env.local (Supabase -> Project Settings -> API Keys).")

    razem_przed = razem_po = 0
    for nazwa in nazwy:
        oryginal = mp4 / nazwa
        plik = maly(oryginal, male)
        przed, po = oryginal.stat().st_size, plik.stat().st_size
        razem_przed += przed
        razem_po += po
        if not tylko_kompresja:
            wyslij(url, key, plik)
        status = "zrobiony" if tylko_kompresja else "ok"
        print(f"{status:9} {nazwa} ({przed // 1024} KB -> {po // 1024} KB)", flush=True)
    print(f"razem {razem_przed / 1048576:.0f} MB -> {razem_po / 1048576:.0f} MB")


if __name__ == "__main__":
    main()
