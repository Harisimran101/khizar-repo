export type Poster = {
	src: string
	title: string
	lede: string
	body: string
	facts: [string, string][]
	series: string[]
}

const IMAGES = {
	crimson: '/assets/aistudio/2ba9af4a-87c5-4a45-b9d2-0e6fb38e5e14.jpg_a947ac51_73141f35.jpg',
	varsityPatch: '/assets/aistudio/Varsity_patch_on_wool_felt_31034b99_53280786.jpg',
	emerald: '/assets/aistudio/Sleeve_and_cuff_detail_e034ad95_e7c08d5b.jpg',
	mountainPatch: '/assets/aistudio/Embroidered_mountain_fabric_patch_54be6c0f_3e70c307.jpg',
	bloom: '/assets/aistudio/Macro_shot_highlighting_fabric_t__67b67d21_e5a7cc5e.jpg',
	travelPatch: '/assets/aistudio/Travel_patch_stitched_on_denim_22908cfb_9a149fbe.jpg',
	indigo: '/assets/aistudio/Macro_shot_of_fabric_threads_5942c520_e759e7a6.jpg',
	ochre: '/assets/aistudio/Front_neckline_embroidery_close-up_965a22d6_44a03629.jpg',
}

export const POSTERS: Poster[] = [
	{
		src: IMAGES.crimson,
		title: 'Ladies’ Embroidery',
		lede: 'Floral silk embroidery along deep crimson sleeves and neckline.',
		body: 'Rich woven crimson silk framed with cream loop-stitch edging and multicolored floral motifs along the cuffs and bodice.',
		facts: [['Craft', 'Floral Threadwork'], ['Fabric', 'Woven Crimson Silk'], ['Trim', 'Cream Loop Stitch']],
		series: [IMAGES.bloom, IMAGES.ochre, IMAGES.crimson],
	},
	{
		src: IMAGES.varsityPatch,
		title: 'Jacket Design',
		lede: 'Chenille lightning bolt patch stitched with gold bullion trim.',
		body: 'Plush ivory wool chenille layered on crimson felt and framed in metallic cord stitching on heavy charcoal melton wool.',
		facts: [['Craft', 'Chenille & Bullion'], ['Base', 'Charcoal Wool Felt'], ['Finish', 'Crimson Felt Edge']],
		series: [IMAGES.varsityPatch, IMAGES.travelPatch, IMAGES.mountainPatch],
	},
	{
		src: IMAGES.emerald,
		title: 'Custom Design',
		lede: 'Scalloped geometric cuff paired with sheer sage organza.',
		body: 'Deep forest green slub linen finished with dense white lattice embroidery, scalloped hems, and a translucent organza drape.',
		facts: [['Craft', 'Cross-Stitch Lattice'], ['Fabric', 'Linen & Organza'], ['Trim', 'Scalloped Cuff']],
		series: [IMAGES.indigo, IMAGES.emerald, IMAGES.crimson],
	},
	{
		src: IMAGES.mountainPatch,
		title: 'Patch Design',
		lede: 'Alpine crest stitched with merrowed black border on canvas.',
		body: 'High-density satin and fill stitching depicting snow-capped peaks, golden sunbeams, and evergreen pines on natural cotton.',
		facts: [['Craft', 'Satin & Fill Stitch'], ['Border', 'Merrowed Black Edge'], ['Backing', 'Woven Canvas']],
		series: [IMAGES.mountainPatch, IMAGES.varsityPatch, IMAGES.travelPatch],
	},
	{
		src: IMAGES.bloom,
		title: 'Monograms',
		lede: 'Macro weave with pastel silk threads and antique beadwork.',
		body: 'Close-range study of textured crimson slub weave accented with delicate floral needlepoint, bugle beads, and braided cord.',
		facts: [['Craft', 'Hand Needlepoint'], ['Fabric', 'Textured Slub Weave'], ['Detail', 'Metallic Beadwork']],
		series: [IMAGES.crimson, IMAGES.bloom, IMAGES.indigo],
	},
	{
		src: IMAGES.travelPatch,
		title: 'Denim Patch',
		lede: 'Compass rose and laurel wreath patch sewn onto raw indigo denim.',
		body: 'Ochre twill emblem embroidered in forest green and ivory with a heavy whipstitched border anchored directly onto selvedge denim.',
		facts: [['Craft', 'Twill & Merrow'], ['Base', 'Indigo Denim'], ['Motif', 'Compass & Laurel']],
		series: [IMAGES.travelPatch, IMAGES.mountainPatch, IMAGES.varsityPatch],
	},
	{
		src: IMAGES.indigo,
		title: 'Threadwork',
		lede: 'Turquoise and ivory blossoms stitched across deep navy weave.',
		body: 'Heavy indigo cotton embroidered with dimensional satin-stitch petals, coral chevron edging, and delicate seed-bead centers.',
		facts: [['Craft', 'Satin Stitch'], ['Fabric', 'Heavy Indigo Cotton'], ['Trim', 'Coral Chevron']],
		series: [IMAGES.emerald, IMAGES.indigo, IMAGES.bloom],
	},
	{
		src: IMAGES.ochre,
		title: 'Bespoke Stitch',
		lede: 'Notched raw linen neckline framed in scarlet threadwork.',
		body: 'Natural sand linen tailored with dense crimson botanical embroidery down the placket and layered with sheer scarlet net.',
		facts: [['Craft', 'Botanical Placket'], ['Fabric', 'Raw Linen & Net'], ['Palette', 'Sand & Crimson']],
		series: [IMAGES.ochre, IMAGES.crimson, IMAGES.emerald],
	},
]

export const SLIDES = [...POSTERS, ...POSTERS, ...POSTERS]
