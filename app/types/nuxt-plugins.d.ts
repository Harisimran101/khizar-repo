import type { Emitter } from 'mitt'
import type { Events } from '#layers/base/app/plugins/events'
import type { virtual } from '@alpacka/scroll'

declare module '#app' {
	interface NuxtApp {
		$event: Emitter<Events>
		$scroll: ReturnType<typeof virtual>
		$inview: {
			observe: (el: Element, onChange?: (visible: boolean) => void) => void
			near: (el: Element, onNear: () => void) => () => void
			unobserve: (el: Element) => void
			check: (el: Element) => boolean
		}
		$resize: {
			add: (cb: (ww: number, wh: number, small: boolean, landscape: boolean) => void) => void
			remove: (cb: (ww: number, wh: number, small: boolean, landscape: boolean) => void) => void
			refresh: () => void
			readonly ww: number
			readonly wh: number
			readonly small: boolean
			readonly sm: boolean
			readonly medium: boolean
			readonly mouse: boolean
			readonly landscape: boolean
		}
	}
}

export {}
