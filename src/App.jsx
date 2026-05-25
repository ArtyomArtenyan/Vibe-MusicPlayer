import React from 'react';
import { BrowserRouter } from 'react-router';
import Navbar from './components/Navbar/Navbar';
import MusicPlayer from './components/MusicPlayer/MusicPlayer';
import { Play, Pause } from 'lucide-react';

const App = () => {
	return (
		<BrowserRouter>
			<div className='min-h-screen w-full bg-[#0F172A] text-white flex flex-col'>
				<div className='absolute inset-0 bg-[radial-gradient(circle_at_top,#6366F1_0%,transparent_40%),radial-gradient(circle_at_bottom,#22D3EE_0%,transparent_40%)] opacity-20 pointer-events-none' />

				<Navbar />

				<div className='flex-1 max-w-6xl mx-auto w-full p-4 space-y-2'></div>
			</div>
		</BrowserRouter>
	);
};

export default App;
