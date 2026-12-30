import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const telecom = {sector:"Telecommunications company"};
const security = {sector:"Cybersecurity company"};
const excerpts: {sector:string;topic:string;text:string}[] = [
  {...telecom, topic:"Technical production", text:"We particularly valued the company’s proactive approach, technical expertise, and ability to coordinate multiple workstreams across different venues."},
  {...security, topic:"Conference management", text:"We especially appreciate how you brought the contractors, technical specialists and hotel staff together as one team."},
  {sector:"Pharmaceutical company", topic:"Show production", text:"The team also delivered the laser show, which served as a distinctive visual highlight and added a strong creative dimension to the conference experience."},
  {sector:"Financial company", topic:"Live streaming", text:"During the presentations, your specialists ran the live broadcasts, monitored the equipment in the room and quickly resolved any issues that arose."},
  {...telecom, topic:"Event permits", text:"Its team obtained the necessary event permits, coordinated with the relevant local authorities, and ensured that the required approvals and regulations were properly addressed."}
];

export function ClientFeedback(){
  const [index,setIndex]=useState(0);
  return <section id="testimonials" data-bg="dark" className="slide bg-black text-white px-6 lg:px-20" aria-labelledby="feedback-heading">
    <div className="max-w-[1360px] mx-auto w-full">
      <div className="grid lg:grid-cols-3 gap-5 lg:gap-12 border-t-2 border-white pt-7">
        <div>
          <h2 id="feedback-heading" className="display" style={{fontSize:"clamp(1.9rem,3.5vw,3.6rem)"}}>Client feedback</h2>
        </div>
        <div className="lg:col-span-2">
          <div className="grid" aria-live="polite" aria-atomic="true">
            {excerpts.map((item,i)=><figure aria-hidden={index!==i} className="grid grid-rows-[auto_1fr_auto] motion-reduce:!duration-0 motion-reduce:!delay-0" style={{gridArea:"1 / 1", opacity:index===i?1:0, pointerEvents:index===i?"auto":"none",transitionProperty:"opacity",transitionDuration:index===i?"350ms":"150ms",transitionDelay:index===i?"120ms":"0ms"}} key={item.topic}>
              <p className="uppercase text-xs font-bold tracking-wider">{item.topic}</p>
              <blockquote className="font-bold my-6 text-balance" style={{fontSize:"clamp(1.25rem,2.25vw,2.35rem)",letterSpacing:"-.025em",lineHeight:1.22}}>“{item.text}”</blockquote>
              <figcaption><strong>{item.sector}</strong></figcaption>
            </figure>)}
          </div>
          <div className="flex items-center gap-4 mt-8">
            <span className="font-bold text-sm tabular-nums">0{index+1} / 05</span>
            <div className="h-[2px] flex-1 bg-white/25"><div className="h-full bg-brand transition-all" style={{width:(index+1)*20+'%'}}/></div>
            {[-1,1].map(step=><button key={step} className="w-12 h-12 flex items-center justify-center bg-white text-black hover:bg-[color:var(--signal)]" aria-label={step<0?"Previous testimonial":"Next testimonial"} onClick={()=>setIndex((index+step+excerpts.length)%excerpts.length)}>{step<0?<ArrowLeft/>:<ArrowRight/>}</button>)}
          </div>
        </div>
      </div>
    </div>
  </section>
}
