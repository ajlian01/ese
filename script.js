/* ===================== DATA (add more items here anytime) ===================== */
const projects = [
  {
    id: "p1",
    tag: "Water systems",
    title: "Portable Water Filtration Project",
    photo: "g1.png",
    short: "Caleb Whang, Sangjin Jung, Cooper Sfarra",
    meta: "ongoing, 2026",
    body: [
      "Every single human alive needs water to survive. Despite this, one in four humans don’t have access to safely managed drinking water. Over 106 million people drink directly from untreated surface sources. This introduces illnesses, which was one of the biggest reasons behind the 1854 London cholera outbreak: untreated water with feces became drinking water, spreading the sickness.",
      "There is also correlation between inaccessible water to inaccessibility to electricity. As such, a need for some manual method of small-scale water purification may help on some level.",
      "We will be using a basic push-pump design for our filtration bottle. The filter should press-fit into a hole in the midsection of the bottle and through positive pressure will filter the water from one section to another. Once enough pressure is built up, the user can remove the pump from the bottle and open the cap. It is important to note that the filtered water may not be completely cleared of contaminants such as bacteria. "
    ]
  },
  {
    id: "p2",
    tag: "Water systems",
    title: "Dual-Function TENG Sensors",
    photo: "g2.png",
    short: "Michael, Ryan, Niran, and Alex",
    meta: "ongoing, 2026",
    body: [
      "It goes without saying that water is possibly the most important resource for nearly all life on Earth. Yet, inexpensive, secure access to drinkable water is one of the most pressing issues on the forefront of humanitarian endeavors.",
      "In lower-income communities, access to non-invasive, economically feasible water monitoring systems is severely limited, which can greatly delay the implementation of preventive measures. Without insight on the type and amount of pollutants, communities may unknowingly be drinking unsanitary water. Methods such as multi-parameter inline sensors are expensive, more difficult to install, and require large amounts of energy. ",
      "Triboelectric nanogenerators (which we will call TENGs) have been of recent interest to obviate the energy demands of such treatments. They are actually pretty cool! They can turn mechanical motion, such as tapping, compressing, and sliding into electrical energy through the triboelectric effect.",
      "If we zoom in, TENGs consist of two plates: one that is capable of donating electrons, and another that can be used to accept electrons. The process of contact electrification, (i.e. when you tap on the two plates), represents this transfer of electrons. As they separate, a potential difference is created and electrons flow through a wire to do electrical work, thereby providing the energy. When they are brought together, electrons flow in the opposite direction. Through periodic motion, electrons can transfer frequently between the two plates, creating an AC (alternating current) circuit, generating high voltages and low currents.",
      "By using TENGs, we can harvest the energy of water flowing through the pipes to create electricity. As the water flows, it presses against the sides of the pipes, where the TENGs are, thus causing contact electrification. This electricity can be used to create localized electric fields, which can puncture bacteria. It could also be used as a monitoring mechanism as well. One type of pollutant can interact differently with the TENG from another type of pollutant. Changes in amplitude, frequency, and waveform of the generated voltage/current can be attributed to a pollutant’s properties and concentration.",
      "Machine learning models have a promising position in the application of TENG-based water monitoring systems. By analyzing specific patterns in electric fields caused by particular contaminants, a machine learning model could predict water conditions and contaminant concentrations. This would be greatly helpful in making an autonomous system to manage water quality."
    ]
  },
  {
    id: "p3",
    tag: "Climate & Disaster Resilience",
    title: "Increasing the Layers of Brick/Brick Veneer and Changing Masonry Wall Ties’ Material in Buildings for Tornado Damage Resistance",
    photo: "g3.png",
    short: "Morrison Hug",
    meta: "ongoing, 2026",
    body: [
      "Main Question: How can tornado damage be limited and simultaneously be more easily measured through the use of increasing the layers of brick and changing the material of the masonry wall ties between them in buildings? ",
      "Examples of where houses probably could have been surveyed better with different masonry wall ties and layers of brick:",
      "Virginia Beach, VA (April 30, 2023): An EF3 tornado traveled through Northwestern Virginia Beach, damaging multiple houses in the neighborhood near Broad Bay and damaging a few residences in Fort Story. One notable characteristic of the tornado’s damage was that multiple large trees collapsed onto buildings, with the buildings themselves also experiencing substantial damage to the exterior walls. The roof sheathing was completely blown away on some buildings, and the building pictured below has had its brick wall taken down, leaving only the steel framing for the house behind. Thankfully, the tornado was not strong enough to destroy the interior walls as well, as the steel seemed to keep the house upright. However, other houses that were not brick-veneer were not as lucky, including the house made of only layers of brick. This proves that increasing layers of brick alone can not increase the chances of surviving from a tornado. Brick-veneer combinations do allow for better chances to measure tornado damage without the loss of the entire foundation, so this might be a good model to analyze how to avoid interior structural damage from strong winds.",
      "Mesquite-Rowlett, TX (December 26, 2015): A rare EF4 tornado formed in the Dallas-Fort Worth metropolitan area in December, causing widespread damage to the West of Lake Ray Hubbard. While the tornado itself was very powerful, there were some inconsistencies with the structural integrities of the buildings. For one, the laminated-fiber sheathing was paired with brick-veneer walls, which even if it was influential in reducing damage for the weaker EF3 tornado in Virginia Beach, clearly could not support itself with a higher-end storm. The brick ties that connected these layers of brick-veneer were also not implemented properly, with a lot of uneven surfaces resulting in falling brick posing a notable risk to the people living in the area during the event. Furthermore, there were several other factors that contributed to structural failure with this tornado. For example, powder-actuated pins of several heights also created an uneven foundation that the house was nailed down to, which usually is unrecommended in favor of deformed steel anchor bolts. Lastly, it is seen that light-gauge metal connectors that are more flexible are able to withstand wind by positioning themselves in a perpendicular direction to the nail shank, not directly pulling out the nails in the roof-to-wall connections. One thing to note with this final point is that roofs are less damaging to the people living inside of the roofs’ houses as they are usually torn off from the pressure inside, and tend to not collapse within the house, although there have been cases where this internal failure occurs. Therefore, roofs are not as much of a worry compared to internal walls collapsing parallel to the direction of the winds in a tornado, which move from left to right.",
      "Moore, OK and the BuildBlock ICF Walls (May 20, 2013): On May 20, 2013, an infamous EF5 tornado tore through the town of Moore, Oklahoma. Most houses were not even partially spared, and none were spared completely, but the ones that did manage to remain standing in the tornado’s path for the most part were built with BuildBlock branded ICF Walls. ICF Walls are composed of insulated concrete blocks that are stacked to create the exterior of a strong building, forming Expanded Polystyrene. These buildings have a steel rebar frame as well, which acts as the additional layer that brick-veneer buildings utilize to absorb heavy winds from a tornado. Due to the support that the steel frame brings to the already resistant insulated concrete, the Moore tornado was an example where an ICF wall was put to use, as a home on 149th Street in downtown Moore had its roof torn off, but its ICF safe rooms remained untouched. There was also another case where an ICF wall was utilized in the nearby town of Newcastle, where a man named Kenny who lived in the house did survive due to the interior remaining intact even when a Toyota Tundra was directly slammed against the house. The walls did not collapse on him, but even with this relief, the roof that was specifically attached to the ICF blocks managed to be torn off by the tornado, owing to the extreme winds of the EF5 tornado. While these stories prove that ICF structures are not invincible, they are protective towards those stationed in the interior of their house, meaning that they could reduce costs of housebuilding by not requiring a basement or storm shelter to exist in some houses with these building standards. However, the important thing to note is that they should not be considered a replacement for already existing basements.",
      "MY PLAN: Using these examples, I have come to the realization that my project will analyze both the structural impacts of brick-veneer houses compared to houses with ICF safe rooms. Of course, both of these materials on a large scale will be impossible to buy with a cheap price. However, my plan is to buy brick-veneer samples, in this case thin, partially fake brick samples that can be used for decoration"
      
    ]
  },
  {
    id: "p4",
    tag: "Climate & Disaster Resilience",
    title: "OptiRain - An Optimized Stormwater Drainage System For Flood Resilience",
    photo: "g4.png",
    short: "Meera Naveen",
    meta: "7 members · Winter 2026 · In progress",
    body: [
      "OptiRain: An exterior-wall installation that manages stormwater around urban homes while attempting to recover energy from flowing rainwater.",
      "Meera Naveen is working on a project virtually with 4 other students in the Earth and Energy category of the Conrad Challenge. As 2 team members are from Pakistan, they reflected on how heavy storms in monsoon season can overwhelm old drainage systems in dense urban areas and cause residents to be vulnerable to power outages. To solve this, they came up with OptiRain, a low-cost stormwater drainage and power generation extension that urban residents can implement directly to their homes. Utilizing recycled aggregates, this soil-layered panel redirects water through an overhead passage into a turbine, ensuring flood and power outage mitigation. Since this is a major endeavor, as of now they plan to collect data/conduct interviews as well as design a 3D printed model, along with added electronic parts, to simulate and test the model on a small scale. "
    ]
  }
];

