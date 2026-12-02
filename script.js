// Force scroll to top instantly on reload before anything renders
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}
window.scrollTo(0, 0);

// Lock body scroll immediately on load
document.body.classList.add('loading');

// Fade out blackhole loader screen on page load and unlock scroll
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
  setTimeout(() => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('fade-out');
    document.body.classList.remove('loading');
  }, 2200);
});

const novels = [
  // 8 Published Novels
  { 
    id: 1, 
    title: "Disaster-Level Player Is Too Good at Broadcasting", 
    status: "Published", 
    platform: "Webnovel", 
    link: "https://www.webnovel.com/book/disaster-level-player-is-too-good-at-broadcasting_34718869600180705", 
    img: "images/streaming.jpeg", 
    desc: "Kang Min was the only one to make it past the 600th Floor. After clearing the 666th floor in total solitude he faces death. However, for some reason he wakes up 13 years in the future..\n\nBut what's this?\n[Constellation Stream] - Players can now stream their hunts and floor clears to viewers and gods who sponsor coins and promise more power and fame.\n\nHe is sure to take over faster than anyone...after all he was the sole human to clear 666 Floors.\n\nThe world-ending livestream of the 666th Floor Veteran starts now!!!" 
  },
  { 
    id: 2, 
    title: "I Killed the Main Characters", 
    status: "Published", 
    platform: "Webnovel", 
    link: "https://www.webnovel.com/book/i-killed-the-main-characters_30292728206215605", 
    img: "images/killedmain.jpeg", 
    desc: "To save a doomed fantasy world, I killed the main characters, then destroyed the game world, and fell into another timeline as the academy's top seat and rival to the protagonist. Now, I'm trying to save the world and steer it towards a better ending… But I'm the final boss." 
  },
  { 
    id: 3, 
    title: "Terminally-ill Instructor in Romance Fantasy", 
    status: "Published", 
    platform: "Webnovel", 
    link: "https://www.webnovel.com/book/terminally-ill-instructor-in-romance-fantasy_31586351508966105", 
    img: "images/terminallyill.jpeg", 
    desc: "I fell into a romance fantasy game full of dreams and hopes. But the genre was not what it seemed or said to be…" 
  },
  { 
    id: 4, 
    title: "Grab the Manual and Debut", 
    status: "Published", 
    platform: "Webnovel", 
    link: "https://www.webnovel.com/book/grab-the-manual-and-debut!_34514217900531405", 
    img: "images/debut.jpeg", 
    desc: "Heart Attack from exhaustion, a stage accident during a final rehearsal, a manager's car crash on the way to the audition, a sudden seizure from malnutrition, even poisoning from an overzealous sasaeng fan... I had lost count.\n\nCan I really debut without dying this time?" 
  },
  { 
    id: 5, 
    title: "Even if I'm a Level 0, Still Gotta Work", 
    status: "Published", 
    platform: "PocketFM", 
    link: "https://pocketfm.com/show/level-0-raises-s-classes/8838d0c88a29ac5b16c15ba1ad7eda3fc5c8e51c", 
    img: "images/level0.jpeg", 
    desc: "I am an employee at the Hunters Association, my former dreams of streaming being crushed when my unlevelable rank collided with the reality of the Tower.\n\nEven with no future in ascension, I've still got to make money\n\nBut these hunters I'm managing...they are a bit strange." 
  },
  { 
    id: 8, 
    title: "The Third Generation Chaebol Finds Investing Way Too Easy", 
    status: "Published", 
    platform: "Webnovel", 
    link: "https://www.webnovel.com", 
    img: "images/investing too easy.jpeg", 
    desc: "I was a useless bum who knew nothing but how to squander my family's money.\n\nThen, one day, I received a video from my future self attached with news headlines photos.\n[The Fall of a Conglomerate: How the Duan Group Lost Its Multi-Billion-Won Empire.]\n[Duan Family Son Found Dead. Police Suspect Suicide Following Financial Scandal and Family Tragedy.]\n\nFortunately, I was given another chance.\nAnd with it came an ability that lets me see the value of anything I invest in.\n\nStocks? Cryptocurrency? Real estate? Startups?\nIf it's worth investing in, I can see its future.\n\nWell, if making money is this easy, shouldn't I be able to build an empire of my own?" 
  },
  { 
    id: 14, 
    title: "To Hell With Regression, I'm Going to Debut!", 
    status: "Published", 
    platform: "Webnovel", 
    link: "https://www.webnovel.com", 
    img: "images/Hell Debut.jpeg", 
    desc: "After surviving an apocalypse and finally returning to Earth, I thought I could live a normal life.\n『Contribution to the Completion of the Apocalypse: 0.87%』\n『Your contribution to the world's salvation has been deemed insufficient.』\n『New Objective: Debut as an Idol.』\n『Failure Penalty: Forced Return to the Otherworld.』\n...You've got to be kidding me.\nI have absolutely no intention of going back to that hellhole.\nTo hell with regression. I'm going to debut!" 
  },
  { 
    id: 16, 
    title: "On the Day I Became an Actor, Gates Appeared", 
    status: "Published", 
    platform: "Webnovel", 
    link: "https://www.webnovel.com", 
    img: "images/actor gates.jpeg", 
    desc: "Film school graduate Kim Hanseong finally landed a role at a major agency. On the very day he was supposed to film, gates appeared.\n\nThey tore open passages to other worlds and unleashed monsters. In response, superhumans known as hunters awakened to fight them.\n\nAnd amidst that Hanseong discovers a strange ability: whenever he fully immerses himself in a role, he gains the abilities and skills of that character.\n\n[Breaking] S-Rank Hunter Gang Hyuk to receive his own movie after retiring\n-Posted by u/GateWatcher77\n-[Gang Hyuk. THE Gang Hyuk. Retired for 6 years and now he's getting a biopic?? Casting for the lead role opens next week.]\n\nIf he's going to survive in this cutthroat world, he needs that role. Play the strongest hunter alive, and he takes his power for himself.\n\n\"But what are these conditions to be met?\"" 
  },
  
  // 2 Currently Active Patreon Daily Release Novels
  { 
    id: 6, 
    title: "EX-Grade Summons Live in My Inventory", 
    status: "Patreon Live", 
    platform: "Patreon", 
    link: "https://www.patreon.com/14855594/join", 
    img: "images/exsummons.jpeg", 
    desc: "After I got divorced, ex-grade summons started appearing in my inventory. Daily advance chapters live on Patreon." 
  },
  { 
    id: 7, 
    title: "Level-99 Necromancer is Too Good at Farming", 
    status: "Patreon Live", 
    platform: "Patreon", 
    link: "https://www.patreon.com/14855594/join", 
    img: "images/level99.jpeg", 
    desc: "After reaching the summit and met by betrayal, Kang Soo is forced into a contract by the cruel Constellation Stream, and exiled back to Floor 49—a desolate, man-eating wasteland three years in the future to become its floor Boss and stop climbers from ascending the tower.\n\nHe might be a death-magic user, but he's about to make this barren floor the safest, best-fed stop in the entire Tower.\nAnd he'll free humanity while he's at it!. Daily releases live on Patreon." 
  },
  
  // 6 Coming Soon Novels
  { id: 9, title: "I Picked Up an Outer God's Grimoire as a Part-time Cafe Worker", status: "Coming Soon", platform: "Webnovel", link: "#", img: "images/outergod.jpeg", desc: "" },
  { id: 10, title: "I Returned to 1924 and Started a Mage Company", status: "Coming Soon", platform: "Webnovel", link: "#", img: "images/1924mage.jpeg", desc: "" },
  { id: 11, title: "Managing Ghost Stories is Way Too Easy for an Office Worker", status: "Coming Soon", platform: "Webnovel", link: "#", img: "images/ghostmanager.jpeg", desc: "" },
  { id: 12, title: "I Raised the Scoundrel Protagonists Too Well", status: "Coming Soon", platform: "Patreon", link: "https://www.patreon.com/14855594/join", img: "images/raisingprotags.jpeg", desc: "" },
  { id: 13, title: "Monopolizing Skills to the 200th Floor", status: "Coming Soon", platform: "Patreon", link: "https://www.patreon.com/14855594/join", img: "images/200floor.jpeg", desc: "" },
  { id: 15, title: "I'm a Max-Level Space Marine, Please Let Me Quit", status: "Coming Soon", platform: "Patreon", link: "https://www.patreon.com/14855594/join", img: "images/space marine.jpeg", desc: "" }
];

