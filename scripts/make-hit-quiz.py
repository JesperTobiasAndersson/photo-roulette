"""Builds the Hit Quiz song list: src/games/hit-quiz/data.ts and the database rows.

  python3 scripts/make-hit-quiz.py

Edit SONGS below and run it again; then run the printed SQL file in Supabase. A song's number
(the one the DJ page and the TV show) is its position in SONGS, so add new songs at the end.
"""
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# kind "year":   (artist, title, "year", right year, [three years])
# kind "artist": (artist, title, "artist", [two wrong artists])
# kind "title":  (artist, title, "title", [two other songs by the same artist])
SONGS = [
    ("Queen", "Bohemian Rhapsody", "title", ["Somebody to Love", "Killer Queen"]),
    ("ABBA", "Dancing Queen", "year", 1976, [1972, 1976, 1980]),
    ("Michael Jackson", "Billie Jean", "artist", ["Prince", "Stevie Wonder"]),
    ("Felicia", "My System", "year", 2026, [2024, 2025, 2026]),
    ("Nirvana", "Smells Like Teen Spirit", "title", ["Come as You Are", "Lithium"]),
    ("Roxette", "The Look", "artist", ["Eurythmics", "Ace of Base"]),
    ("Europe", "The Final Countdown", "year", 1986, [1986, 1990, 1982]),
    ("a-ha", "Take On Me", "title", ["The Sun Always Shines on T.V.", "Hunting High and Low"]),
    ("Adele", "Rolling in the Deep", "artist", ["Amy Winehouse", "Duffy"]),
    ("Spice Girls", "Wannabe", "year", 1996, [1993, 1999, 1996]),
    ("Taylor Swift", "The Fate of Ophelia", "year", 2025, [2025, 2026, 2024]),
    ("Whitney Houston", "I Wanna Dance with Somebody", "title", ["How Will I Know", "So Emotional"]),
    ("Lady Gaga", "Poker Face", "artist", ["Katy Perry", "Kesha"]),
    ("Britney Spears", "...Baby One More Time", "year", 1998, [1995, 1998, 2001]),
    ("Backstreet Boys", "I Want It That Way", "title", ["Everybody (Backstreet's Back)", "As Long as You Love Me"]),
    ("The Weeknd", "Blinding Lights", "artist", ["Drake", "Bruno Mars"]),
    ("OutKast", "Hey Ya!", "year", 2003, [2006, 2003, 2000]),
    ("KAJ", "Bara bada bastu", "year", 2025, [2024, 2025, 2026]),
    ("The Killers", "Mr. Brightside", "title", ["Somebody Told Me", "Human"]),
    ("Miley Cyrus", "Flowers", "artist", ["Dua Lipa", "Selena Gomez"]),
    ("Rihanna", "Umbrella", "year", 2007, [2007, 2010, 2004]),
    ("Swedish House Mafia", "Don't You Worry Child", "title", ["Save the World", "One"]),
    ("Robyn", "Dancing On My Own", "artist", ["Tove Lo", "Lykke Li"]),
    ("Avicii", "Levels", "year", 2011, [2008, 2014, 2011]),
    ("Dara", "Bangaranga", "year", 2026, [2026, 2024, 2025]),
    ("Daft Punk", "Get Lucky", "title", ["One More Time", "Around the World"]),
    ("Zara Larsson", "Lush Life", "artist", ["Tove Styrke", "Molly Sandén"]),
    ("Loreen", "Euphoria", "year", 2012, [2010, 2012, 2014]),
    ("Ed Sheeran", "Shape of You", "title", ["Perfect", "Castle on the Hill"]),
    ("Veronica Maggio", "Jag kommer", "artist", ["Miriam Bryant", "Laleh"]),
    ("Måns Zelmerlöw", "Heroes", "year", 2015, [2015, 2017, 2013]),
    ("Dua Lipa", "Don't Start Now", "title", ["Levitating", "Physical"]),
    ("Håkan Hellström", "Känn ingen sorg för mig Göteborg", "artist", ["Lars Winnerbäck", "Thåström"]),
    ("Luis Fonsi", "Despacito", "year", 2017, [2019, 2015, 2017]),
    ("Ace of Base", "All That She Wants", "title", ["The Sign", "Happy Nation"]),
    ("Alex Warren", "Ordinary", "artist", ["Benson Boone", "Teddy Swims"]),
    ("Harry Styles", "As It Was", "year", 2022, [2020, 2022, 2024]),
    ("Bon Jovi", "Livin' on a Prayer", "title", ["You Give Love a Bad Name", "It's My Life"]),
    ("Eminem", "Lose Yourself", "artist", ["50 Cent", "Jay-Z"]),
    ("Sabrina Carpenter", "Espresso", "year", 2024, [2024, 2025, 2023]),
    ("Kylie Minogue", "Can't Get You Out of My Head", "title", ["Spinning Around", "Love at First Sight"]),
    ("Beyoncé", "Crazy in Love", "artist", ["Rihanna", "Alicia Keys"]),
    ("Gyllene Tider", "Sommartider", "year", 1982, [1978, 1986, 1982]),
    ("Billie Eilish", "Birds of a Feather", "title", ["Bad Guy", "What Was I Made For?"]),
    ("Journey", "Don't Stop Believin'", "artist", ["Toto", "Foreigner"]),
    ("Carola", "Främling", "year", 1983, [1983, 1987, 1979]),
    ("Mark Ronson", "Uptown Funk", "title", ["Valerie", "Nothing Breaks Like a Heart"]),
    ("HUNTR/X", "Golden", "artist", ["BLACKPINK", "NewJeans"]),
    ("Coldplay", "Viva la Vida", "artist", ["Keane", "Snow Patrol"]),
]

