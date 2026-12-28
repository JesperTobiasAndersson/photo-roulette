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
    # Added 29 December 2026. Append only: a song's number is its place in this list.
    ('Toto', 'Africa', "title", ['Rosanna', 'Hold the Line']),
    ('ABBA', 'Mamma Mia', "year", 1975, [1975, 1979, 1971]),
    ('Cyndi Lauper', 'Girls Just Want to Have Fun', "artist", ['Madonna', 'Bonnie Tyler']),
    ('Wham!', 'Wake Me Up Before You Go-Go', "year", 1984, [1980, 1984, 1988]),
    ('Madonna', 'Like a Prayer', "title", ['Like a Virgin', 'Vogue']),
    ('Survivor', 'Eye of the Tiger', "artist", ['Foreigner', 'Journey']),
    ('Roxette', 'Listen to Your Heart', "year", 1988, [1984, 1988, 1992]),
    ('Dr. Alban', "It's My Life", "artist", ['Haddaway', 'Snap!']),
    ('Haddaway', 'What Is Love', "year", 1993, [1997, 1989, 1993]),
    ('Oasis', 'Wonderwall', "title", ["Don't Look Back in Anger", 'Champagne Supernova']),
    ('Aqua', 'Barbie Girl', "year", 1997, [1997, 2001, 1993]),
    ('Robyn', 'Show Me Love', "artist", ['Jennifer Brown', 'Meja']),
    ('Cher', 'Believe', "year", 1998, [1994, 1998, 2002]),
    ('Eagle-Eye Cherry', 'Save Tonight', "artist", ['Andreas Johnson', 'Stakka Bo']),
    ('Kent', 'Dom andra', "artist", ['bob hund', 'Broder Daniel']),
    ('The Cardigans', 'Lovefool', "title", ['My Favourite Game', 'Erase/Rewind']),
    ('Shakira', "Hips Don't Lie", "year", 2006, [2006, 2010, 2002]),
    ('Beyoncé', 'Single Ladies (Put a Ring on It)', "title", ['Halo', 'Irreplaceable']),
    ('Basshunter', 'Boten Anna', "year", 2006, [2002, 2006, 2010]),
    ('The White Stripes', 'Seven Nation Army', "artist", ['The Strokes', 'The Black Keys']),
    ('Kelly Clarkson', 'Since U Been Gone', "year", 2004, [2008, 2000, 2004]),
    ('Gnarls Barkley', 'Crazy', "artist", ['OutKast', 'The Black Eyed Peas']),
    ('Amy Winehouse', 'Rehab', "title", ['Back to Black', 'Tears Dry on Their Own']),
    ('Katy Perry', 'Firework', "title", ['Roar', 'Teenage Dream']),
    ('Icona Pop', 'I Love It', "artist", ['Rebecca & Fiona', 'Tove Lo']),
    ('Avicii', 'Wake Me Up', "title", ['Hey Brother', 'Waiting for Love']),
    ('Pharrell Williams', 'Happy', "year", 2013, [2017, 2009, 2013]),
    ('Taylor Swift', 'Shake It Off', "year", 2014, [2010, 2014, 2018]),
    ('Adele', 'Hello', "title", ['Someone Like You', 'Skyfall']),
    ('Justin Bieber', 'Sorry', "artist", ['Shawn Mendes', 'Justin Timberlake']),
    ('Drake', 'One Dance', "year", 2016, [2012, 2016, 2020]),
    ('Lady Gaga', 'Shallow', "year", 2018, [2018, 2022, 2014]),
    ('Lil Nas X', 'Old Town Road', "artist", ['Post Malone', 'Travis Scott']),
    ('Tones and I', 'Dance Monkey', "title", ['Never Seen the Rain', 'Fly Away']),
    ('Olivia Rodrigo', 'drivers license', "year", 2021, [2021, 2023, 2019]),
    ('Loreen', 'Tattoo', "year", 2023, [2025, 2021, 2023]),
    ('Käärijä', 'Cha Cha Cha', "artist", ['Joost Klein', 'Go_A']),
    ('Benjamin Ingrosso', 'Dance You Off', "year", 2018, [2018, 2022, 2014]),
    ('Hov1', 'Hon dansar vidare i livet', "artist", ['Estraden', 'Norlie & KKV']),
    ('Victor Leksell', 'Svag', "title", ['Klär av dig', 'Tappat']),
    ('Laleh', 'Some Die Young', "year", 2012, [2012, 2016, 2008]),
    ('Ted Gärdestad', 'Jag vill ha en egen måne', "year", 1972, [1976, 1968, 1972]),
    ('Magnus Uggla', 'Kung för en dag', "artist", ['Orup', 'Niklas Strömstedt']),
    ('Orup', 'Jag blir hellre jagad av vargar', "title", ['Då står pojkarna på rad', 'Regn hos mej']),
    ('Tomas Ledin', 'Sommaren är kort', "year", 1982, [1986, 1978, 1982]),
    ('Lena Philipsson', 'Det gör ont', "year", 2004, [2000, 2004, 2008]),
    ('Charlotte Nilsson', 'Take Me to Your Heaven', "artist", ['Carola', 'Jill Johnson']),
    ('Ricky Martin', "Livin' la Vida Loca", "artist", ['Enrique Iglesias', 'Marc Anthony']),
    ('Bruce Springsteen', 'Dancing in the Dark', "title", ['Born in the U.S.A.', 'Glory Days']),
    ('Prince', 'Purple Rain', "year", 1984, [1984, 1988, 1980]),
    ('David Bowie', "Let's Dance", "artist", ['Bryan Ferry', 'Duran Duran']),
    ('Gloria Gaynor', 'I Will Survive', "year", 1978, [1974, 1978, 1982]),
    ('Bee Gees', "Stayin' Alive", "title", ['Night Fever', 'How Deep Is Your Love']),
    ('Earth, Wind & Fire', 'September', "artist", ['Kool & the Gang', 'The Jacksons']),
    ('Chappell Roan', 'Good Luck, Babe!', "artist", ['Olivia Rodrigo', 'Gracie Abrams']),
    ('Rosé & Bruno Mars', 'APT.', "year", 2024, [2024, 2026, 2022]),
    ('Lady Gaga & Bruno Mars', 'Die With a Smile', "title", ['Shallow', 'Abracadabra']),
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
    'Africa': (1982, [1978, 1982, 1986]),
    'Girls Just Want to Have Fun': (1983, [1987, 1979, 1983]),
    'Like a Prayer': (1989, [1989, 1993, 1985]),
    'Eye of the Tiger': (1982, [1986, 1978, 1982]),
    "It's My Life": (1992, [1992, 1996, 1988]),
    'Wonderwall': (1995, [1991, 1995, 1999]),
    'Show Me Love': (1997, [2001, 1993, 1997]),
    'Save Tonight': (1997, [1997, 2001, 1993]),
    'Dom andra': (2002, [2006, 1998, 2002]),
    'Lovefool': (1996, [1992, 1996, 2000]),
    'Single Ladies (Put a Ring on It)': (2008, [2012, 2004, 2008]),
    'Seven Nation Army': (2003, [2003, 2007, 1999]),
    'Crazy': (2006, [2002, 2006, 2010]),
    'Rehab': (2006, [2006, 2010, 2002]),
    'Firework': (2010, [2014, 2006, 2010]),
    'I Love It': (2012, [2008, 2012, 2016]),
    'Wake Me Up': (2013, [2013, 2017, 2009]),
    'Hello': (2015, [2015, 2019, 2011]),
    'Sorry': (2015, [2019, 2011, 2015]),
    'Old Town Road': (2019, [2021, 2017, 2019]),
    'Dance Monkey': (2019, [2017, 2019, 2021]),
    'Cha Cha Cha': (2023, [2021, 2023, 2025]),
    'Hon dansar vidare i livet': (2017, [2021, 2013, 2017]),
    'Svag': (2020, [2018, 2020, 2022]),
    'Kung för en dag': (1997, [1993, 1997, 2001]),
    'Jag blir hellre jagad av vargar': (1987, [1987, 1991, 1983]),
    'Take Me to Your Heaven': (1999, [1999, 2003, 1995]),
    "Livin' la Vida Loca": (1999, [2003, 1995, 1999]),
    'Dancing in the Dark': (1984, [1980, 1984, 1988]),
    "Let's Dance": (1983, [1987, 1979, 1983]),
    "Stayin' Alive": (1977, [1977, 1981, 1973]),
    'September': (1978, [1982, 1974, 1978]),
    'Good Luck, Babe!': (2024, [2022, 2024, 2026]),
    'Die With a Smile': (2024, [2026, 2022, 2024]),
}


