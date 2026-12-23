import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react"
import calendarIconSvg from "./imports/calendar-icon.svg?raw"
import citrusFruitImage from "./imports/watercolors/oranges.png"
import pearFruitImage from "./imports/watercolors/lemons.png"
import strawberryFruitImage from "./imports/watercolors/strawberries.png"
import couplePhoto from "./imports/grasspic.jpg"
import locationIconSvg from "./imports/location-icon.svg?raw"
import orangeFlowersImage from "./imports/watercolors/orange_flowers.png"
import pinkFlowersImage from "./imports/watercolors/pink_flowers.png"
import yellowFlowersImage from "./imports/watercolors/yellow_flowers.png"

import venueIconSvg from "./imports/venue-icon.svg?raw"
import weddingLogo from "./imports/wedding-monogram.svg"
import anetPhoto from "./imports/WeddingPFP/Anet.png"
import breAnnaPhoto from "./imports/WeddingPFP/BreAnna.png"
import christinePhoto from "./imports/WeddingPFP/Christine.png"
import ctPhoto from "./imports/WeddingPFP/CT.png"
import helenPhoto from "./imports/WeddingPFP/Helen.png"
import lesliePhoto from "./imports/WeddingPFP/Leslie.png"
import lilianPhoto from "./imports/WeddingPFP/Lilian.png"
import victoriaPhoto from "./imports/WeddingPFP/Victoria.png"

import soot1 from "./imports/ghibli/soot1.png"
import soot2 from "./imports/ghibli/soot2.png"
import duck from "./imports/ghibli/duck.png"
import calcifer from "./imports/ghibli/calcifer.png"
import toto from "./imports/ghibli/toto.png"
import jiji from "./imports/ghibli/jiji.png"

import wavesPic from "./imports/Waves.png"
import frolick from "./imports/GalleryPics/1.png"
import aura from "./imports/GalleryPics/2.png"
import sprawled from "./imports/GalleryPics/3.png"
import pointing from "./imports/GalleryPics/4.png"
import reading from "./imports/GalleryPics/5.png"
import laughing from "./imports/GalleryPics/6.png"
import connections from "./imports/connections.png"

const WEDDING_DATE = new Date("2027-05-01T13:00:00-05:00").getTime()

function getCountdown() {
  const remaining = Math.max(WEDDING_DATE - Date.now(), 0)
  return {
    days: Math.floor(remaining / 86_400_000),
    hours: Math.floor((remaining / 3_600_000) % 24),
    minutes: Math.floor((remaining / 60_000) % 60),
  }
}

function useCountdown() {
  const [countdown, setCountdown] = useState(getCountdown)
  useEffect(() => {
    const timer = window.setInterval(() => setCountdown(getCountdown()), 60_000)
    return () => window.clearInterval(timer)
  }, [])
  return countdown
}

function Artwork({
  source,
  className = "",
}: {
  source: string
  className?: string
}) {
  return (
    <span
      className={`artwork ${className}`}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: source }}
    />
  )
}

function RollingFruit({
  source,
  side,
  className,
}: {
  source: string
  side: "left" | "right"
  className: string
}) {
  const fruitRef = useRef<HTMLSpanElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fruit = fruitRef.current
    if (!fruit) return

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "-5% 0px -8% 0px", threshold: 0 },
    )

    observer.observe(fruit)
    return () => observer.disconnect()
  }, [])

  return (
    <span
      ref={fruitRef}
      className={`${className} rolling-fruit-shell rolling-fruit-shell--${side} ${
        visible ? "is-visible" : ""
      }`}
      aria-hidden="true"
    >
      <img src={source} className="rolling-fruit" alt="" />
    </span>
  )
}

function Monogram({ className = "" }: { className?: string }) {
  return (
    <img src={weddingLogo} className={className} alt="" aria-hidden="true" />
  )
}

function Intro({ onComplete }: { onComplete: () => void }) {
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    const leave = window.setTimeout(() => setLeaving(true), 2600)
    const done = window.setTimeout(onComplete, 3400)
    return () => {
      window.clearTimeout(leave)
      window.clearTimeout(done)
    }
  }, [onComplete])

  const skip = () => {
    setLeaving(true)
    window.setTimeout(onComplete, 700)
  }

  return (
    <div className={`intro ${leaving ? "intro--leaving" : ""}`}>
      <img
        src={soot2}
        className="intro__flowers intro__flowers--left"
        alt=""
        aria-hidden="true"
      />
      <img
        src={orangeFlowersImage}
        className="intro__flowers intro__flowers--right"
        alt=""
        aria-hidden="true"
      />
      <img
        src={yellowFlowersImage}
        className="intro__flowers intro__flowers--top"
        alt=""
        aria-hidden="true"
      />
      <div className="intro__seal">
        <Monogram className="intro__logo" />
        <p>Chí Tài & Christine</p>
        <span>05 · 01 · 2027</span>
      </div>
      <button className="intro__skip" onClick={skip} type="button">
        Skip intro
      </button>
    </div>
  )
}