const blogs = [
  {
    id: "b1", date: "Oct 7, 2026", title: "Portable Water Filtration Project", photo: "g1.png", excerpt: "Sangjin Jung, Caleb Whang", meta: "", body: [
      "As of 2024, about 1 in 4 people globally lack access to safely managed water—uncontaminated water from an advanced source available to anyone; a combined 2.1 billion people only have access to basic, limited, unimproved, or no services at all. The majority of these disparities in water quality are found in developing and rural regions (UNICEF 2025). This poses a chronic health challenge to a large amount of the population, with contaminated water remaining a relevant health risk today.",
      "Reverse osmosis is the process of applying pressure through a semi-permeable membrane to overcome osmotic pressure—the minimum pressure at which contaminants are unable to flow through a membrane—which (at pore sizes of around 0.1 nm) allows potable water to be filtered through. The use of reverse osmosis has been one that is gaining relevance in these regions, and the use of desalination plants has risen in recent years. (Jones et al., 2019). Based on this, there could be a way to make a smaller-scale use of reverse osmosis to filter water. Solutions like this already exist in things like the LifeStraw products. However, many of the smaller-scale uses of these rely on manual suction, which can be a bit difficult. So, our group is aiming to create something similar that can be hand-operated in an easier way (i.e., a push-down pump or crank-pump)."
    ]
  },
  {
    id: "b2", date: "Oct 7, 2026", title: "Systems for Floodwater Drainage and Hydropower", photo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_EBUO7tZfK0UWfwoZLOI8PNhGGt9n_UM9qEUDa3gVV4Ob4qvJva1641XW&s=10", excerpt: "Morrison Hug, Meera Naveen", meta: "", body: [
      "While flooding has remained a prominent concern throughout all of history, it is becoming especially important recently with the advancement of climate change. However, while many know this to be one of the likely causes of dangerous floods in prone areas, the main question is: How exactly is human activity causing floodwater to overflow floodprone areas? This question can be answered with four main responses. For one, the warmer air from climate change holds greater moisture, which allows heavier rainfall to occur in the first place. Also equally as influential is the rising sea levels from ice melt and humans building infrastructure in places that have naturally been prone to flooding, including floodplains and swamps. However, the main focus that relates back to our research is drought or the exact opposite, too much rain, which influences soil to become hardened and less semi-permeable, preventing water from falling through the crevices of soil and instead making it rush down already saturated or undersaturated soil. The predicament of soil being impermeable to water can be seen to affect several of the events that have occurred in mostly dry areas that typically are not used to great amounts of rain or temperate areas that do experience rain, but not to the extent that it has been witnessed before the flooding event. For example, the catastrophic floods that occurred on the West Coast of the United States (specifically California and the Sierra Nevada region) mainly were exacerbated by continuous atmospheric rivers impacting the area every few days. The onslaught of storms caused the soil to become hardened into mud, or at least become more saturated, unable to hold any additional water, inducing the flooding that was so prevalent in the inland regions of California.",
      "There are several strategies and lifestyle changes people can use to prevent the adverse effects of widespread flooding. On a small, indirect scale, people can limit the amount of carbon dioxide and methane that is let into the air with their day-to-day activities, reducing climate change. However, to combat the effects of soil that is oversaturated with or dried without water, it is important to realize that hydroelectric power uses flowing water to power its electricity, just like floodwater that can not be absorbed by soil. Therefore, hydroelectric power can become a result of moving floodwater, although not in the forms of complete dams that work for large river systems, but rather in the form of micro-hydrosystems. Micro-hydrosystems use the simple ideology of a spinning turbine producing electricity from water moving down a hill or quickly moving due to floods. Additionally, what is helpful about them is that they are implementable into any small creek or brook, which means that floodwater, as long as it is moving, would also potentially be a contender for this system. While the microhydro systems would prevent floodwater, it would also be necessary to provide a solution to the excess water present from the water going through the turbine. Therefore, semi-permeable soil and other systems may also be necessary to limit the amount of water that still is available to cause issues with flooding. For the Environmental Science and Engineering Club, we plan to develop an experimental design/prototype of a reconstructable intervention that can be placed outside someone’s house in coastal areas in order to…",
      "A) Improve drainage and prevent leakage/infrastructure damage during heavy storms, flash floods, and other situations",
      "B) Generate energy through hydropower (harnessing the force of floodwaters)",
      "As of now, we have completed initial sketches of our design. Some of its core elements (subject to change) include an overhead panel of added soil and vegetation (inspired by biophilic designs that increase permeability and absorption), a ramp that redirects water movement, and finally a connected piping system. This system releases water into a running motor that ultimately generates energy from hydropower. If we decide to continue with the thermal power idea, a pathway for research would be Wastewater Heat Recovery Systems / Heat Exchange technology, something that we could adapt and edit to meet the needs of our project.",
      "We plan to revise and expand our design and its concepts with Autodesk, Google Earth, and other softwares. As part of the Conrad Challenge, we plan to work with a larger team to finalize the design and do further research into a potential market, how to effectively pitch the idea, and the costs/practicality of putting it into place.",
      "We hope that from this project, we can get a starting point on designing smart, resilient infrastructure for residents in coastal areas, those who are usually first to be impacted by the consequences of climate change.",
      "Sources: https://www.edf.org/why-are-floods-hitting-more-places-and-people , https://www.motherearthnews.com/sustainable-living/renewable-energy/homestead-hydropower-zmaz05fmzsel/ , https://www.dri.edu/wet-soils-increase-flooding-during-atmospheric-river-storms/ "

    ]
  },
  {
    id: "b3", date: "April 22, 2026", title: "Light Pollution: A Serious Yet Reversible Issue", photo: "blog1.png", excerpt: "Janaia Nunez, Kate Leong", meta: "", body: [
      "	While more common forms of pollution include water pollution, air pollution, and greenhouse gas emissions, light itself can also be a pollutant. Light pollution impacts the natural visibility of the night sky, caused primarily through excess or improper use of artificial light. Due to outside light sources such as streetlamps, billboards, advertisements, and vehicle headlights, an overabundance of light particles are scattered throughout the atmosphere and reflect the light back into our eyes. Consequently, this disrupts humans’ biological clock, or circadian rhythm, since artificial light suppresses the body’s production of melatonin. This can lead to a number of sleep disorders such as insomnia and fragmented sleep/wake cycles.",
      "There are different types of light pollution, including skyglow, over-illumination, light clutter, glare, and light trespass. Skyglow, the most prominent and widespread type of light pollution, is the unnatural brightening of the night sky over inhabited/industrial areas that often creates a visible “dome” of light over these areas. ",
      "Despite the pressing matter at hand, there are still methods to reduce its harmful effects and reverse the problem as a whole. Light pollution is a widespread issue that is found to be dominant in populated cities such as Tokyo, New York City, Los Angeles, and many more. This is due to their expanse of street lighting, billboard lighting, illuminated buildings, and many more along those lines. Although there are various countries that show no noticeable signs of pollution, this extensive use of artificial light in neighboring countries can pollute skies far beyond their borders.",
      ""
    ]
  },
  {
    id: "b4", date: "May 14, 2025", title: "How to Reduce the Urban Heat Island Effect", photo: "https://assets.science.nasa.gov/dynamicimage/assets/science/esd/eo/images/imagerecords/7000/7205/atlanta_etm_2000241.jpg?w=540&h=718&fit=clip", excerpt: "Morrison Hug, Alexander Choi", meta: "", body: [
      "Climate change is heavily affecting us as a civilization, whether through flooding disasters, mass drought, severe weather, or, the most obvious of them all, the extensive heat. Heat is created by a wide variety of factors, including the burning of fossil fuels, the piling of landfills, and as will be addressed in this reading, impermeable surfaces absorbing heat instead of allowing it to seep through or reflect. Impermeable surfaces are especially prevalent in places such as cities, where concrete and dark surfaces are very common. These surfaces do not allow light to reflect and escape a city or urban area, therefore making it sit around in the region until the heat builds up. This phenomenon is known as the urban heat island effect.",
      "The urban heat island effect is getting progressively worse as more impervious surfaces and dark surfaces are added to the environment of a city. The heat in cities, as documented by the article “No More Pavement! The Problem of Impervious Surfaces”, the nocturnal temperatures of urban areas can be 14 degrees Fahrenheit warmer than in countryside environments, all due to the impermeable, non-reflective surfaces in the city. Warmer temperatures are also not the only problem associated with impervious concrete surfaces used for buildings and roads. Additionally, flooding and runoff is more likely to occur, as roads can not absorb water and send it into a storm drainage system. Another problem influenced by this impermeable concrete and these other impervious materials is that the water is more likely to become polluted for local ecosystems. When rainwater mixes with the ground of concrete or the sides of buildings, it picks up materials that pollute the water, like ground gases and oil. This may impact environments by causing the water that oceanic animals live in to become contaminated, to the point where they could die. This would ruin ecosystems in urban areas and impact us as consumers of parts of those ecosystems.",
      "So, what are the solutions to this situation? For one, permeable materials could be used as a substitute for roads and buildings. Certain permeable concrete, like the products sometimes provided by Quikrete, allows for heat to not be trapped above the roads and be reflected out of a city, where concrete is so prevalent. Plus, porous roads also swallow any poisonous materials that rainwater could mix with and allow runoff to easily enter into storm drainage. As well as this, green roofs can be utilized, roofs on buildings that reflect a color less likely to absorb, and rather reflect heat out of the environment. These green roofs could also be used for environments of certain species that typically reside in areas where cities are built. For us, we are using the first option to specifically prevent heat from staying in a city environment. We are comparing the effects of impervious concrete on roads to the effects of permeable pavement to see which type reflects heat more efficiently. After we figure this out, we will use online models to measure the specifics of how heat is reduced by permeable surfaces. Hopefully, this will influence some cities to use permeable pavements for their roads, for more reasons than one.",

    ]
  },
  
];