// Render Directory Grid
const grid = document.getElementById('novelGrid');

function renderGrid(filter = 'all') {
  grid.innerHTML = '';
  const filtered = filter === 'all' ? novels : novels.filter(n => n.status === filter);
  
  filtered.forEach(n => {
    const card = document.createElement('div');
    card.className = 'novel-card';
    card.innerHTML = `
      <div class="cover-wrapper" onclick="openModal(${n.id})" style="cursor: pointer;">
        <img src="${n.img}" alt="${n.title}">
        <span class="badge" style="${n.status === 'Coming Soon' ? 'border-color: #94a3b8; color: #94a3b8;' : ''}">${n.status}</span>
      </div>
      <div class="novel-info">
        <h3 class="novel-title">${n.title}</h3>
        ${n.desc ? `<p class="novel-synopsis">${n.desc}</p>` : '<p class="novel-synopsis" style="font-style: italic; opacity: 0.5;">Classified / Launching Soon</p>'}
        <button class="read-btn" onclick="openModal(${n.id})">Read Details</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Infinite Marquee Ticker Setup (Duplicated array items for seamless infinite loop effect)
const track = document.getElementById('carouselStage');
const featured = novels.filter(n => n.status !== 'Coming Soon');

const marqueeItems = [...featured, ...featured];

marqueeItems.forEach((n) => {
  const card = document.createElement('div');
  card.className = 'carousel-card';
  card.style.aspectRatio = '1148 / 1532';
  card.innerHTML = `<img src="${n.img}" alt="${n.title}" style="width: 100%; height: 100%; object-fit: cover;">`;
  
  card.onclick = () => {
    openModal(n.id);
  };
  
  track.appendChild(card);
});

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderGrid(e.target.getAttribute('data-filter'));
  });
});

// Modal Logic
const modal = document.getElementById('novelModal');

function openModal(id) {
  const item = novels.find(n => n.id === id);
  if (!item) return;
  
  const modalContentBox = modal.querySelector('.modal-content');
  const coverUrl = item.img;
  
  let buttonHtml = '';
  if (item.status === 'Coming Soon') {
    buttonHtml = `<a href="#" class="read-btn" style="opacity: 0.5; pointer-events: none; margin-top: 1rem; display: block; text-align: center;">Coming Soon</a>`;
  } else if (item.status === 'Patreon Live') {
    buttonHtml = `<a href="${item.link}" target="_blank" class="read-btn" style="margin-top: 1rem; display: block; text-align: center;">Read Daily on Patreon</a>`;
  } else {
    buttonHtml = `<a href="${item.link}" target="_blank" class="read-btn" style="margin-top: 1rem; display: block; text-align: center;">Read on ${item.platform}</a>`;
  }

  modalContentBox.innerHTML = `
    <button class="modal-close" id="modalClose">&times;</button>
    <div style="display: flex; gap: 1.5rem; flex-direction: ${window.innerWidth < 768 ? 'column' : 'row'}; align-items: center; margin-top: 1rem;">
      <div style="width: 170px; min-width: 170px; aspect-ratio: 1148 / 1532; border-radius: 8px; overflow: hidden; box-shadow: 0 0 15px rgba(255,255,255,0.1);">
        <img src="${coverUrl}" alt="${item.title}" style="width: 100%; height: 100%; object-fit: cover;">
      </div>
      <div style="flex-grow: 1; text-align: left;">
        <span class="badge" style="position: static; display: inline-block; margin-bottom: 0.5rem; ${item.status === 'Coming Soon' ? 'border-color: #94a3b8; color: #94a3b8;' : ''}">${item.status}</span>
        <h2 style="font-family: 'Orbitron', sans-serif; font-size: 1.2rem; color: #fff; margin-bottom: 0.75rem; line-height: 1.3;">${item.title}</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted); line-height: 1.5; margin-bottom: 1rem; white-space: pre-line; max-height: 250px; overflow-y: auto;">${item.desc || 'Classified archive data. Synopsis unlocks upon release.'}</p>
        ${buttonHtml}
      </div>
    </div>
  `;
  
  document.getElementById('modalClose').addEventListener('click', closeModal);
  modal.classList.add('active');
}

function closeModal() {
  modal.classList.remove('active');
}

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    closeModal();
  }
});

renderGrid();

// Mobile Hamburger Menu Toggle Logic
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  document.querySelectorAll('.nav-item').forEach(link => {
    link.addEventListener('click', () => {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });

  document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
      menuToggle.classList.remove('active');
      navLinks.classList.remove('active');
    }
  });
}
