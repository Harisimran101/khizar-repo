export type Article = {
	title: string
	lede: string
	sections: { label: string; body: string[] }[]
}

export const ARTICLE: Article = {
	title: 'Fabric & Drape',
	lede: 'Infinite carousel of simulated cloth textiles rendered on a single WebGPU canvas.',
	sections: [
		{
			label: 'Cloth',
			body: [
				'Each textile is a 25 by 33 grid of particles joined by distance constraints and solved in real time.',
				'Drag, scroll, or click any sheet to inspect its weave and embroidery in detail.',
			],
		},
	],
}

export const bits = (text: string) => text.split('`')