const team = [
  { name: "Angela Liang", role: "President", photo: "angela.jpg", bio: "Angela upkeeps the website, updating & editing blogs and project descriptions for each group. She manages club logistics and maintains the club funds." },
  { name: "Yi-An Jin", role: "President", photo: "yian.png", bio: "Yi-An manages outreach communications, finding opportunities to collaborate with local green organizations such as Sierra Club and Tenafly Nature Center." },
  { name: "Caleb Whang", role: "Vice President", photo: "caleb.png", bio: "Caleb manages outreach communications, organizing fun community events for club members to participate in and club fundraisers for project materials." },
  { name: "Ryan Yu", role: "Secretary", photo: "ryan.png", bio: "Ryan records all meetings, logging work done each week and objectives for each month." },
  { name: "Sangjin Jung", role: "Communications", photo: "team-placeholder.svg", bio: "Sangjin manages communications between groups, making sure materials are ordered and needs are communicated." },
];

/* ===================== NAV ACTIVE STATE ===================== */
/* Each <body> carries data-page="home|projects|blogs|team" and nav links carry data-page too. */
(function setActiveNav() {
  const current = document.body.dataset.page;
  document.querySelectorAll('.nav-links a[data-page]').forEach(a => {
    a.classList.toggle('active', a.dataset.page === current);
  });
})();

