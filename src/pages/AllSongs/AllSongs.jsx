import React from 'react';
import { Pause, Play } from 'lucide-react';
import { useMusicStore } from '../../store/useMusicStore';

const AllSongs = () => {
	const { allSongs, playSong, currentSongIndex, isPlaying, togglePlay } =
		useMusicStore();

	const handleSongClick = (song, index) => {
		if (currentSongIndex === index) {
			togglePlay();
		} else playSong(song, index);
	};
	return (
		<div className='space-y-2.5'>
			<h1 className='font-bold'>All Songs ({allSongs.length})</h1>

			{allSongs.map((song, index) => (
				<div
					key={song.id}
					onClick={() => handleSongClick(song, index)}
					className='group flex items-center gap-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all p-3 cursor-pointer'
				>
					<div className='flex items-center justify-center w-8 h-8 bg-white/10'>
						{currentSongIndex === index && isPlaying ? (
							<Pause size={16} className='transition-opacity' />
						) : (
							<Play
								size={16}
								className='opacity-0 group-hover:opacity-100 transition-opacity'
							/>
						)}
					</div>

					<div className='flex gap-2'>
						<span className='font-bold'>{song.id}.</span>

						<span className='ml-1 text-gray-500'>{song.artist} ●</span>

						<h2 className='text-white font-bold'>{song.title}</h2>
					</div>
				</div>
			))}
		</div>
	);
};

export default AllSongs;
