import React from 'react'
import InstaIcon from './icons/InstaIcon'
import TwiterIcon from './icons/TwiterIcon'
import YouTubeIcin from './icons/YouTubeIcin'

export default function Footer() {
  return (
    <footer className='absolute bottom-8 flex gap-4.5 left-8 '>
      <InstaIcon/>
      <TwiterIcon/>
      <YouTubeIcin/>
    </footer>
  )
}