/* ===================== LIST RENDERING ===================== */
function renderProjects() {
  const el = document.getElementById('projects-list');
  if (!el) return;
  el.innerHTML = projects.map(p => `
    <a class="project-row" href="project-detail.html?id=${p.id}">
      <div class="project-photo"><img src="${p.photo}" alt="${p.title}"></div>
      <div class="project-info">
        <div class="project-tag">${p.tag}</div>
        <h3>${p.title}</h3>
        <p>${p.short}</p>
        <span class="read-link">Read the full story <span class="arrow">→</span></span>
      </div>
    </a>
  `).join('');
}

function renderBlogs() {
  const el = document.getElementById('blogs-list');
  if (!el) return;
  el.innerHTML = blogs.map(b => `
    <a class="blog-card" href="blog-detail.html?id=${b.id}">
      <div class="blog-photo"><img src="${b.photo}" alt="${b.title}"></div>
      <div class="blog-body">
        <div class="blog-date">${b.date}</div>
        <h4>${b.title}</h4>
        <p>${b.excerpt}</p>
      </div>
    </a>
  `).join('');
}

function renderTeam() {
  const el = document.getElementById('team-list');
  if (!el) return;
  el.innerHTML = team.map(t => `
    <div class="team-card">
      <div class="team-photo"><img src="${t.photo}" alt="Placeholder portrait for ${t.name}"></div>
      <h4>${t.name}</h4>
      <div class="team-role">${t.role}</div>
      <p>${t.bio}</p>
    </div>
  `).join('');
}

