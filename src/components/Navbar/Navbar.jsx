import React from 'react';
import { Music, ListMusic, Home, Music3, Music2 } from 'lucide-react';
import { Link } from 'react-router';
import logo from '/public/69ef2abba42d7532aff4793c_Favicon Colors white (transparent) - download.png';
const Navbar = () => {
	return (
		<div className='w-full flex justify-center p-4'>
			<div
				className='w-full max-w-6xl flex items-center justify-between 
        bg-white/5 backdrop-blur-xl border border-white/10 
        rounded-2xl px-6 py-3 shadow-lg'
			>
				<div className='flex items-center gap-2 font-bold text-white'>
					<img
						src={logo}
						alt='VibeMusic logo'
						className='w-14 h-14 object-contain'
					/>{' '}
					<span className='text-lg tracking-tight'>VibeMusic</span>
				</div>

				<div className='flex items-center gap-6 text-sm text-white/70'>
					<Link
						to='/'
						className='flex items-center gap-2 hover:text-white transition'
					>
						<Home size={18} />
						All Songs
					</Link>

					<Link
						to='/playlists'
						className='flex items-center gap-2 hover:text-white transition'
					>
						<ListMusic size={18} />
						Playlists
					</Link>
				</div>
			</div>
		</div>
	);
};

export default Navbar;
