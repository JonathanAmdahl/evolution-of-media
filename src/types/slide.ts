import type { LazyExoticComponent, ComponentType } from 'react'

export type TransitionType =
  | 'LIGHT_BURST'
  | 'FILM_BURN'
  | 'FADE_BLACK'
  | 'STATIC_BURST'
  | 'CHROMATIC_SHIFT'

export interface SlideMetadata {
  id: number
  title: string
  year: string
  era: string
  component: LazyExoticComponent<ComponentType<SlideProps>>
  transition: TransitionType
  bgColor: string
  accentColor: string
  duration?: number // autoplay duration override in ms
}

export interface SlideProps {
  isActive: boolean
  direction: 'forward' | 'backward'
}

export type NavigationDirection = 'forward' | 'backward'
