'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

const Photo = () => {
  return (
    <div className='w-full h-full relative'>
      <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.5, ease: [0, 0.71, 0.2, 1.01] }}>
        <div className='w-[298px] h-[298px] xl:w-[498px] xl:h-[498px] mix-blend-lighten'>
        <Image
          src='/assets/IMG_1263.jpg'
          priority
          quality={100}
          alt='Description of the image'
          fill
          className='object-contain border-none rounded-full'
        />
        </div>
      </motion.div>
    </div>
  )
}

export default Photo