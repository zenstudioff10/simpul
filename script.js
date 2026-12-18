const NAV_OFFSET = 40;
const FIRST_INTEREST = 'lingkungan';
const ARC_STEP = 21;
const ARC_STEP_SMALL = 19;
const SMALL_SCREEN = 800;
const TAG_GAP = 38;
const GLOBE_TURN = 3;
const ARC_SPACE_SMALL = 50;
const ARC_SPACE = 70;
const AVATAR_DELAY = 0.08;
const RESTART_DELAY = 10;

const PEOPLE_PHOTO = {
    'DS': 'foto/dimas.jpg',
    'RA': 'foto/rina.jpg',
    'MK': 'foto/michael.jpg',
    'YT': 'foto/yuliana.jpg',
    'BW': 'foto/bagus.jpg',
    'LH': 'foto/lestari.jpg',
    'HG': 'foto/hendra.jpg',
    'SM': 'foto/sinta.jpg',
    'AW': 'foto/andreas.jpg',
    'FN': 'foto/fajar.jpg',
};

const interestData = {
    'lingkungan': {
        name: 'Lingkungan',
        people: ['DS', 'FN', 'MK'],
        text: 'Rekan untuk program pilah sampah, kompos sekolah, atau kebun kota.',
    },
    'edukasi': {
        name: 'Edukasi',
        people: ['YT', 'LH', 'SM'],
        text: 'Dapat diajak mengisi kelas literasi, taman baca, atau bimbingan belajar.',
    },
    'umkm': {
        name: 'UMKM',
        people: ['MK', 'BW', 'YT'],
        text: 'Pelaku usaha kecil yang dapat saling membantu dalam hal kemasan dan pemasaran.',
    },
    'kesehatan': {
        name: 'Kesehatan',
        people: ['RA', 'AW'],
        text: 'Pemateri penyuluhan gizi, kesehatan remaja, atau bakti sosial.',
    },
    'teknologi': {
        name: 'Teknologi',
        people: ['LH', 'DS', 'SM'],
        text: 'Orang yang dapat membantu membuat situs komunitas atau mengajarkan keamanan data.',
    },
    'relawan': {
        name: 'Relawan',
        people: ['HG', 'YT', 'DS', 'FN'],
        text: 'Dapat dihubungi dengan cepat saat sekolah atau warga membutuhkan bantuan tenaga.',
    },
    'kreatif': {
        name: 'Kreatif',
        people: ['SM', 'BW', 'MK'],
        text: 'Untuk dokumentasi acara, poster kampanye, dan konten media sosial.',
    },
    'padel': {
        name: 'Padel',
        people: ['DS', 'LH', 'SM'],
        text: 'Teman bermain padel pada akhir pekan. Banyak kenalan lintas bidang berawal dari lapangan.',
    },
};

function startWebsite() {
    const allScrollButton = document.querySelectorAll('[data-target]');
    for (let index = 0; index < allScrollButton.length; index++) {
        allScrollButton[index].addEventListener('click', scrollToSection);
    }

    document.querySelector('.menuButton').addEventListener('click', toggleMenu);
    document.addEventListener('keydown', pressEscapeMenu);
    window.addEventListener('scroll', shadeNav);
    window.addEventListener('resize', placeArc);

    makeArcTag();
    pickInterest(FIRST_INTEREST);
}

function scrollToSection() {
    const target = event.currentTarget.getAttribute('data-target');
    document.querySelector('.mobileMenu').classList.remove('openMenu');
    document.getElementById(target).scrollIntoView({ behavior: 'smooth' });
}

function pressEscapeMenu() {
    if (event.key === 'Escape') {
        document.querySelector('.mobileMenu').classList.remove('openMenu');
    }
}

function toggleMenu() {
    document.querySelector('.mobileMenu').classList.toggle('openMenu');
}

function shadeNav() {
    const frameNav = document.querySelector('.frameNav');

    if (window.scrollY > NAV_OFFSET) {
        frameNav.classList.add('scrolledNav');
    }
    else {
        frameNav.classList.remove('scrolledNav');
    }
}

