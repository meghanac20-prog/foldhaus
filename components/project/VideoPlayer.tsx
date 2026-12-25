'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

// Custom controls instead of the browser's own: native controls can't be tuned and on
// iPad / iPhone they dim the whole video for ~3 s after every tap.
const HIDE_AFTER_MS = 1000

type FsDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void }
type FsElement = HTMLElement & { webkitRequestFullscreen?: () => void }
type FsVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void }

const fullscreenElement = () => {
  const d = document as FsDocument
  return d.fullscreenElement ?? d.webkitFullscreenElement ?? null
}

function formatTime(s: number) {
  if (!Number.isFinite(s) || s < 0) s = 0
  const m = Math.floor(s / 60)
  const sec = Math.floor(s % 60)
  return `${m}:${String(sec).padStart(2, '0')}`
}

export default function VideoPlayer({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const hideTimer = useRef<number | undefined>(undefined)
  const pointerType = useRef<string>('mouse')
  const hoveringBar = useRef(false)
  const scrubbing = useRef(false)

  const [ratio, setRatio] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [volume, setVolume] = useState(1)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(0)
  const [visible, setVisible] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)

  /** Show the controls, then hide them again after a short pause (only while playing). */
  const poke = useCallback(() => {
    setVisible(true)
    window.clearTimeout(hideTimer.current)
    hideTimer.current = window.setTimeout(() => {
      const v = videoRef.current
      if (v && !v.paused && !hoveringBar.current && !scrubbing.current) setVisible(false)
    }, HIDE_AFTER_MS)
  }, [])

  const togglePlay = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.paused || v.ended) v.play().catch(() => {})
    else v.pause()
  }, [])

  const toggleMute = useCallback(() => {
    const v = videoRef.current
    if (!v) return
    if (v.muted || v.volume === 0) {
      v.muted = false
      if (v.volume === 0) v.volume = 1
    } else {
      v.muted = true
    }
  }, [])

  const toggleFullscreen = useCallback(() => {
    const d = document as FsDocument
    const wrap = wrapRef.current as FsElement | null
    const v = videoRef.current as FsVideo | null
    if (!wrap || !v) return
    if (fullscreenElement()) {
      if (d.exitFullscreen) d.exitFullscreen().catch(() => {})
      else d.webkitExitFullscreen?.()
      return
    }
    // iPad / desktop: fullscreen the wrapper so our controls come along.
    // iPhone: only the video itself can go fullscreen (with the system player).
    if (wrap.requestFullscreen) wrap.requestFullscreen().catch(() => v.webkitEnterFullscreen?.())
    else if (wrap.webkitRequestFullscreen) wrap.webkitRequestFullscreen()
    else v.webkitEnterFullscreen?.()
  }, [])

  // Video element events → state
  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.defaultMuted = true // autoplay is only allowed while muted

    const onMeta = () => {
      if (v.videoWidth && v.videoHeight) setRatio(v.videoWidth / v.videoHeight)
      setDuration(Number.isFinite(v.duration) ? v.duration : 0)
    }
    const onPlay = () => { setPlaying(true); poke() }
    const onPause = () => {
      setPlaying(false)
      window.clearTimeout(hideTimer.current)
      setVisible(true) // controls stay up whenever the video isn't playing
    }
    const onVolume = () => { setMuted(v.muted || v.volume === 0); setVolume(v.volume) }
    const onTime = () => { if (!scrubbing.current) setCurrent(v.currentTime) }

    if (v.readyState >= 1) onMeta()
    v.addEventListener('loadedmetadata', onMeta)
    v.addEventListener('durationchange', onMeta)
    v.addEventListener('play', onPlay)
    v.addEventListener('pause', onPause)
    v.addEventListener('ended', onPause)
    v.addEventListener('volumechange', onVolume)
    v.addEventListener('timeupdate', onTime)
    v.addEventListener('seeked', onTime)
    return () => {
      v.removeEventListener('loadedmetadata', onMeta)
      v.removeEventListener('durationchange', onMeta)
      v.removeEventListener('play', onPlay)
      v.removeEventListener('pause', onPause)
      v.removeEventListener('ended', onPause)
      v.removeEventListener('volumechange', onVolume)
      v.removeEventListener('timeupdate', onTime)
      v.removeEventListener('seeked', onTime)
    }
  }, [poke])

  // Smooth progress while playing (timeupdate only fires ~4 times a second)
  useEffect(() => {
    if (!playing) return
    let raf = 0
    const tick = () => {
      const v = videoRef.current
      if (v && !scrubbing.current) setCurrent(v.currentTime)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  // Fullscreen state, keyboard shortcuts, cleanup
  useEffect(() => {
    const onFs = () => setIsFullscreen(fullscreenElement() === wrapRef.current)
    document.addEventListener('fullscreenchange', onFs)
    document.addEventListener('webkitfullscreenchange', onFs)

    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const el = document.activeElement as HTMLElement | null
      const tag = el?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || el?.isContentEditable) return
      const key = e.key.toLowerCase()
      if ((key === ' ' && tag !== 'BUTTON' && tag !== 'A') || key === 'k') {
        e.preventDefault()
        togglePlay()
        poke()
      } else if (key === 'm') {
        toggleMute()
        poke()
      } else if (key === 'f') {
        toggleFullscreen()
      }
    }
    window.addEventListener('keydown', onKey)

    const wrap = wrapRef.current
    return () => {
      document.removeEventListener('fullscreenchange', onFs)
      document.removeEventListener('webkitfullscreenchange', onFs)
      window.removeEventListener('keydown', onKey)
      window.clearTimeout(hideTimer.current)
      if (wrap && fullscreenElement() === wrap) {
        const d = document as FsDocument
        if (d.exitFullscreen) d.exitFullscreen().catch(() => {})
        else d.webkitExitFullscreen?.()
      }
    }
  }, [poke, togglePlay, toggleMute, toggleFullscreen])

  const showControls = visible || !playing

  return (
    // Size the frame to the video's own shape (container query units against the stage),
    // so the control bar sits on the video and not across the whole stage.
    <div className="absolute inset-0 flex items-center justify-center [container-type:size]">
      <div
        ref={wrapRef}
        data-player
        className={`relative max-h-full max-w-full overflow-hidden bg-black [&:fullscreen]:flex [&:fullscreen]:items-center [&:-webkit-full-screen]:flex [&:-webkit-full-screen]:items-center ${showControls ? '' : 'cursor-none'}`}
        style={
          ratio
            ? { aspectRatio: String(ratio), width: `min(100cqw, calc(100cqh * ${ratio}))` }
            : { width: '100%', height: '100%' }
        }
        onPointerMove={e => { if (e.pointerType === 'mouse') poke() }}
      >
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-label={label}
          className="block h-full w-full object-contain"
          onPointerDown={e => { pointerType.current = e.pointerType }}
          onClick={() => {
            // On touch screens the first tap only brings the controls back
            if (pointerType.current !== 'mouse' && !showControls) { poke(); return }
            togglePlay()
            poke()
          }}
        />

        {/* Control bar: no dimming of the picture, just a soft strip behind the controls */}
        <div
          data-no-swipe
          className={`absolute inset-x-0 bottom-0 px-[12px] pb-[6px] pt-[28px] transition-opacity duration-200 ${showControls ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          style={{ background: 'linear-gradient(to top, rgba(20,20,19,0.6), rgba(20,20,19,0))' }}
          onPointerEnter={e => { if (e.pointerType === 'mouse') hoveringBar.current = true }}
          onPointerLeave={e => { if (e.pointerType === 'mouse') { hoveringBar.current = false; poke() } }}
        >
          <input
            type="range"
            min={0}
            max={duration || 0}
            step="any"
            value={Math.min(current, duration || 0)}
            aria-label="Seek"
            aria-valuetext={`${formatTime(current)} of ${formatTime(duration)}`}
            disabled={!duration}
            className="block h-[20px] w-full cursor-pointer accent-[#F7F7F7] disabled:cursor-default"
            onPointerDown={() => { scrubbing.current = true; poke() }}
            onPointerUp={() => { scrubbing.current = false; poke() }}
            onPointerCancel={() => { scrubbing.current = false; poke() }}
            onChange={e => {
              const v = videoRef.current
              if (!v) return
              const t = Number(e.target.value)
              v.currentTime = t
              setCurrent(t)
              poke()
            }}
          />

          <div className="flex items-center gap-[4px] text-[#F7F7F7]">
            <CtrlButton label={playing ? 'Pause' : 'Play'} onClick={() => { togglePlay(); poke() }}>
              {playing ? <PauseIcon /> : <PlayIcon />}
            </CtrlButton>
            <span className="ml-[4px] text-[11px] tabular-nums tracking-[0.04em] text-[rgba(247,247,247,0.85)]">
              {formatTime(current)} / {formatTime(duration)}
            </span>
            <span className="flex-1" />
            <CtrlButton label={muted ? 'Unmute' : 'Mute'} onClick={() => { toggleMute(); poke() }}>
              {muted ? <MutedIcon /> : <VolumeIcon />}
            </CtrlButton>
            {/* Volume slider only where it works: devices with a mouse (iOS ignores page volume) */}
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={muted ? 0 : volume}
              aria-label="Volume"
              className="hidden h-[20px] w-[72px] cursor-pointer accent-[#F7F7F7] [@media(hover:hover)_and_(pointer:fine)]:block"
              onChange={e => {
                const v = videoRef.current
                if (!v) return
                const x = Number(e.target.value)
                v.volume = x
                v.muted = x === 0
                poke()
              }}
            />
            <CtrlButton label={isFullscreen ? 'Exit full screen' : 'Full screen'} onClick={() => { toggleFullscreen(); poke() }}>
              {isFullscreen ? <ExitFullscreenIcon /> : <FullscreenIcon />}
            </CtrlButton>
          </div>
        </div>
      </div>
    </div>
  )
}

function CtrlButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-full hover:bg-[rgba(247,247,247,0.12)] transition-colors"
    >
      {children}
    </button>
  )
}

// ─── Icons ────────────────────────────────────────────────────────────────────
const iconProps = { width: 18, height: 18, viewBox: '0 0 24 24', 'aria-hidden': true } as const

function PlayIcon() {
  return <svg {...iconProps} fill="currentColor"><path d="M7 4.5v15l13-7.5z" /></svg>
}
function PauseIcon() {
  return <svg {...iconProps} fill="currentColor"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z" /></svg>
}
function VolumeIcon() {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    </svg>
  )
}
function MutedIcon() {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round">
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" />
      <path d="M16 9.5l5 5M21 9.5l-5 5" />
    </svg>
  )
}
function FullscreenIcon() {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
    </svg>
  )
}
function ExitFullscreenIcon() {
  return (
    <svg {...iconProps} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
      <path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5" />
    </svg>
  )
}
