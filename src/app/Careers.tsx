

const roles = [
  ["Event Coordinator", "Turn the running order into a workable day for guests and speakers. Check registration lists, brief hosts and coordinate room changes with the venue.", "A running order or guest flow plan showing how you handled a last-minute change.", "Conference production", "/services/conferences"],
  ["Event Manager", "Lead a corporate event from client brief to final rehearsal. Coordinate suppliers, track approvals and update the schedule as the scope changes.", "A project timeline showing your responsibilities and one decision that kept the show on schedule.", "Event management", "/services"],
  ["Event Planner", "Match venues and programme ideas to the audience. For a gala dinner, that means thinking through table layouts, sightlines, entertainment and dinner service together.", "A venue comparison or event concept explaining why the chosen space worked.", "Gala dinners", "/services/gala-dinners"],
  ["Event Producer", "Translate a creative idea into a show. Coordinate set construction, video playback and performers, then call transitions during rehearsals and the live event.", "A cue sheet and a short reel identifying the sequences you produced.", "Corporate events", "/services/events"],
  ["AV Technician", "Set up and test microphones, playback, LED screens and lighting. Follow the technical plan, check signal paths and prepare backups before doors open.", "A technical drawing or equipment list with your role in setup and troubleshooting.", "AV and stage production", "/services/av-technical"],
  ["3D Event Designer", "Develop stage and exhibition concepts that can be built in the available space. Check dimensions, guest routes and viewing angles with the production crew.", "A render alongside a floor plan or photograph of the finished build.", "Exhibition stands", "/services/exhibition-stands"],
];

export const careerLinks = roles.map(([title]) => ({title, id:title.toLowerCase().replaceAll(" ","-")}));

const requirements: Record<string,string> = {
  "Event Coordinator":"You can maintain a guest list, prepare a call sheet and keep suppliers informed when the schedule changes.",
  "Event Manager":"You have managed a client project, negotiated supplier scopes and led an on-site team through delivery.",
  "Event Planner":"You can evaluate venue proposals, build a guest journey and explain the trade-offs behind a recommendation.",
  "Event Producer":"You have called a live show and can turn a storyboard into a cue sheet for sound, lighting and video.",
  "AV Technician":"You can read signal diagrams, test playback systems and troubleshoot audio or video faults under time pressure.",
  "3D Event Designer":"You can create scaled floor plans, render stage concepts and prepare clear handover drawings for fabricators."
};

const details: Record<string, string[]> = {
  "Event Coordinator":[
    "Build a registration tracker, reconcile guest lists and prepare badges before the doors open.",
    "Walk the guest route with the venue team and brief hosts on seating, accessibility and speaker arrivals.",
    "Comfort with spreadsheets, careful proofreading and experience supporting a live event or busy front desk."
  ],
  "Event Manager":[
    "Compare venue and supplier proposals, track milestones and explain how revisions affect the production schedule.",
    "Chair production meetings, assign owners to outstanding decisions and lead the post-event review.",
    "Experience presenting proposals to clients, coordinating suppliers and resolving competing priorities on site."
  ],
  "Event Planner":[
    "Develop venue shortlists with capacities, floor plans, catering options and realistic changeover times.",
    "Prepare a client presentation and turn the approved concept into a written brief for production.",
    "Experience building proposals, reading venue plans and working with food service and entertainment suppliers."
  ],
  "Event Producer":[
    "Prepare the technical brief and lead rehearsals with speakers, performers and department leads.",
    "Build a contingency plan for late arrivals, changes to playback and shortened stage access.",
    "Practical knowledge of staging, lighting, audio and video workflows. Clear communication on headset is essential."
  ],
  "AV Technician":[
    "Check equipment against the technical rider, label inputs and test every presentation source.",
    "Monitor the live feed, document faults and coordinate the handover to the next technician.",
    "Hands-on experience with live audio, video switching or LED processing and safe equipment handling."
  ],
  "3D Event Designer":[
    "Produce concept views, dimensioned plans and material references for stage sets and exhibition stands.",
    "Review audience sightlines and revise the design with fabricators when access or timing changes.",
    "Fluency in a 3D modelling and rendering workflow, with examples of translating designs into physical builds."
  ]
};

export function Careers() {
  return <main id="main-content">
    <h1 className="sr-only">Event production careers in China</h1>
    {roles.map(([title,description,example,label,path],i)=>{
      const dark = i%2===0;
      const [first,second,skills] = details[title];
      const slug = careerLinks[i].id;
      const email = "mailto:stagency@newimaginationdmc.com?subject="+encodeURIComponent("Application — "+title)+"&body="+encodeURIComponent("Hello Stagency team,\n\nI am interested in the "+title+" role.\nPreferred city: \nAvailability: \nRelevant experience: \nWork sample link: \n");
      return <section key={title} id={slug} tabIndex={-1} data-page-fully data-bg={dark?"dark":"light"} aria-labelledby={slug+"-title"} className={"slide px-6 lg:px-20 "+(dark?"bg-black text-white":"bg-white text-black")}>
        <div className="max-w-[1360px] w-full mx-auto py-6">
          <div className="flex justify-between text-sm font-bold border-b border-current pb-4">
            <span>Careers / China</span><span>0{i+1} / 0{roles.length}</span>
          </div>
          <h2 id={slug+"-title"} className="display my-6 [overflow-wrap:anywhere]" style={{fontSize:"clamp(min(2rem,9vw),5vw,5rem)"}}>{title}</h2>
          <p className="max-w-3xl text-lg leading-relaxed">{description}</p>
          <div className="grid lg:grid-cols-3 gap-7 lg:gap-12 my-9">
            {([["Responsibilities",first,second],["Requirements",requirements[title],skills],["How to apply","Email your CV, preferred city and availability. Include a work sample you have permission to share.",example]]).map(([heading,a,b])=>
              <div key={heading} className="border-t-2 border-current pt-4">
                <h3 className="font-bold text-xl">{heading}</h3>
                <p className="mt-3 leading-relaxed">{a}</p>
                <p className="mt-3 leading-relaxed">{heading==="How to apply"?"Suggested sample · ":""}{b}</p>
              </div>)}
          </div>
          <div className="flex flex-wrap gap-5 items-center">
            <a data-application={slug} href={email} className="btn btn-brand cut-sm" aria-label={"Apply by email for "+title}>Apply by email ↗</a>
            <a className="font-bold underline underline-offset-4" href={path}>{label} ↗</a>
            <a className="lg:ml-auto font-bold" href={i===roles.length-1?"/team":"#"+careerLinks[i+1].id}>{i===roles.length-1?"Meet our team ↗":roles[i+1][0]+" ↓"}</a>
          </div>
        </div>
      </section>
    })}
  </main>;
}