# "One device" mode asks only for the year (the TV may then show the song, so the game leader can
# open it in Spotify on the same phone). Songs that are not year questions above get one here:
# title -> (right year, [three years]). Keep the wrong years far enough away to be clearly wrong.
YEARS = {
    "Bohemian Rhapsody": (1975, [1971, 1975, 1979]),
    "Billie Jean": (1983, [1979, 1983, 1987]),
    "Smells Like Teen Spirit": (1991, [1991, 1995, 1987]),
    "The Look": (1989, [1985, 1989, 1993]),
    "Take On Me": (1985, [1989, 1981, 1985]),
    "Rolling in the Deep": (2010, [2010, 2014, 2006]),
    "I Wanna Dance with Somebody": (1987, [1983, 1987, 1991]),
    "Poker Face": (2008, [2012, 2004, 2008]),
    "I Want It That Way": (1999, [1999, 2003, 1995]),
    "Blinding Lights": (2019, [2016, 2019, 2022]),
    "Mr. Brightside": (2004, [2000, 2004, 2008]),
    "Flowers": (2023, [2019, 2021, 2023]),
    "Don't You Worry Child": (2012, [2012, 2016, 2008]),
    "Dancing On My Own": (2010, [2006, 2010, 2014]),
    "Get Lucky": (2013, [2017, 2009, 2013]),
    "Lush Life": (2015, [2015, 2019, 2011]),
    "Shape of You": (2017, [2013, 2017, 2021]),
    "Jag kommer": (2011, [2007, 2015, 2011]),
    "Don't Start Now": (2019, [2019, 2022, 2016]),
    "Känn ingen sorg för mig Göteborg": (2000, [1996, 2000, 2004]),
    "All That She Wants": (1992, [1996, 1988, 1992]),
    "Ordinary": (2025, [2025, 2021, 2023]),
    "Livin' on a Prayer": (1986, [1982, 1986, 1990]),
    "Lose Yourself": (2002, [1998, 2006, 2002]),
    "Can't Get You Out of My Head": (2001, [2001, 2005, 1997]),
    "Crazy in Love": (2003, [1999, 2003, 2007]),
    "Birds of a Feather": (2024, [2022, 2024, 2020]),
    "Don't Stop Believin'": (1981, [1985, 1977, 1981]),
    "Uptown Funk": (2014, [2014, 2018, 2010]),
    "Golden": (2025, [2021, 2025, 2023]),
    "Viva la Vida": (2008, [2004, 2008, 2012]),
}


def build_years():
    """One year question per song, for the one-device mode (game 'hit_year', ids hy-001...)."""
    rows = []
    for index, song in enumerate(SONGS):
        artist, title = song[0], song[1]
        right, years = (song[3], song[4]) if song[2] == "year" else YEARS[title]
        assert right in years and len(set(years)) == 3, title
        rows.append({"id": f"hy-{index + 1:03d}", "game": "hit_year", "sv": f"Vilket år kom ”{title}” med {artist}?", "en": f"Which year was “{title}” by {artist} released?", "options": [str(year) for year in years], "answer": years.index(right)})
    return rows


def build():
    rows = []
    for index, song in enumerate(SONGS):
        artist, title, kind = song[0], song[1], song[2]
        number = index + 1
        if kind == "year":
            right, years = song[3], song[4]
            options = [str(year) for year in years]
            answer = years.index(right)
            sv, en = f"Vilket år kom ”{title}” med {artist}?", f"Which year was “{title}” by {artist} released?"
        else:
            # The right answer's place among A, B and C varies with the song number.
            wrong = song[3]
            answer = number % 3
            correct = artist if kind == "artist" else title
            options = wrong[:answer] + [correct] + wrong[answer:]
            if kind == "artist":
                sv, en = "Vem sjunger den här låten?", "Who sings this song?"
            else:
                sv, en = f"Vad heter den här låten med {artist}?", f"What is this song by {artist} called?"
        rows.append({"id": f"hq-{number:03d}", "number": number, "artist": artist, "title": title, "kind": kind, "sv": sv, "en": en, "options": options, "answer": answer, "game": "hit_quiz"})
    return rows