# Every question has four answers (A-D). The lists above were written with three: this adds the
# fourth wrong artist or title, and four_years() adds a fourth year.
FOURTH = {
    'Bohemian Rhapsody': 'We Are the Champions',
    'Billie Jean': 'Lionel Richie',
    'Smells Like Teen Spirit': 'Heart-Shaped Box',
    'The Look': 'Bananarama',
    'Take On Me': 'Crying in the Rain',
    'Rolling in the Deep': 'Florence + the Machine',
    'I Wanna Dance with Somebody': 'Greatest Love of All',
    'Poker Face': 'Christina Aguilera',
    'I Want It That Way': 'Larger Than Life',
    'Blinding Lights': 'Post Malone',
    'Mr. Brightside': 'When You Were Young',
    'Flowers': 'Olivia Rodrigo',
    "Don't You Worry Child": 'Greyhound',
    'Dancing On My Own': 'Icona Pop',
    'Get Lucky': 'Harder, Better, Faster, Stronger',
    'Lush Life': 'Tove Lo',
    'Shape of You': 'Thinking Out Loud',
    'Jag kommer': 'Linnea Henriksson',
    "Don't Start Now": 'New Rules',
    'Känn ingen sorg för mig Göteborg': 'Markus Krunegård',
    'All That She Wants': "Don't Turn Around",
    'Ordinary': 'Noah Kahan',
    "Livin' on a Prayer": 'Wanted Dead or Alive',
    'Lose Yourself': 'Dr. Dre',
    "Can't Get You Out of My Head": 'In Your Eyes',
    'Crazy in Love': 'Jennifer Lopez',
    'Birds of a Feather': 'Lunch',
    "Don't Stop Believin'": 'REO Speedwagon',
    'Uptown Funk': 'Late Night Feelings',
    'Golden': 'TWICE',
    'Viva la Vida': 'Travis',
    'Africa': 'Georgy Porgy',
    'Girls Just Want to Have Fun': 'Kim Wilde',
    'Like a Prayer': "Papa Don't Preach",
    'Eye of the Tiger': 'Toto',
    "It's My Life": 'Culture Beat',
    'Wonderwall': 'Live Forever',
    'Show Me Love': 'Lisa Nilsson',
    'Save Tonight': 'Christian Walz',
    'Dom andra': 'Lars Winnerbäck',
    'Lovefool': 'Carnival',
    'Single Ladies (Put a Ring on It)': 'Run the World (Girls)',
    'Seven Nation Army': 'Arctic Monkeys',
    'Crazy': 'Gorillaz',
    'Rehab': "You Know I'm No Good",
    'Firework': 'California Gurls',
    'I Love It': 'Little Jinder',
    'Wake Me Up': 'The Nights',
    'Hello': 'Set Fire to the Rain',
    'Sorry': 'Ed Sheeran',
    'Old Town Road': 'Jack Harlow',
    'Dance Monkey': 'Bad Child',
    'Cha Cha Cha': 'Baby Lasagna',
    'Hon dansar vidare i livet': 'Miss Li',
    'Svag': 'Fantasi',
    'Kung för en dag': 'Tomas Ledin',
    'Jag blir hellre jagad av vargar': 'Stockholm',
    'Take Me to Your Heaven': 'Nanne Grönvall',
    "Livin' la Vida Loca": 'Luis Miguel',
    'Dancing in the Dark': 'Hungry Heart',
    "Let's Dance": 'Simple Minds',
    "Stayin' Alive": 'Tragedy',
    'September': 'Chic',
    'Good Luck, Babe!': 'Sabrina Carpenter',
    'Die With a Smile': 'Always Remember Us This Way',
}


