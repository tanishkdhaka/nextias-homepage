import Image from "next/image"


function ScrollerBanner(
    {imageUrl}:{
        imageUrl: string[]
    }
) {
  return (
    <div className="flex overflow-x-scroll">
       {
        imageUrl.map((url,idx)=>(
            <div key={idx} className="object-cover h-full min-w-screen">
                 <Image className="object-covers" src={url} alt={"topper-website"} height={450} loading="eager" width={1080}/>
            </div>
        ))
       }
    </div>
  )
}

export default ScrollerBanner