def write_ts(rows):
    lines = [
        "// Generated by scripts/make-hit-quiz.py. Edit the song list there, not here.",
        "",
        'export type HitQuizKind = "year" | "artist" | "title";',
        "",
        "/** One song of the Hit Quiz. `number` is what the TV shows and what the DJ looks up. */",
        "export type HitQuizSong = { id: string; number: number; artist: string; title: string; kind: HitQuizKind };",
        "",
        "export const HIT_QUIZ_SONGS: HitQuizSong[] = [",
    ]
    for row in rows:
        lines.append(
            f'  {{ id: "{row["id"]}", number: {row["number"]}, artist: {json.dumps(row["artist"], ensure_ascii=False)}, title: {json.dumps(row["title"], ensure_ascii=False)}, kind: "{row["kind"]}" }},'
        )
    lines += [
        "];",
        "",
        "const BY_NUMBER = new Map(HIT_QUIZ_SONGS.map((song) => [song.number, song]));",
        "/** The song of a question: hq-012 (all question types) and hy-012 (year only) are both song 12. */",
        "export const hitQuizSong = (promptId: string | null | undefined) => BY_NUMBER.get(Number(/^h[qy]-(\\d+)$/.exec(promptId ?? \"\")?.[1])) ?? null;",
        "",
        "/** Opens Spotify's search with the song filled in (no Spotify account or key needed on our side). */",
        "export const spotifySearchUrl = (song: HitQuizSong) => `https://open.spotify.com/search/${encodeURIComponent(`${song.artist} ${song.title}`)}`;",
        "",
    ]
    open(os.path.join(ROOT, "src", "games", "hit-quiz", "data.ts"), "w", encoding="utf8").write("\n".join(lines))


def function(source, name):
    start = source.index(f"create or replace function public.{name}")
    return source[start : source.index("$$;", start) + 3]


def write_sql(rows):
    migrations = os.path.join(ROOT, "supabase", "migrations")
    quiz = open(os.path.join(migrations, "20261223120000_year_quiz.sql"), encoding="utf8").read()
    fresh = open(os.path.join(migrations, "20261223180000_party_fresh_questions.sql"), encoding="utf8").read()
    games = "('most_likely', 'estimate', 'year_quiz', 'hit_quiz', 'hit_year')"
    functions = []
    for source, name in [(quiz, "party_create_screen_room"), (quiz, "party_create_room"), (quiz, "party_do_reveal"), (quiz, "party_answer"), (fresh, "party_start")]:
        body = function(source, name)
        body = body.replace("('most_likely', 'estimate', 'year_quiz')", games)
        body = body.replace("v_room.game = 'year_quiz'", "v_room.game in ('year_quiz', 'hit_quiz', 'hit_year')")
        body = body.replace("v_room.game in ('estimate', 'year_quiz')", "v_room.game in ('estimate', 'year_quiz', 'hit_quiz', 'hit_year')")
        functions.append(body)
    assert sum(body.count("hit_quiz") for body in functions) >= 5, "the quiz functions changed shape"
    quote = lambda text: "'" + text.replace("'", "''") + "'"
    values = ",\n".join(
        f"  ({quote(row['id'])}, {quote(row['game'])}, {quote(row['sv'])}, {quote(row['en'])}, {row['answer']}, {quote(json.dumps(row['options'], ensure_ascii=False))}::jsonb, {quote(json.dumps(row['options'], ensure_ascii=False))}::jsonb)"
        for row in rows
    )
    sql = f"""-- "Hit Quiz": a music quiz on the party_* tables that works like Quiz 2026 (answers A, B, C,
-- one point per right answer). 'hit_quiz' has all question types: a DJ plays the song from
-- Spotify and the TV shows only its number. 'hit_year' asks only for the year, so the TV can show
-- the song and one phone can run everything.
-- Generated by scripts/make-hit-quiz.py. Safe to run more than once.

alter table public.party_rooms drop constraint if exists party_rooms_game_check;
alter table public.party_rooms add constraint party_rooms_game_check check (game in {games});
alter table public.party_prompts drop constraint if exists party_prompts_game_check;
alter table public.party_prompts add constraint party_prompts_game_check check (game in {games});

{chr(10).join(body + chr(10) for body in functions)}
insert into public.party_prompts (id, game, text_sv, text_en, answer, options_sv, options_en) values
{values}
on conflict (id) do update
  set text_sv = excluded.text_sv, text_en = excluded.text_en, answer = excluded.answer,
      options_sv = excluded.options_sv, options_en = excluded.options_en;

-- The play counter knows the new game.
{function(open(os.path.join(migrations, "20261225150000_play_counts.sql"), encoding="utf8").read(), "picklo_count").replace("'quiz-2026', 'copycat'", "'quiz-2026', 'copycat', 'hit-quiz'")}
"""
    assert "'hit-quiz'" in sql
    path = os.path.join(migrations, "20261228150000_hit_quiz_one_device.sql")
    open(path, "w", encoding="utf8").write(sql)
    return path


if __name__ == "__main__":
    built = build()
    write_ts(built)
    print(f"{len(built)} songs ->", os.path.relpath(write_sql(built + build_years()), ROOT))
