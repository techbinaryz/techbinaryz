'use client'

// React Imports
import type { ComponentProps, KeyboardEvent, ReactNode, RefObject } from 'react'
import { createContext, useCallback, useContext, useEffect, useRef, useState, useSyncExternalStore } from 'react'

// Component Imports
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'

// Util Imports
import { cn } from '@/lib/utils'
import { RotateCcwIcon, PauseIcon, PlayIcon, Undo2Icon, Redo2Icon, VolumeXIcon, Volume1Icon, Volume2Icon, MinimizeIcon, MaximizeIcon, PictureInPicture2Icon } from 'lucide-react'

type VideoPlayerState = {
  playing: boolean
  started: boolean
  ended: boolean
  waiting: boolean
  currentTime: number
  duration: number
  buffered: number
  volume: number
  muted: boolean
  playbackRate: number
  fullscreen: boolean
  pip: boolean
  idle: boolean
}

type VideoPlayerContextValue = VideoPlayerState & {
  videoRef: RefObject<HTMLVideoElement | null>
  pipSupported: boolean
  sync: (patch?: Partial<VideoPlayerState>) => void
  play: () => void
  pause: () => void
  toggle: () => void
  seek: (time: number) => void
  seekBy: (seconds: number) => void
  setVolume: (volume: number) => void
  toggleMute: () => void
  setPlaybackRate: (rate: number) => void
  toggleFullscreen: () => void
  togglePip: () => void
}

const initialState: VideoPlayerState = {
  playing: false,
  started: false,
  ended: false,
  waiting: false,
  currentTime: 0,
  duration: 0,
  buffered: 0,
  volume: 1,
  muted: false,
  playbackRate: 1,
  fullscreen: false,
  pip: false,
  idle: false
}

const VideoPlayerContext = createContext<VideoPlayerContextValue | null>(null)

const useVideoPlayer = () => {
  const context = useContext(VideoPlayerContext)

  if (!context) {
    throw new Error('useVideoPlayer must be used within a VideoPlayer')
  }

  return context
}

const clamp = (value: number, min: number, max: number) => Math.min(Math.max(value, min), max)

const formatTime = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'

  const total = Math.floor(seconds)
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const secs = String(total % 60).padStart(2, '0')

  return hours > 0 ? `${hours}:${String(minutes).padStart(2, '0')}:${secs}` : `${minutes}:${secs}`
}

const grabCursor =
  'cursor-pointer data-disabled:cursor-default **:data-[slot=slider-thumb]:cursor-grab active:cursor-grabbing active:**:data-[slot=slider-thumb]:cursor-grabbing'

const firstValue = (value: number | readonly number[]) => (typeof value === 'number' ? value : (value[0] ?? 0))

const subscribeNoop = () => () => undefined
const getPipSupported = () => document.pictureInPictureEnabled === true
const getPipSupportedServer = () => false

const readMedia = (video: HTMLVideoElement, prev: VideoPlayerState): VideoPlayerState => ({
  ...prev,
  playing: !video.paused && !video.ended,
  idle: prev.playing === (!video.paused && !video.ended) ? prev.idle : false,
  started: prev.started || !video.paused,
  ended: video.ended,
  currentTime: video.currentTime,
  duration: Number.isFinite(video.duration) ? video.duration : 0,
  buffered: video.buffered.length ? video.buffered.end(video.buffered.length - 1) : 0,
  volume: video.volume,
  muted: video.muted,
  playbackRate: video.playbackRate,
  pip: typeof document !== 'undefined' && document.pictureInPictureElement === video
})

const isInteractiveTarget = (target: EventTarget) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || target.closest('button, a, input, textarea, select, [role="slider"]') !== null)

type VideoPlayerProps = ComponentProps<'div'> & {
  keyboardShortcuts?: boolean
  idleTimeout?: number
}

