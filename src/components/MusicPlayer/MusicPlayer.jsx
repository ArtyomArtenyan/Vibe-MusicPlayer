import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

import { useMusicStore } from '../../store/useMusicStore';

const MusicPlayer = () => {
	const { currentSong, isPlaying, togglePlay, nextSong, prevSong } =
		useMusicStore();

	const audioRef = useRef(null);
	const [currentTime, setCurrentTime] = useState(0);
	const [duration, setDuration] = useState(0);
	const [volume, setVolume] = useState(0.7);

	useEffect(() => {
		if (!audioRef.current) return;

		if (isPlaying) {
			audioRef.current.play().catch(e => console.error('Playback error:', e));
		} else {
			audioRef.current.pause();
		}
	}, [isPlaying]);

	useEffect(() => {
		if (!audioRef.current || !currentSong) return;

		audioRef.current.src = currentSong.url;
		audioRef.current.load();

		if (isPlaying) {
			audioRef.current.play().catch(e => console.error('Playback error:', e));
		}
	}, [currentSong]);

	const formatTime = seconds => {
		if (isNaN(seconds)) return '0:00';
		const mins = Math.floor(seconds / 60);
		const secs = Math.floor(seconds % 60);
		return `${mins}:${secs.toString().padStart(2, '0')}`;
	};

	const handleTimeUpdate = () => {
		if (audioRef.current) {
			setCurrentTime(audioRef.current.currentTime);
		}
	};

	const handleLoadedMetadata = () => {
		if (audioRef.current) {
			setDuration(audioRef.current.duration);
		}
	};

	const handleProgressClick = e => {
		if (!audioRef.current) return;
		const rect = e.currentTarget.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const clickedValue = (x / rect.width) * duration;
		audioRef.current.currentTime = clickedValue;
	};

	const handleVolumeChange = e => {
		if (!audioRef.current) return;
		const rect = e.currentTarget.getBoundingClientRect();
		const x = e.clientX - rect.left;
		const newVolume = Math.min(Math.max(x / rect.width, 0), 1);
		setVolume(newVolume);
		audioRef.current.volume = newVolume;
	};

	const progress = duration ? (currentTime / duration) * 100 : 0;

	return (
		<div className='fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-6xl px-4'>
			<audio
				ref={audioRef}
				onTimeUpdate={handleTimeUpdate}
				onLoadedMetadata={handleLoadedMetadata}
				onEnded={nextSong}
			/>

			<div className='flex items-center justify-between gap-6 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-6 py-4 shadow-xl'>
				<div className='flex flex-col w-full max-w-52'>
					<span className='text-white text-sm font-medium truncate'>
						{currentSong?.title}
					</span>

					<span className='text-white/60 text-xs truncate'>
						{currentSong?.artist}
					</span>
				</div>

				<div className='flex flex-col items-center w-full max-w-xl'>
					<div className='flex items-center gap-5'>
						<button
							onClick={prevSong}
							className='text-white/60 hover:text-white hover:scale-110 transition duration-200'
						>
							<SkipBack size={20} />
						</button>

						<button
							onClick={togglePlay}
							className='w-12 h-12 flex items-center justify-center rounded-full 
					bg-gradient-to-r from-[#6366F1] to-[#22D3EE]
					hover:scale-105 active:scale-95 transition duration-200 shadow-lg'
						>
							{isPlaying ? (
								<Pause size={20} className='text-white' />
							) : (
								<Play size={20} className='text-white ml-0.5' />
							)}
						</button>

						<button
							onClick={nextSong}
							className='text-white/60 hover:text-white hover:scale-110 transition duration-200'
						>
							<SkipForward size={20} />
						</button>
					</div>

					<div className='flex items-center gap-3 w-full mt-3'>
						<span className='text-[11px] text-white/50 min-w-10'>
							{formatTime(currentTime)}
						</span>

						<div
							onClick={handleProgressClick}
							className='relative w-full h-1.5 bg-white/10 rounded-full overflow-hidden group cursor-pointer'
						>
							<div
								className='h-full bg-gradient-to-r from-[#6366F1] to-[#22D3EE] rounded-full'
								style={{ width: `${progress}%` }}
							/>{' '}
							<div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-white/10' />
						</div>

						<span className='text-[11px] text-white/50 min-w-10 text-right'>
							{formatTime(duration)}
						</span>
					</div>
				</div>

				<div className='flex items-center gap-3 w-full max-w-40 justify-end'>
					<Volume2 size={18} className='text-white/60' />

					<div
						onClick={handleVolumeChange}
						className='relative w-24 h-1 bg-white/10 rounded-full overflow-hidden cursor-pointer group'
					>
						<div
							className='h-full bg-gradient-to-r from-[#6366F1] to-[#22D3EE]'
							style={{ width: `${volume * 100}%` }}
						/>

						<div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition' />
					</div>
				</div>
			</div>
		</div>
	);
};

export default MusicPlayer;
