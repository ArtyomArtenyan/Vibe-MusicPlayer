import { create } from 'zustand';

const songs = [
	{
		id: 1,
		title: 'Chérie • 23 • slowed',
		artist: '7nbeni',
		url: '/public/songs/Cherie 23 Slowed - 7nbeni.mp3',
		duration: '4:32',
	},
	{
		id: 2,
		title: 'Rae Sremmurd - Swang',
		artist: 'transient',
		url: '/public/songs/Breaching.wav',
		duration: '3:45',
	},
	{
		id: 3,
		title: 'Forgotten Memories',
		artist: 'EchoBR',
		url: '/public/songs/Forgotten Memories.wav',
		duration: '3:12',
	},

	{
		id: 4,
		title: 'Glacier Blue',
		artist: 'EchoBR',
		url: '/public/songs/Glacier Blue.wav',
		duration: '3:28',
	},
	{
		id: 5,
		title: 'In Love',
		artist: 'EchoBR',
		url: '/public/songs/In Love.wav',
		duration: '3:15',
	},
	{
		id: 6,
		title: 'Lemon Balm',
		artist: 'EchoBR',
		url: '/public/songs/Lemon Balm.wav',
		duration: '3:42',
	},
];

export const useMusicStore = create(set => ({
	allSongs: songs,

	currentSong: songs[0],

	currentSongIndex: 0,

	isPlaying: false,

	playSong: (song, index) =>
		set({
			currentSong: song,
			currentSongIndex: index,
			isPlaying: true,
		}),

	togglePlay: () =>
		set(state => ({
			isPlaying: !state.isPlaying,
		})),
}));
