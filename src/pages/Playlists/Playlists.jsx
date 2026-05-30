import React from 'react';
import { ListMusic } from 'lucide-react';

const Playlists = () => {
	return (
		<div className='flex flex-col items-center justify-center h-[60vh] text-white/50 space-y-4'>
			<ListMusic size={64} className='opacity-20' />
			<h1 className='text-2xl font-bold text-white'>Your Playlists</h1>
			<p className='text-sm'>Playlist feature is coming soon. Stay tuned!</p>
		</div>
	);
};

export default Playlists;
