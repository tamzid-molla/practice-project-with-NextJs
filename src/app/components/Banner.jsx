import Image from 'next/image'
import React from 'react'
import bannerImage from "../../../public/BannerImage.png"

export default function Banner() {
  return (
      <div className='mt-10 mb-20'>
          <Image priority={60} src={bannerImage} alt='Banner Image' className=' w-full max-h-[650px] rounded-lg'></Image>
    </div>
  )
}