function VideoPlayer({
  className,
  children,
  keyboardShortcuts = true,
  idleTimeout = 2500,
  onPointerMove,
  onPointerLeave,
  onKeyDown,
  ...props
}: VideoPlayerProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [state, setState] = useState<VideoPlayerState>(initialState)
  const pipSupported = useSyncExternalStore(subscribeNoop, getPipSupported, getPipSupportedServer)

  const sync = useCallback((patch?: Partial<VideoPlayerState>) => {
    const video = videoRef.current

    setState(prev => ({ ...(video ? readMedia(video, prev) : prev), ...patch }))
  }, [])

  useEffect(() => {
    const handleFullscreen = () => {
      setState(prev => ({ ...prev, fullscreen: document.fullscreenElement === rootRef.current }))
    }

    document.addEventListener('fullscreenchange', handleFullscreen)

    return () => document.removeEventListener('fullscreenchange', handleFullscreen)
  }, [])

  useEffect(() => {
    if (!state.playing) return

    let frame = 0

    const tick = () => {
      const video = videoRef.current

      if (video) setState(prev => ({ ...prev, currentTime: video.currentTime }))
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [state.playing])

  const clearIdle = useCallback(() => {
    if (idleTimer.current) clearTimeout(idleTimer.current)
  }, [])

  const scheduleIdle = useCallback(() => {
    clearIdle()
    idleTimer.current = setTimeout(() => {
      setState(prev => (prev.playing ? { ...prev, idle: true } : prev))
    }, idleTimeout)
  }, [clearIdle, idleTimeout])

  const wake = useCallback(() => {
    setState(prev => (prev.idle ? { ...prev, idle: false } : prev))
    scheduleIdle()
  }, [scheduleIdle])

  useEffect(() => {
    if (state.playing) scheduleIdle()

    return clearIdle
  }, [state.playing, scheduleIdle, clearIdle])

  const play = useCallback(() => {
    videoRef.current?.play().catch(() => undefined)
  }, [])

  const pause = useCallback(() => {
    videoRef.current?.pause()
  }, [])

  const toggle = useCallback(() => {
    const video = videoRef.current

    if (!video) return

    if (video.paused || video.ended) {
      video.play().catch(() => undefined)
    } else {
      video.pause()
    }
  }, [])

  const seek = useCallback((time: number) => {
    const video = videoRef.current

    if (!video || !Number.isFinite(video.duration)) return

    const next = clamp(time, 0, video.duration)

    video.currentTime = next
    setState(prev => ({ ...prev, currentTime: next, ended: false }))
  }, [])

  const seekBy = useCallback(
    (seconds: number) => {
      seek((videoRef.current?.currentTime ?? 0) + seconds)
    },
    [seek]
  )

  const setVolume = useCallback((volume: number) => {
    const video = videoRef.current

    if (!video) return

    video.volume = clamp(volume, 0, 1)
    video.muted = volume <= 0
  }, [])

  const toggleMute = useCallback(() => {
    const video = videoRef.current

    if (!video) return

    if (video.muted && video.volume === 0) video.volume = 0.5
    video.muted = !video.muted
  }, [])

  const setPlaybackRate = useCallback((rate: number) => {
    if (videoRef.current) videoRef.current.playbackRate = rate
  }, [])

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => undefined)
    } else {
      rootRef.current?.requestFullscreen().catch(() => undefined)
    }
  }, [])

  const togglePip = useCallback(() => {
    const video = videoRef.current

    if (!video) return

    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(() => undefined)
    } else {
      video.requestPictureInPicture().catch(() => undefined)
    }
  }, [])

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    onKeyDown?.(event)

    if (!keyboardShortcuts || event.defaultPrevented || isInteractiveTarget(event.target)) return

    const actions: Record<string, () => void> = {
      ' ': toggle,
      k: toggle,
      ArrowLeft: () => seekBy(-5),
      j: () => seekBy(-10),
      ArrowRight: () => seekBy(5),
      l: () => seekBy(10),
      ArrowUp: () => setVolume(state.volume + 0.1),
      ArrowDown: () => setVolume(state.volume - 0.1),
      m: toggleMute,
      f: toggleFullscreen
    }

    const action = actions[event.key]

    if (action) {
      event.preventDefault()
      action()
      wake()
    }
  }

  return (
    <VideoPlayerContext.Provider
      value={{
        ...state,
        videoRef,
        pipSupported,
        sync,
        play,
        pause,
        toggle,
        seek,
        seekBy,
        setVolume,
        toggleMute,
        setPlaybackRate,
        toggleFullscreen,
        togglePip
      }}
    >
      <div
        ref={rootRef}
        data-slot='video-player'
        data-state={state.playing ? 'playing' : 'paused'}
        data-idle={state.idle || undefined}
        data-fullscreen={state.fullscreen || undefined}
        tabIndex={keyboardShortcuts ? 0 : undefined}
        aria-label={keyboardShortcuts ? 'Video player' : undefined}
        role={keyboardShortcuts ? 'region' : undefined}

        // Chromium/WebKit drop rounded overflow clipping for composited children (blur/transform overlays); isolating the root keeps the corners clipped
        className={cn(
          'group/video-player focus-visible:ring-ring/50 relative isolate transform-gpu overflow-hidden outline-none focus-visible:ring-3 data-idle:cursor-none',
          className
        )}
        onPointerMove={event => {
          onPointerMove?.(event)
          wake()
        }}
        onPointerLeave={event => {
          onPointerLeave?.(event)

          if (state.playing) setState(prev => ({ ...prev, idle: true }))
        }}
        onKeyDown={handleKeyDown}
        {...props}
      >
        {children}
      </div>
    </VideoPlayerContext.Provider>
  )
}