/* ===================== DETAIL PAGE RENDERING ===================== */
function renderProjectDetail() {
  const wrap = document.getElementById('project-detail-wrap');
  if (!wrap) return;
  const id = new URLSearchParams(window.location.search).get('id');
  const p = projects.find(x => x.id === id) || projects[0];
  document.getElementById('pd-tag').textContent = p.tag;
  document.getElementById('pd-title').textContent = p.title;
  document.getElementById('pd-meta').textContent = p.meta;
  document.getElementById('pd-photo').src = p.photo;
  document.getElementById('pd-photo').alt = p.title;
  document.getElementById('pd-body').innerHTML = p.body.map(par => `<p>${par}</p>`).join('');
  document.title = p.title + " — ESE Club";
}

function renderBlogDetail() {
  const wrap = document.getElementById('blog-detail-wrap');
  if (!wrap) return;
  const id = new URLSearchParams(window.location.search).get('id');
  const b = blogs.find(x => x.id === id) || blogs[0];
  document.getElementById('bd-date').textContent = b.date;
  document.getElementById('bd-title').textContent = b.title;
  document.getElementById('bd-meta').textContent = b.meta;
  document.getElementById('bd-photo').src = b.photo;
  document.getElementById('bd-photo').alt = b.title;
  document.getElementById('bd-body').innerHTML = b.body.map(par => `<p>${par}</p>`).join('');
  document.title = b.title + " — ESE Club";
}