function makeArcTag() {
    const arcTagDiv = document.querySelector('.arcTagDiv');
    const allName = Object.keys(interestData);

    for (let index = 0; index < allName.length; index++) {
        const arcTag = document.createElement('button');

        arcTag.classList.add('arcTag');
        arcTag.textContent = interestData[allName[index]].name;
        arcTag.setAttribute('data-interest', allName[index]);
        arcTag.setAttribute('data-index', index);
        arcTag.addEventListener('click', chooseInterest);
        arcTagDiv.appendChild(arcTag);
    }

    placeArc();
}

function placeArc() {
    const outerSize = document.querySelector('.outerLine').offsetWidth;
    const allArcTag = document.querySelectorAll('.arcTag');
    const tagRadius = outerSize / 2 + TAG_GAP;
    const smallScreen = window.innerWidth < SMALL_SCREEN;
    let arcStep = ARC_STEP;

    if (smallScreen) {
        arcStep = ARC_STEP_SMALL;
    }

    for (let index = 0; index < allArcTag.length; index++) {
        const arcTag = allArcTag[index];
        const angle = (index - (allArcTag.length - 1) / 2) * arcStep;
        arcTag.setAttribute('data-angle', angle);

        if (smallScreen) {
            arcTag.style.transform = '';
        }
        else {
            arcTag.style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${tagRadius}px)`;
        }
    }

    if (smallScreen) {
        const tagHeight = document.querySelector('.arcTagDiv').offsetHeight;
        document.querySelector('.arcDiv').style.height = `${outerSize / 2 + tagHeight + ARC_SPACE_SMALL}px`;
    }
    else {
        document.querySelector('.arcDiv').style.height = `${tagRadius + ARC_SPACE}px`;
    }
    moveDot();
}

function moveDot() {
    const outerSize = document.querySelector('.outerLine').offsetWidth;
    const activeTag = document.querySelector('.activeArc');
    let angle = 0;

    if (activeTag !== null) {
        angle = activeTag.getAttribute('data-angle');
    }

    document.querySelector('.arcDot').style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${outerSize / 2}px)`;
    document.querySelector('.globeImage').style.transform = `scale(1.16) rotate(${-angle * GLOBE_TURN}deg)`;
}

function chooseInterest() {
    pickInterest(event.currentTarget.getAttribute('data-interest'));
}

function pickInterest(interestName) {
    const interest = interestData[interestName];
    const allArcTag = document.querySelectorAll('.arcTag');
    const avatarDiv = document.querySelector('.avatarDiv');

    for (let index = 0; index < allArcTag.length; index++) {
        const arcTag = allArcTag[index];
        if (arcTag.getAttribute('data-interest') === interestName) {
            arcTag.classList.add('activeArc');
        }
        else {
            arcTag.classList.remove('activeArc');
        }
    }

    document.querySelector('.pilihName').textContent = interest.name;
    document.querySelector('.pilihCount').textContent = `${interest.people.length} orang di jaringanmu`;
    document.querySelector('.pilihText').textContent = interest.text;

    avatarDiv.innerHTML = '';
    for (let index = 0; index < interest.people.length; index++) {
        const avatar = document.createElement('span');
        avatar.classList.add('avatarCircle');
        avatar.textContent = interest.people[index];
        avatar.style.animationDelay = `${index * AVATAR_DELAY}s`;

        const avatarImage = document.createElement('img');
        avatarImage.classList.add('avatarImage');
        avatarImage.src = PEOPLE_PHOTO[interest.people[index]];
        avatarImage.alt = '';
        avatar.appendChild(avatarImage);
        avatarDiv.appendChild(avatar);
    }

    const pilihInfo = document.querySelector('.pilihInfo');
    pilihInfo.classList.remove('changeInfo');
    setTimeout(() => {
        pilihInfo.classList.add('changeInfo');
    }, RESTART_DELAY);

    moveDot();
}

startWebsite();