const mediaEvents = [
  'play',
  'pause',
  'ended',
  'durationchange',
  'loadedmetadata',
  'progress',
  'volumechange',
  'ratechange',
  'seeked',
  'timeupdate',
  'enterpictureinpicture',
  'leavepictureinpicture'
] as const

type VideoPlayerVideoProps = ComponentProps<'video'> & {
  lazy?: boolean
  clickToToggle?: boolean
}

function VideoPlayerVideo({
  src,
  lazy = true,
  clickToToggle = true,
  preload = 'metadata',
  playsInline = true,
  className,
  onClick,
  ...props
}: VideoPlayerVideoProps) {
  const { videoRef, sync, toggle } = useVideoPlayer()
  const [visible, setVisible] = useState(!lazy)

  useEffect(() => {
    const video = videoRef.current

    if (!lazy || !video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    observer.observe(video)

    return () => observer.disconnect()
  }, [lazy, videoRef])

  useEffect(() => {
    const video = videoRef.current

    if (!video) return

    const handleSync = () => sync()
    const handleEmptied = () => sync({ started: false, waiting: false })
    const handleWaiting = () => sync({ waiting: true })
    const handleReady = () => sync({ waiting: false })

    mediaEvents.forEach(type => video.addEventListener(type, handleSync))
    video.addEventListener('emptied', handleEmptied)
    video.addEventListener('waiting', handleWaiting)
    video.addEventListener('playing', handleReady)
    video.addEventListener('canplay', handleReady)

    // Metadata can load before these listeners attach (cached media), so read it once on the next frame
    const frame = requestAnimationFrame(handleSync)

    return () => {
      cancelAnimationFrame(frame)
      mediaEvents.forEach(type => video.removeEventListener(type, handleSync))
      video.removeEventListener('emptied', handleEmptied)
      video.removeEventListener('waiting', handleWaiting)
      video.removeEventListener('playing', handleReady)
      video.removeEventListener('canplay', handleReady)
    }
  }, [sync, videoRef])

  return (
    <video
      ref={videoRef}
      data-slot='video-player-video'
      src={visible ? src : undefined}
      preload={preload}
      playsInline={playsInline}
      className={cn('block size-full object-cover', className)}
      onClick={event => {
        if (clickToToggle) toggle()
        onClick?.(event)
      }}
      {...props}
    />
  )
}

type VideoPlayerButtonProps = ComponentProps<typeof Button>

function VideoPlayerPlayButton({
  variant = 'ghost',
  size = 'icon',
  children,
  onClick,
  ...props
}: VideoPlayerButtonProps) {
  const { playing, ended, toggle } = useVideoPlayer()
  const label = ended ? 'Replay' : playing ? 'Pause' : 'Play'

  return (
    <Button
      data-slot='video-player-play-button'
      variant={variant}
      size={size}
      aria-label={label}
      onClick={event => {
        toggle()
        onClick?.(event)
      }}
      {...props}
    >
      {children ??
        (ended ? (
          <RotateCcwIcon />
        ) : playing ? (
          <PauseIcon />
        ) : (
          <PlayIcon />
        ))}
    </Button>
  )
}

function VideoPlayerSkipButton({
  seconds,
  variant = 'ghost',
  size = 'icon',
  children,
  onClick,
  ...props
}: VideoPlayerButtonProps & { seconds: number }) {
  const { seekBy } = useVideoPlayer()

  return (
    <Button
      data-slot='video-player-skip-button'
      variant={variant}
      size={size}
      aria-label={seconds < 0 ? `Back ${Math.abs(seconds)} seconds` : `Forward ${seconds} seconds`}
      onClick={event => {
        seekBy(seconds)
        onClick?.(event)
      }}
      {...props}
    >
      {children ??
        (seconds < 0 ? (
          <Undo2Icon />
        ) : (
          <Redo2Icon />
        ))}
    </Button>
  )
}

function VideoPlayerMuteButton({
  variant = 'ghost',
  size = 'icon',
  children,
  onClick,
  ...props
}: VideoPlayerButtonProps) {
  const { muted, volume, toggleMute } = useVideoPlayer()
  const silent = muted || volume === 0

  return (
    <Button
      data-slot='video-player-mute-button'
      variant={variant}
      size={size}
      aria-label={silent ? 'Unmute' : 'Mute'}
      onClick={event => {
        toggleMute()
        onClick?.(event)
      }}
      {...props}
    >
      {children ??
        (silent ? (
          <VolumeXIcon />
        ) : volume < 0.5 ? (
          <Volume1Icon />
        ) : (
          <Volume2Icon />
        ))}
    </Button>
  )
}

function VideoPlayerFullscreenButton({
  variant = 'ghost',
  size = 'icon',
  children,
  onClick,
  ...props
}: VideoPlayerButtonProps) {
  const { fullscreen, toggleFullscreen } = useVideoPlayer()

  return (
    <Button
      data-slot='video-player-fullscreen-button'
      variant={variant}
      size={size}
      aria-label={fullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
      onClick={event => {
        toggleFullscreen()
        onClick?.(event)
      }}
      {...props}
    >
      {children ??
        (fullscreen ? (
          <MinimizeIcon />
        ) : (
          <MaximizeIcon />
        ))}
    </Button>
  )
}

function VideoPlayerPipButton({
  variant = 'ghost',
  size = 'icon',
  children,
  onClick,
  ...props
}: VideoPlayerButtonProps) {
  const { pip, pipSupported, togglePip } = useVideoPlayer()

  if (!pipSupported) return null

  return (
    <Button
      data-slot='video-player-pip-button'
      variant={variant}
      size={size}
      aria-label={pip ? 'Exit picture in picture' : 'Picture in picture'}
      aria-pressed={pip}
      onClick={event => {
        togglePip()
        onClick?.(event)
      }}
      {...props}
    >
      {children ?? (
        <PictureInPicture2Icon />
      )}
    </Button>
  )
}

type VideoPlayerSeekBarProps = Omit<
  ComponentProps<typeof Slider>,
  'value' | 'defaultValue' | 'min' | 'max' | 'onValueChange' | 'children'
> & {
  children?: ReactNode
  sliderClassName?: string
}

function VideoPlayerSeekBar({ className, sliderClassName, children, ...props }: VideoPlayerSeekBarProps) {
  const { currentTime, duration, seek } = useVideoPlayer()

  return (
    <div data-slot='video-player-seek-bar' className={cn('relative flex w-full min-w-0 items-center', className)}>
      <Slider
        aria-label='Seek'
        min={0}
        max={duration || 1}
        step={0.01}
        value={[currentTime]}
        disabled={!duration}
        onValueChange={value => seek(firstValue(value))}
        className={cn(grabCursor, sliderClassName)}
        {...props}
      />
      {children}
    </div>
  )
}

function VideoPlayerMarker({ time, className, style, ...props }: ComponentProps<'span'> & { time: number }) {
  const { duration } = useVideoPlayer()

  if (!duration) return null

  return (
    <span
      data-slot='video-player-marker'
      className={cn(
        'bg-background pointer-events-none absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full',
        className
      )}
      style={{ left: `${clamp(time / duration, 0, 1) * 100}%`, ...style }}
      {...props}
    />
  )
}

function VideoPlayerVolumeSlider({
  className,
  ...props
}: Omit<ComponentProps<typeof Slider>, 'value' | 'defaultValue' | 'min' | 'max' | 'onValueChange'>) {
  const { volume, muted, setVolume } = useVideoPlayer()

  return (
    <Slider
      data-slot='video-player-volume-slider'
      aria-label='Volume'
      min={0}
      max={100}
      step={1}
      value={[muted ? 0 : Math.round(volume * 100)]}
      onValueChange={value => setVolume(firstValue(value) / 100)}
      className={cn('w-24', grabCursor, className)}
      {...props}
    />
  )
}

type VideoPlayerVolumeProps = ComponentProps<'div'> & {
  side?: 'start' | 'end'
  buttonProps?: VideoPlayerButtonProps
}

function VideoPlayerVolume({ side = 'end', buttonProps, className, ...props }: VideoPlayerVolumeProps) {
  return (
    <div
      data-slot='video-player-volume'
      className={cn('group/volume flex items-center', side === 'start' && 'flex-row-reverse', className)}
      {...props}
    >
      <VideoPlayerMuteButton size='icon-sm' {...buttonProps} />
      <div className='flex h-8 w-0 items-center overflow-hidden opacity-0 transition-all duration-300 ease-out group-focus-within/volume:w-24 group-focus-within/volume:opacity-100 group-hover/volume:w-24 group-hover/volume:opacity-100'>
        <div className='w-24 shrink-0 px-3'>
          <VideoPlayerVolumeSlider className='w-full' />
        </div>
      </div>
    </div>
  )
}

type VideoPlayerTimeProps = ComponentProps<'span'> & {
  format?: 'elapsed' | 'duration' | 'remaining' | 'both'
}

function VideoPlayerTime({ format = 'both', className, ...props }: VideoPlayerTimeProps) {
  const { currentTime, duration } = useVideoPlayer()

  const text = {
    elapsed: formatTime(currentTime),
    duration: formatTime(duration),
    remaining: `-${formatTime(duration - currentTime)}`,
    both: `${formatTime(currentTime)} / ${formatTime(duration)}`
  }[format]

  return (
    <span
      data-slot='video-player-time'
      className={cn('shrink-0 text-sm whitespace-nowrap tabular-nums', className)}
      {...props}
    >
      {text}
    </span>
  )
}

export {
  VideoPlayer,
  VideoPlayerVideo,
  VideoPlayerPlayButton,
  VideoPlayerSkipButton,
  VideoPlayerMuteButton,
  VideoPlayerFullscreenButton,
  VideoPlayerPipButton,
  VideoPlayerSeekBar,
  VideoPlayerMarker,
  VideoPlayerVolumeSlider,
  VideoPlayerVolume,
  VideoPlayerTime,
  useVideoPlayer,
  formatTime,
  type VideoPlayerProps,
  type VideoPlayerVideoProps,
  type VideoPlayerVolumeProps
}
