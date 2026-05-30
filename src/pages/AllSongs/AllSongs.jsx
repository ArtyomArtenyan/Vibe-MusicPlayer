import React from 'react';
import { Pause, Play, Music2 } from 'lucide-react';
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
		<div className='flex flex-col h-[calc(100vh-180px)]'>
			<div className='flex items-center gap-3 mb-6'>
				<div className='p-2 bg-gradient-to-br from-[#6366F1] to-[#22D3EE] rounded-lg shadow-lg shadow-indigo-500/20'>
					<Music2 size={24} className='text-white' />
				</div>
				<div>
					<h1 className='text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60'>
						Your Library
					</h1>
					<p className='text-xs text-white/40 font-medium uppercase tracking-wider'>
						{allSongs.length} Tracks
					</p>
				</div>
			</div>

			<div className='flex-1 overflow-y-auto pr-2 space-y-2 custom-scrollbar'>
				{allSongs.map((song, index) => (
					<div
						key={song.id}
						onClick={() => handleSongClick(song, index)}
						className={`group flex items-center gap-4 rounded-xl transition-all p-3 cursor-pointer border border-transparent
							${
								currentSongIndex === index
									? 'bg-white/10 border-white/10'
									: 'bg-white/5 hover:bg-white/10 hover:translate-x-1'
							}`}
					>
						<div
							className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors
							${
								currentSongIndex === index && isPlaying
									? 'bg-[#6366F1]/20 text-[#6366F1]'
									: 'bg-white/5 group-hover:bg-white/10 text-white/40 group-hover:text-white'
							}`}
						>
							{currentSongIndex === index && isPlaying ? (
								<Pause size={18} />
							) : (
								<Play size={18} />
							)}
						</div>

						<div className='flex-1 min-w-0'>
							<h2
								className={`font-semibold truncate ${
									currentSongIndex === index ? 'text-[#22D3EE]' : 'text-white'
								}`}
							>
								{song.title}
							</h2>
							<p className='text-sm text-white/40 truncate'>{song.artist}</p>
						</div>

						<div className='text-xs text-white/30 font-medium tabular-nums'>
							{song.duration}
						</div>
					</div>
				))}
			</div>
		</div>
	);
};

export default AllSongs;