const navLinks = [
  ["Details", "details"],
  ["Wedding Party", "wedding-party"],
  ["Gallery", "gallery"],
  ["Play", "play-a-game"],
  ["FAQ", "faq"],
]

function Nav({ musicControl }: { musicControl?: ReactNode }) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    onScroll()
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <nav className={`nav ${scrolled ? "nav--scrolled" : ""}`}>
      <a
        href="#home"
        className="nav__brand"
        aria-label="Chi Tai and Christine, home"
      >
        <Monogram />
        <span className="nav__name">Chí Tài & Christine</span>
      </a>
      <div className={`nav__links ${open ? "nav__links--open" : ""}`}>
        {navLinks.map(([label, id]) => (
          <a href={`#${id}`} key={id} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href="#rsvp"
          className="pill pill--small"
          onClick={() => setOpen(false)}
        >
          RSVP
        </a>
        {musicControl}
      </div>
      <button
        className={`menu-button ${open ? "menu-button--open" : ""}`}
        type="button"
        aria-label="Toggle navigation"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        <span />
        <span />
        <span />
      </button>
    </nav>
  )
}

const MUSIC_AUDIO_URL = `${import.meta.env.BASE_URL}wedding-music.mp3`

function VinylRecord({ playing }: { playing: boolean }) {
  return (
    <svg
      className="size-full motion-safe:animate-spin"
      style={{ animationDuration: "4s", animationPlayState: playing ? "running" : "paused" }}
      viewBox="0 0 48 48"
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="23" fill="#242b25" stroke="#111a13" strokeWidth="2" />
      <g fill="none" stroke="#555e52" strokeWidth=".65">
        {[12, 15, 18, 21].map((radius) => <circle key={radius} cx="24" cy="24" r={radius} />)}
      </g>
      <path d="M7.5 16A18.5 18.5 0 0 1 19 6.2m10 35.6a18.5 18.5 0 0 0 11.5-9.8" fill="none" stroke="#959b89" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M11 19a14 14 0 0 1 7-7m12 24a14 14 0 0 0 7-7" fill="none" stroke="#747e71" strokeWidth="1.1" strokeLinecap="round" />
      <circle cx="24" cy="24" r="9.6" fill="var(--blush)" />
      <path d="M17.5 24a6.5 6.5 0 0 1 6.5-6.5m0 13a6.5 6.5 0 0 0 6.5-6.5" fill="none" stroke="#a4464c" strokeWidth=".8" strokeLinecap="round" />
      <circle cx="24" cy="24" r="1.6" fill="#242b25" />
    </svg>
  )
}

function WeddingNavigation({ musicAvailable }: { musicAvailable: boolean }) {
  const [playback, setPlayback] = useState({ active: false, spinning: false })
  const [musicError, setMusicError] = useState(false)
  const audio = useRef<HTMLAudioElement>(null)

  function resetPlayback() {
    setPlayback({ active: false, spinning: false })
  }

  function showMusicError() {
    resetPlayback()
    setMusicError(true)
  }

  function toggleMusic() {
    const track = audio.current
    if (!track) return
    if (!track.paused && !track.ended) {
      track.pause()
      return
    }
    setMusicError(false)
    if (track.error) track.load()
    void track.play().catch((error: unknown) => {
      if (!(error instanceof DOMException && error.name === "AbortError")) showMusicError()
    })
  }

  function musicButton(className: string) {
    const label = playback.active ? "Pause music" : "Play music"
    return (
      <button
        type="button"
        className={`size-12 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--theme-ink)] shadow-sm hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--theme-ink)] ${className}`}
        aria-label={label}
        title={label}
        aria-describedby={musicError ? "wedding-music-error" : undefined}
        onClick={toggleMusic}
      >
        <VinylRecord playing={playback.spinning} />
        <span className="absolute -right-0.5 -bottom-0.5 grid size-6 place-items-center rounded-full border border-[var(--theme-ink)] bg-[var(--theme-gardenia)] text-[var(--theme-ink)]" aria-hidden="true">
          <svg className="size-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {playback.active ? (
              <path d="M9 6v12m6-12v12" strokeWidth="3" />
            ) : (
              <path d="m9 5 11 7-11 7Z" fill="currentColor" />
            )}
          </svg>
        </span>
      </button>
    )
  }

  return (
    <>
      <Nav musicControl={musicAvailable && musicButton("relative inline-flex [@media(max-width:850px)]:hidden")} />
      {musicAvailable && musicButton("fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-[45] hidden shadow-[var(--shadow)] [@media(max-width:850px)]:inline-flex")}
      <audio
        ref={audio}
        src={MUSIC_AUDIO_URL}
        preload="none"
        onPlay={() => setPlayback({ active: true, spinning: false })}
        onPlaying={() => setPlayback({ active: true, spinning: true })}
        onWaiting={(event) => setPlayback({ active: !event.currentTarget.paused, spinning: false })}
        onPause={resetPlayback}
        onEnded={resetPlayback}
        onError={showMusicError}
      />
      {musicAvailable && musicError && (
        <p
          id="wedding-music-error"
          role="status"
          className="fixed top-20 right-4 z-[45] m-0 max-w-[calc(100%-2rem)] rounded-lg border border-[var(--line)] bg-[var(--paper)] px-3 py-2 text-sm text-[var(--theme-ink)] shadow-sm [@media(max-width:850px)]:top-auto [@media(max-width:850px)]:bottom-[calc(max(1rem,env(safe-area-inset-bottom))+3.5rem)]"
        >
          Music couldn’t play. Tap the record to try again.
        </p>
      )}
    </>
  )
}
function Hero() {
  const { days, hours, minutes } = useCountdown()
  return (
    <header className="hero paper-grain" id="home">
      <RollingFruit
        source={soot1}
        side="left"
        className="hero__citrus hero__citrus--left"
      />
      <RollingFruit
        source={jiji}
        side="right"
        className="hero__citrus hero__citrus--right"
      />
      <div className="hero__copy">
        <p className="eyebrow">Welcome to our wedding website</p>
        <h1>
          Chí Tài <em>&</em>
          <strong>Christine</strong>
        </h1>
        <p className="hero__tagline">something corny</p>
        <div className="hero__date">
          <span>Saturday</span>
          <b>1 May 2027</b>
          <span>Oklahoma City</span>
        </div>
      </div>
      <div className="polaroid hero__photo">
        <span className="tape" />
        <img src={wavesPic} alt="Chi Tai and Christine together" />
        <p>wow what a cool pic ♡</p>
      </div>
      <div
        className="countdown"
        aria-label={`${days} days, ${hours} hours, ${minutes} minutes until the wedding`}
      >
        <p className="countdown__title">Countdown</p>
        <div className="countdown__items">
          {[
            [days, "days"],
            [String(hours).padStart(2, "0"), "hours"],
            [String(minutes).padStart(2, "0"), "minutes"],
          ].map(([value, label], index) => (
            <div
              className={`countdown__item countdown__item--${index + 1}`}
              key={label}
            >
              <b>{value}</b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

const eventDetails = [
  {
    icon: calendarIconSvg,
    label: "Wedding Ceremony",
    time: "2:00 PM",
    title: "St. Andrew Dũng Lạc Catholic Church",
    address: "3115 SW 59th St, Oklahoma City, OK 73159",
  },
  {
    icon: calendarIconSvg,
    label: "Coctail Hour",
    time: "5:00-6:00 PM",
    title: "Civic Center Music Hall",
    address: "201 N Walker Ave, Oklahoma City, OK 73102",
  },
  {
    icon: venueIconSvg,
    label: "Reception",
    time: "6:00–11:00 PM",
    title: "Civic Center Music Hall",
    address: "201 N Walker Ave, Oklahoma City, OK 73102",
  },
]

const RECEPTION_PARKING_MAP = `${import.meta.env.BASE_URL}reception-parking-map.png`

function ReceptionParkingMap() {
  const [mapUnavailable, setMapUnavailable] = useState(false)

  return (
    <figure className="mt-4 grid gap-3 rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-3 text-[var(--theme-ink)] sm:p-4">
      <figcaption className="text-sm font-semibold">Civic Center Music Hall reception parking map</figcaption>
      {mapUnavailable ? (
        <p role="status" className="text-sm">The map preview couldn’t load. You can still use the parking notes below.</p>
      ) : (
        <img
          src={RECEPTION_PARKING_MAP}
          width={4000}
          height={3091}
          loading="lazy"
          onError={() => setMapUnavailable(true)}
          className="h-auto w-full rounded-xl"
          alt="Annotated overhead map of Civic Center Music Hall with street parking highlighted in yellow, no-parking lots marked in red, and the front box office marked in blue."
        />
      )}
      <p className="text-sm leading-relaxed">
        Street parking is highlighted along Couch Drive and Colcord Drive. Please avoid the lots marked “Parking Not Permitted.” The front box office is marked on Channing Drive.
      </p>
      <a
        href={RECEPTION_PARKING_MAP}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-11 w-fit items-center rounded text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-ink)]"
      >
        Open full-size map<span className="sr-only"> (opens in a new tab)</span>
      </a>
    </figure>
  )
}

function Details() {
  return (
    <section className="details section scallop" id="details">
      <RollingFruit
        source={duck}
        side="left"
        className="details__pear"
      />
      <div className="section-heading">
        <p className="eyebrow">Where & when</p>
        <h2>the wedding day</h2>
        <p>Saturday, 1 May 2027 · Oklahoma City, Oklahoma</p>
      </div>
      <div className="details__grid">
        {eventDetails.map((detail, index) => (
          <article
            className={`event-card event-card--${index + 1}`}
            key={detail.label}
          >
            <Artwork source={detail.icon} />
            <p className="eyebrow">{detail.label}</p>
            <b>{detail.time}</b>
            <h3>{detail.title}</h3>
            <p>{detail.address}</p>
            {index === 2 && <small></small>}
          </article>
        ))}
      </div>
    </section>
  )
}

type WeddingPartyMember = {
  name: string
  role: string
  image?: string
}

const bridesParty: WeddingPartyMember[] = [
  { name: "Victoria Sestak", role: "Matron of Honor", image: victoriaPhoto },
  { name: "Lilian Hoàng", role: "Maid of Honor", image: lilianPhoto },
  { name: "Helen McGlauflin", role: "Bridesmaid", image: helenPhoto },
  { name: "BreAnna Lê", role: "Bridesmaid", image: breAnnaPhoto },
  { name: "Anet Zacharia", role: "Bridesmaid", image: anetPhoto },
  { name: "Leslie Phạm", role: "Bridesmaid", image: lesliePhoto },
]

const groomsParty: WeddingPartyMember[] = [
  { name: "David Emesiani", role: "Best Man" },
  { name: "Long Phạm", role: "Groomsman" },
  { name: "Lan Phạm", role: "Groomsman" },
  { name: "Andy Phamille", role: "Groomsman" },
  { name: "Tony Phamille", role: "Groomsman" },
  { name: "Danny Phạm", role: "Groomsman" },
]

type WeddingPartySide = "bride" | "groom"

function WeddingParty() {
  const [expandedSides, setExpandedSides] =
    useState<Record<WeddingPartySide, boolean>>({
      bride: false,
      groom: false,
    })

  const renderSide = (
    side: WeddingPartySide,
    coupleName: string,
    coupleRole: string,
    coupleImage: string,
    members: WeddingPartyMember[],
  ) => {
    const isExpanded = expandedSides[side]

    return (
      <div
        className={`party-side party-side--${side} ${
          isExpanded ? "is-expanded" : ""
        }`}
      >
        <div className="party-side__web" aria-hidden="true" />
        <button
          className="party-couple"
          type="button"
          aria-expanded={isExpanded}
          aria-controls={`${side}-attendants`}
          onClick={() =>
            setExpandedSides((current) => ({
              ...current,
              [side]: !current[side],
            }))
          }
        >
          <img src={coupleImage} alt={coupleName} />
          <span className="party-couple__label">
            <b>{coupleName}</b>
            <small>{coupleRole} · tap to meet their side</small>
          </span>
        </button>
        <div
          className="party-attendants"
          id={`${side}-attendants`}
          aria-hidden={!isExpanded}
        >
          {members.map((member, index) => (
            <button
              className={`party-person party-person--${index + 1}`}
              type="button"
              tabIndex={isExpanded ? 0 : -1}
              aria-label={`${member.name}, ${member.role}`}
              key={`${member.role}-${index}`}
            >
              {member.image ? (
                <img src={member.image} alt="" loading="lazy" />
              ) : (
                <span className="party-person__placeholder" aria-hidden="true">
                  {member.name
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </span>
              )}
              <span className="party-person__label">
                <b>{member.name}</b>
                <small>{member.role}</small>
              </span>
            </button>
          ))}
        </div>
      </div>
    )
  }

  return (
    <section className="wedding-party section" id="wedding-party">
      <RollingFruit
        source={toto}
        side="right"
        className="wedding-party__fruit"
      />
      <div className="section-heading">
        <p className="eyebrow">Our favorite people</p>
        <h2>meet the wedding party</h2>
        <p>
          Choose the bride or groom to reveal their side of the celebration.
        </p>
      </div>
      <div className="party-web">
        {renderSide(
          "bride",
          "Christine",
          "Bride",
          christinePhoto,
          bridesParty,
        )}
        <div className="party-web__heart" aria-hidden="true">
          <Monogram />
        </div>
        {renderSide("groom", "Chí Tài", "Groom", ctPhoto, groomsParty)}
      </div>
      <p className="party-hint">
        Hover or focus on each portrait to see their name and role.
      </p>
    </section>
  )
}

const galleryPhotos = [
  {
    src: couplePhoto,
    alt: "Chi Tai and Christine together",
    caption: "The two of us",
  },
  {
    src: frolick,
    alt: "Image of Couple frolicking",
    caption: "Take Time to Frolic",
  },
  {
    src: aura,
    alt: "Couple aura farming on the beach",
    caption: "Aura Farming",
  },
  {
    src: sprawled,
    alt: "Chi Tai and Christine sprawled on a grassy field",
    caption: "Together Forever",
  },
  {
    src: pointing,
    alt: "Chi Tai and Christine looking at the sunset",
    caption: "The Future Looks Bright",
  },
  {
    src: reading,
    alt: "Chi Tai reading to Christine",
    caption: "The story of Us",
  },
  {
    src: laughing,
    alt: "Chi Tai and Christine Laughing",
    caption: "This guy got Jokes",
  },
]

function Gallery() {
  return (
    <section className="gallery section" id="gallery">
      <RollingFruit
        source={soot2}
        side="right"
        className="gallery__cherries"
      />
      <div className="section-heading">
        <p className="eyebrow">A few favorites</p>
        <h2>our moments</h2>
      </div>
      <div className="gallery__grid">
        {galleryPhotos.map((photo, index) => (
          <figure
            className={`polaroid gallery__photo gallery__photo--${index + 1}`}
            key={`${photo.caption}-${index}`}
          >
            <span className="tape" />
            <img src={photo.src} alt={photo.alt} loading="lazy" />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

const connectionGroups = [
  {
    key: "CC initialism",
    title: "CC initialism",
    words: ["Chí Tài, Christine", "Civic Center", "Con Chúa", "Cute Couple"],
    className: "coral",
  },
  {
    key: "Things We Look Forward To",
    title: "Things We Look Forward To",
    words: [
      "Living Together",
      "Seeing Each Other Every Day",
      "Getting Dogs",
      "Hosting You!",
    ],
    className: "green",
  },
  {
    key: "Marry Me / Marry You",
    title: "Marry Me / Marry You",
    words: ["Bruno Mars", "Chicken", "Jason Derulo", "Train"],
    className: "orange",
  },
  {
    key: "Things We Will Have At Our Wedding",
    title: "Things We Will Have At Our Wedding",
    words: ["Live Music", "Matcha", "Lion Dancing", "Tears"],
    className: "yellow",
  },
]

const shuffledWords = () =>
  connectionGroups
    .flatMap((group) => group.words)
    .sort(() => Math.random() - 0.5)

function ConnectionsGame() {
  const [words, setWords] = useState(shuffledWords)
  const [selected, setSelected] = useState<string[]>([])
  const [solved, setSolved] = useState<string[]>([])
  const [mistakes, setMistakes] = useState(4)
  const [lost, setLost] = useState(false)
  const [message, setMessage] = useState(
    "Select four words that share a connection.",
  )
  const won = solved.length === connectionGroups.length && !lost
  const remaining = words.filter(
    (word) =>
      !connectionGroups.some(
        (group) => solved.includes(group.key) && group.words.includes(word),
      ),
  )

  const choose = (word: string) => {
    if (won || lost) return
    setSelected((current) =>
      current.includes(word)
        ? current.filter((item) => item !== word)
        : current.length < 4
          ? [...current, word]
          : current,
    )
    setMessage("Select four words that share a connection.")
  }

  const submit = () => {
    if (selected.length !== 4) return
    const match = connectionGroups.find(
      (group) =>
        !solved.includes(group.key) &&
        group.words.every((word) => selected.includes(word)),
    )
    if (match) {
      const next = [...solved, match.key]
      setSolved(next)
      setSelected([])
      setMessage(
        next.length === 4
          ? "Perfect! You found every connection."
          : "Connection found!",
      )
      return
    }
    const oneAway = connectionGroups.some(
      (group) =>
        !solved.includes(group.key) &&
        group.words.filter((word) => selected.includes(word)).length === 3,
    )
    const next = mistakes - 1
    setMistakes(next)
    setSelected([])
    setMessage(
      next === 0
        ? "So close! Here are the remaining groups."
        : oneAway
          ? "One away…"
          : "Not quite—try again.",
    )
    if (next === 0) {
      setLost(true)
      setSolved(connectionGroups.map((group) => group.key))
    }
  }

  const reset = () => {
    setWords(shuffledWords())
    setSelected([])
    setSolved([])
    setMistakes(4)
    setLost(false)
    setMessage("Select four words that share a connection.")
  }

  return (
    <section className="game section scallop" id="play-a-game">
      <RollingFruit
        source={calcifer}
        side="left"
        className="game__fruit"
      />
      <div className="section-heading">
        <p className="eyebrow">A little interlude</p>
        <h2>make the connection</h2>
        <p className="game__instructions">
          How to Play: Select four tiles that share a connection, then choose Submit. Find
          all four groups to complete the picture.
        </p>
      </div>
      <div className="game-board">
        <div
          className={`solved-groups ${
            solved.length ? "solved-groups--revealing" : ""
          }`}
          style={
            solved.length
              ? { backgroundImage: `url(${connections})` }
              : undefined
          }
        >
          {connectionGroups
            .filter((group) => solved.includes(group.key))
            .map((group) => (
              <div
                className={`solved-group ${group.className}`}
                key={group.key}
              >
                <div>
                  <b>{group.title}</b>
                  <span>{group.words.join(" · ")}</span>
                </div>
              </div>
            ))}
        </div>
        {!won && !lost && (
          <div className="word-grid">
            {remaining.map((word) => (
              <button
                type="button"
                className={selected.includes(word) ? "selected" : ""}
                aria-pressed={selected.includes(word)}
                onClick={() => choose(word)}
                key={word}
              >
                {word}
              </button>
            ))}
          </div>
        )}
        <p className="game__message" aria-live="polite">
          {message}
        </p>
        {!won && !lost ? (
          <>
            <div className="mistakes">
              <span>Mistakes remaining</span>
              {[0, 1, 2, 3].map((index) => (
                <i className={index < mistakes ? "filled" : ""} key={index} />
              ))}
            </div>
            <div className="game__actions">
              <button
                type="button"
                className="pill pill--outline"
                onClick={() => setSelected([])}
              >
                Deselect all
              </button>
              <button
                type="button"
                className="pill"
                disabled={selected.length !== 4}
                onClick={submit}
              >
                Submit
              </button>
            </div>
          </>
        ) : (
          <button type="button" className="pill" onClick={reset}>
            Play again
          </button>
        )}
      </div>
    </section>
  )
}

const faqItems = [
  {
    question: "Where can we stay?",
    answer:
      "We have reserved a block of rooms at Fordson Hotel. Please book through our hotel link by 1 April 2027 to receive our group discount rate.",
    linkPlaceholder: "Hotel booking link coming soon",
  },
   {
    question: "Do I have to be Catholic or religious to attend the ceremony?",
    answer:
      "No, not at all! Everyone is absolutely welcome, and we would love you to be present for the wedding Mass. It is such a special and meaningful part of our marriage celebration, and sharing this moment with the people we love most would make it even more memorable.",
  },
  {
    question: "What time should I arrive?",
    answer:
      "Our wedding Mass begins promptly at 2:00 PM. We recommend arriving 15–30 minutes early to park, settle in, and grab a seat.",
  },
  {
    question: "What is the dress code?",
    answer:
      "The dress code is cocktail, formal, or traditional! Feel free to wear an áo dài for the ceremony, reception, or both. We are leaning into a beautiful, bright palette and would love for our guests to look extra springy, summery, and colorful, so feel free to wear any color you’d like! The only request we have is to leave the white to the bride and groom.",
  },
  {
    question: "Can I bring a +1?",
    answer:
      "We have a strict guest limit to stay within our venue capacity. Your invitation will explicitly name everyone invited (for example, “John Pham & Guest” or just “John Pham”). Thank you for understanding!",
  },
 {
    question: "Is there parking at the venue?",
    answer:
      "Yes, free parking is available on-site at the venue. A map of parking options around the building is shown below. The yellow highlighted areas indicate public parking locations, but please note that spaces are limited. We highly recommend carpooling with other guests if you are able! If there are no more available spots surrounding the building, parking anywhere in the downtown area is free on weekends, so don't worry about paying a meter, you might just have to walk a bit :)",
    hasMapPlaceholder: true,
  },
]

function FAQ() {
  return (
    <section className="faq section" id="faq">
      <div className="section-heading">
        <p className="eyebrow">Good to know</p>
        <h2>frequently asked questions</h2>
        <p>Everything you need to celebrate with us.</p>
      </div>
      <div className="faq__list">
        {faqItems.map((item, index) => (
          <details className="faq__item" key={item.question} open={index === 0}>
            <summary>
              <span>{item.question}</span>
              <span className="faq__plus" aria-hidden="true" />
            </summary>
            <div className="faq__answer">
              <p>{item.answer}</p>
              {item.linkPlaceholder && (
                <span className="faq__link-placeholder">
                  {item.linkPlaceholder}
                </span>
              )}
              {item.showParkingMap && <ReceptionParkingMap />}
            </div>
          </details>
        ))}
      </div>
    </section>
  )
}

type OursvpInitOptions = {
  element: HTMLElement | null
  eventId: string
  showBackBtn: boolean
  language: string
}

type OursvpFunction = {
  (command: "init", options: OursvpInitOptions): void
  q?: [string, OursvpInitOptions][]
}

declare global {
  interface Window {
    oursvp?: OursvpFunction
    "loaded-oursvp"?: boolean
  }
}

const RSVP_STYLE_PROPERTIES = {
  "--bg-color": "#F0EDE1",
  "--text-color": "#3F4B36",
  "--heading-color": "#2F3A2B",
  "--date-color": "#6E7A5C",
  "--accent-color": "#5A6B4F",
  "--button-bg-color": "transparent",
  "--button-text-color": "#2F3A2B",
  "--border-color": "#8FA080",
  "--button-shape": "999px",
  "--button-border-width": "1px",
}

const RSVP_FALLBACK_URL =
  "https://www.oursvp.app/events?id=wmclxgHmG5z3Nbh7PNDD&bgColor=F0EDE1&textColor=3F4B36&headingColor=2F3A2B&dateColor=6E7A5C&accentColor=5A6B4F&buttonBgColor=transparent&buttonTextColor=2F3A2B&buttonBorderColor=8FA080&buttonBorderRadius=999&buttonBorderWidth=1"

// This shared code only controls visibility on the wedding site.
const RSVP_PASSWORD = "2027"

function OursvpWidget() {
  const [refreshCount, setRefreshCount] = useState(0)

  useEffect(() => {
    const widgetElement = document.getElementById("rsvp-widget")
    const bodyStyle = document.body.style
    const previousStyles = Object.fromEntries(
      Object.keys(RSVP_STYLE_PROPERTIES).map((property) => [
        property,
        bodyStyle.getPropertyValue(property),
      ]),
    )

    Object.entries(RSVP_STYLE_PROPERTIES).forEach(([property, value]) => {
      bodyStyle.setProperty(property, value)
    })

    document.getElementById("oursvp-widget-script")?.remove()

    if (!document.getElementById("widget-oursvp")) {
      if (!window.oursvp || !window.oursvp.q) {
        const queuedOursvp = ((
          command: "init",
          options: OursvpInitOptions,
        ) => {
          queuedOursvp.q = queuedOursvp.q || []
          queuedOursvp.q.push([command, options])
        }) as OursvpFunction
        window.oursvp = queuedOursvp
      }

      window.oursvp("init", {
        element: widgetElement,
        eventId: "wmclxgHmG5z3Nbh7PNDD",
        showBackBtn: false,
        language: "english",
      })

      if (!document.getElementById("oursvp")) {
        const script = document.createElement("script")
        script.id = "oursvp"
        script.src = "https://www.oursvp.app/widget/widget.js"
        script.async = true
        const firstScript = document.getElementsByTagName("script")[0]
        firstScript.parentNode?.insertBefore(script, firstScript)
      }
    }

    return () => {
      document.getElementById("widget-oursvp")?.remove()
      document.getElementById("oursvp")?.remove()
      delete window.oursvp
      delete window["loaded-oursvp"]

      Object.entries(previousStyles).forEach(([property, value]) => {
        if (value) bodyStyle.setProperty(property, value)
        else bodyStyle.removeProperty(property)
      })
    }
  }, [refreshCount])

  return (
    <>
      <div id="rsvp-widget" aria-label="Wedding RSVP form" />
      <button
        className="rsvp__refresh"
        type="button"
        onClick={() => setRefreshCount((current) => current + 1)}
      >
        Refresh RSVP form
      </button>
    </>
  )
}

function RSVP() {
  const [unlocked, setUnlocked] = useState(false)
  const [incorrect, setIncorrect] = useState(false)
  const passwordInput = useRef<HTMLInputElement>(null)
  const formHeading = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    if (unlocked) formHeading.current?.focus()
  }, [unlocked])

  function unlockRsvp(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const password = new FormData(event.currentTarget).get("password")
    if (typeof password === "string" && password.trim() === RSVP_PASSWORD) {
      setUnlocked(true)
      return
    }
    setIncorrect(true)
    passwordInput.current?.focus()
  }

  return (
    <section className="rsvp section" id="rsvp">
      <div className="rsvp__card">
        <div className="rsvp__intro">
          <p className="eyebrow">Kindly reply</p>
          <h2>Will you join us?</h2>
          <p>
            We would be honored to celebrate with you. Please send your reply by
            April 1, 2027.
          </p>
          <Monogram />
        </div>
        <div className="rsvp__widget">
          {unlocked ? (
            <>
              <h3
                ref={formHeading}
                tabIndex={-1}
                className="mb-4 text-center font-[var(--font-display)] text-lg outline-offset-4"
              >
                Wedding RSVP form
              </h3>
              <OursvpWidget />
              <p className="rsvp__fallback">
                Having trouble with the form?{" "}
                <a href={RSVP_FALLBACK_URL} target="_blank" rel="noreferrer">
                  Open RSVP in a new tab
                </a>
                .
              </p>
            </>
          ) : (
            <form
              className="mx-auto grid w-full max-w-sm gap-4 rounded-2xl border border-[var(--line)] bg-[var(--paper-light)] p-4 sm:p-6"
              onSubmit={unlockRsvp}
            >
              <p id="rsvp-password-help" className="text-sm leading-relaxed">
                Enter the RSVP password to open the form.
              </p>
              <div className="grid min-w-0 gap-2">
                <label htmlFor="rsvp-password" className="text-sm font-semibold">
                  RSVP password
                </label>
                <input
                  ref={passwordInput}
                  id="rsvp-password"
                  name="password"
                  type="password"
                  autoComplete="off"
                  required
                  aria-invalid={incorrect}
                  aria-describedby={`rsvp-password-help${incorrect ? " rsvp-password-error" : ""}`}
                  onChange={() => setIncorrect(false)}
                  className="min-h-11 w-full min-w-0 rounded-lg border border-[var(--theme-moss)] bg-[var(--paper)] px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-ink)]"
                />
                {incorrect && (
                  <p id="rsvp-password-error" role="alert" className="text-sm text-[#9b2634]">
                    That password didn’t match. Please try again.
                  </p>
                )}
              </div>
              <button
                type="submit"
                className="min-h-11 cursor-pointer rounded-full bg-[var(--theme-ink)] px-4 py-2 text-sm font-semibold text-[var(--theme-gardenia)] hover:bg-[#3d5842] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--theme-ink)]"
              >
                Unlock RSVP
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer>
      <Monogram />
      <h2>Chí Tài & Christine</h2>
      <p>1 May 2027 · Oklahoma City, Oklahoma</p>
      <span>Made with love for our favorite people</span>
    </footer>
  )
}

export default function App() {
  const [introComplete, setIntroComplete] = useState(false)
  return (
    <>
      {!introComplete && <Intro onComplete={() => setIntroComplete(true)} />}
      <WeddingNavigation musicAvailable={introComplete} />
      <main>
        <Hero />
        <Details />
        <WeddingParty />
        <Gallery />
        <ConnectionsGame />
        <FAQ />
        <RSVP />
      </main>
      <Footer />
    </>
  )
}