/* Run whichever render functions apply to the current page */
renderProjects();
renderBlogs();
renderTeam();
renderProjectDetail();
renderBlogDetail();

/* ===================== CONTACT FORM HANDLER ===================== */
(function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/YOUR_FORMSPREE_ID";

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const data = new FormData(form);
    const name = data.get("name").trim();
    const email = data.get("email").trim();
    const message = data.get("message").trim();

    statusEl.className = "";
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    // If Formspree endpoint is configured, send directly via AJAX
    if (!FORMSPREE_ENDPOINT.includes("YOUR_FORMSPREE_ID")) {
      try {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data
        });

        if (response.ok) {
          form.reset();
          statusEl.textContent = "Message sent! We'll get back to you soon.";
        } else {
          throw new Error("Submission failed");
        }
      } catch (err) {
        statusEl.className = "error";
        statusEl.textContent = "Could not send directly—opening your email app instead.";
        openMailto(name, email, message);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send message";
      }
      return;
    }

    // Fallback: open pre-filled email draft
    openMailto(name, email, message);
    statusEl.textContent = "Opening your email client to send...";
    submitBtn.disabled = false;
    submitBtn.textContent = "Send message";
  });

  function openMailto(name, email, message) {
    const subject = encodeURIComponent(`ESE Club Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:anglia28@bergen.org?subject=${subject}&body=${body}`;
  }
})();
