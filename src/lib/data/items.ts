import { v4 as uuidv4 } from 'uuid';

export const items = [
	{
		id: uuidv4(),
		name: 'ใบกันแตกเลเวลตีบวก 75',
		image: '/images/items/protection-scroll-75.png',
		quantity: 64,
		price: 30,
		status: true
	},
	{
		id: uuidv4(),
		name: 'เงินในเกมจำนวน 1,000,000 เหรียญ',
		image: '/images/items/coin.png',
		quantity: 1000000,
		price: 5,
		status: true
	},
	{
		id: uuidv4(),
		name: 'หินตีบวกเลเวล 70-75',
		image: '/images/items/upgrade-stone-70-75.png',
		quantity: 64,
		price: 5,
		status: true
	},
	{
		id: uuidv4(),
		name: 'แก่นแท้โลกระดับที่ 1',
		image: '/images/items/heart-of-the-world.png',
		quantity: 1,
		price: 3,
		status: true
	},
	{
		id: uuidv4(),
		name: 'แก่นแท้โลกระดับที่ 2',
		image: '/images/items/heart-of-the-world.png',
		quantity: 1,
		price: 4,
		status: false
	},
	{
		id: uuidv4(),
		name: 'แก่นแท้โลกระดับที่ 3',
		image: '/images/items/heart-of-the-world.png',
		quantity: 1,
		price: 5,
		status: false
	}
];
