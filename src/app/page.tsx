import React from 'react'

const page = () => {
  return (
    <div>
<figure className="bg-slate-100 rounded-xl p-8 dark:bg-slate-800" >
  <img className="w-24 h-24 rounded-full mx-auto" src="/pic.jpg" alt="" width="384" height="512"/>



  <div className="pt-6 space-y-4">
    <blockquote>
      <p className="text-lg f">
        “Tailwind CSS is the only framework that I've seen scale
        on large teams. It’s easy to customize, adapts to any design,
        and the build size is tiny.”
      </p>
    </blockquote>
    <figcaption>
      <div>
        Ghulam abbas bhatti
        <img className="w-24 h-24 rounded-full mx-LEFT" src="/asif.jpg" alt="" width="384" height="512"/>
      </div>
      <div>
        PAIB
      </div>
    </figcaption>
  </div>
</figure>


    </div>
  )
}

export default page