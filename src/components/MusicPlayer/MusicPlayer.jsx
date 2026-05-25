import React, { useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2 } from 'lucide-react';

import { useMusicStore } from '../../store/useMusicStore';

const MusicPlayer = () => {
	const { currentSong, isPlaying, togglePlay } = useMusicStore();

	const audio = new Audio('/public/songs/Cherie 23 Slowed - 7nbeni.mp3');
	console.log(audio);

	audio.play();

	audio.pause();

	const audioRef = useRef(null);

	useEffect(() => {
		if (!audioRef.current) return;

		if (isPlaying) {
			audioRef.current.play();
		} else {
			audioRef.current.pause();
		}
	}, [isPlaying]);

	useEffect(() => {
		if (!audioRef.current || !currentSong) return;

		audioRef.current.src = currentSong.url;

		if (isPlaying) {
			audioRef.current.play();
		}
	}, [currentSong]);

	return (
		<div className='fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-6xl px-4'>
			<audio ref={audioRef} />

			<div className='flex items-center justify-between bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 shadow-xl'>
				<div className='flex flex-col w-full max-w-40'>
					<span className='text-white text-sm font-medium'>
						{currentSong?.title}
					</span>

					<span className='text-white/60 text-xs'>{currentSong?.artist}</span>
				</div>

				<div className='flex items-center gap-4'>
					<button className='text-white/70 hover:text-white'>
						<SkipBack />
					</button>

					<button
						onClick={togglePlay}
						className='w-10 h-10 flex items-center justify-center rounded-full bg-gradient-to-r from-[#6366F1] to-[#22D3EE]'
					>
						{isPlaying ? <Pause size={18} /> : <Play size={18} />}
					</button>

					<button className='text-white/70 hover:text-white'>
						<SkipForward />
					</button>
				</div>

				<div className='text-white/60 w-full max-w-20 flex justify-end'>
					<Volume2 size={18} />
				</div>
			</div>

			<div className='w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden'>
				<div className='h-full bg-gradient-to-r from-[#6366F1] to-[#22D3EE]' />
			</div>
		</div>
	);
};

export default MusicPlayer;