def four_years(right, years, number):
    """Adds one more wrong year, as far from its neighbours as the others, never in the future."""
    gap = max(2, min(abs(a - b) for a in years for b in years if a != b))
    extra = max(years) + gap if max(years) + gap <= 2026 else min(years) - gap
    place = number % 4
    out = years[:place] + [extra] + years[place:]
    assert len(set(out)) == 4 and right in out
    return out


def build_years():
    """One year question per song, for the one-device mode (game 'hit_year', ids hy-001...)."""
    rows = []
    for index, song in enumerate(SONGS):
        artist, title = song[0], song[1]
        right, years = (song[3], song[4]) if song[2] == "year" else YEARS[title]
        assert right in years and len(set(years)) == 3, title
        years = four_years(right, years, index + 1)
        rows.append({"id": f"hy-{index + 1:03d}", "game": "hit_year", "sv": f"Vilket år kom ”{title}” med {artist}?", "en": f"Which year was “{title}” by {artist} released?", "options": [str(year) for year in years], "answer": years.index(right)})
    return rows


def build():
    rows = []
    for index, song in enumerate(SONGS):
        artist, title, kind = song[0], song[1], song[2]
        number = index + 1
        if kind == "year":
            right, years = song[3], four_years(song[3], song[4], number)
            options = [str(year) for year in years]
            answer = years.index(right)
            sv, en = f"Vilket år kom ”{title}” med {artist}?", f"Which year was “{title}” by {artist} released?"
        else:
            # The right answer's place among A, B, C and D varies with the song number.
            wrong = song[3] + [FOURTH[title]]
            answer = (number * 3) % 4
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
        body = body.replace("p_number not in (0, 1, 2)", "p_number not in (0, 1, 2, 3)")
        functions.append(body)
    assert sum(body.count("hit_quiz") for body in functions) >= 5, "the quiz functions changed shape"
    assert any("(0, 1, 2, 3)" in body for body in functions), "the answer check changed shape"
    quote = lambda text: "'" + text.replace("'", "''") + "'"
    values = ",\n".join(
        f"  ({quote(row['id'])}, {quote(row['game'])}, {quote(row['sv'])}, {quote(row['en'])}, {row['answer']}, {quote(json.dumps(row['options'], ensure_ascii=False))}::jsonb, {quote(json.dumps(row['options'], ensure_ascii=False))}::jsonb)"
        for row in rows
    )
    sql = f"""-- "Hit Quiz": a music quiz on the party_* tables that works like Quiz 2026 (answers A, B, C, D;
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
    path = os.path.join(migrations, "20261229180000_hit_quiz_more_songs.sql")
    open(path, "w", encoding="utf8").write(sql)
    return path


if __name__ == "__main__":
    built = build()
    write_ts(built)
    print(f"{len(built)} songs ->", os.path.relpath(write_sql(built + build_years()), ROOT))
