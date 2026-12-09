const REVEAL_OFFSET = 80;
const NAV_OFFSET = 40;
const FIRST_INTEREST = 'liburan';
const ARC_STEP = 24;
const ARC_STEP_SMALL = 19;
const SMALL_SCREEN = 800;
const TAG_GAP = 38;
const GLOBE_TURN = 3;
const FALL_COLUMN = 3;
const FALL_ROUND = 4;

const PHOTO_SIZE = '?w=120&h=120&fit=crop&crop=faces&q=75';
const PEOPLE_PHOTO = {
    'DS': 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d',
    'RA': 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2',
    'MK': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7',
    'YT': 'https://images.unsplash.com/photo-1534528741775-53994a69daeb',
    'BW': 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6',
    'LH': 'https://images.unsplash.com/photo-1548142813-c348350df52b',
    'HG': 'https://images.unsplash.com/photo-1618077360395-f3068be8e001',
    'SM': 'https://images.unsplash.com/photo-1544725176-7c40e5a71c5e',
    'AW': 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d',
    'FN': 'https://images.unsplash.com/photo-1557862921-37829c790f19',
};

const fallPeople = [
    ['DS', 'Dimas Saputra', 'Manajer bank', 'golf', 'bluePen'],
    ['RA', 'Rina Anggraini', 'Dokter gigi', 'liburan', 'redPen'],
    ['MK', 'Michael Kurniawan', 'Pemilik showroom mobil', 'pemilik usaha', 'blackPen'],
    ['YT', 'Yuliana Tan', 'Pemilik agen travel', 'liburan', 'redPen'],
    ['BW', 'Bagus Wicaksono', 'Chef dan pemilik resto', 'kuliner', 'greenPen'],
    ['LH', 'Lestari Hapsari', 'Agen properti', 'properti', 'bluePen'],
    ['HG', 'Hendra Gunawan', 'Direktur pabrik garmen', 'liburan', 'redPen'],
    ['SM', 'Sinta Maharani', 'Food blogger', 'kuliner', 'greenPen'],
    ['AW', 'Andreas Wijaya', 'Pemilik klinik fisioterapi', 'kesehatan', 'blackPen'],
    ['FN', 'Fajar Nugroho', 'Developer perumahan', 'properti', 'bluePen'],
];

const interestData = {
    'kesehatan': {
        name: 'Kesehatan',
        people: ['RA', 'AW'],
        text: 'Misalnya kalau kamu jual alat kesehatan atau asuransi.',
    },
    'kuliner': {
        name: 'Kuliner',
        people: ['BW', 'SM'],
        text: 'Pas untuk pemasok bahan dan alat dapur.',
    },
    'liburan': {
        name: 'Liburan',
        people: ['RA', 'YT', 'HG', 'SM'],
        text: 'Orang yang bisa ditawari paket tur atau asuransi perjalanan.',
    },
    'properti': {
        name: 'Properti',
        people: ['DS', 'LH', 'FN'],
        text: 'Calon pembeli rumah, ruko, atau apartemen.',
    },
    'golf': {
        name: 'Golf',
        people: ['DS', 'MK', 'FN'],
        text: 'Biasanya cocok untuk acara relasi dan keanggotaan klub.',
    },
    'usaha': {
        name: 'Pemilik Usaha',
        people: ['MK', 'YT', 'BW', 'HG', 'AW'],
        text: 'Bisa ditawari modal usaha, aplikasi kasir, atau jasa iklan.',
    },
};

function startWebsite() {
    const allScrollButton = document.querySelectorAll('[data-target]');
    for (let index = 0; index < allScrollButton.length; index++) {
        allScrollButton[index].addEventListener('click', scrollToSection);
    }

    document.querySelector('.menuButton').addEventListener('click', toggleMenu);
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('scroll', shadeNav);
    window.addEventListener('resize', placeArc);

    makeFall();
    makeArcTag();
    pickInterest(FIRST_INTEREST);
    revealOnScroll();
}

function scrollToSection() {
    const target = event.currentTarget.getAttribute('data-target');
    document.querySelector('.mobileMenu').classList.remove('openMenu');
    document.getElementById(target).scrollIntoView({ behavior: 'smooth' });
}

function toggleMenu() {
    document.querySelector('.mobileMenu').classList.toggle('openMenu');
}

function makeFall() {
    const fallDiv = document.querySelector('.fallDiv');

    for (let index = 0; index < FALL_COLUMN; index++) {
        const fallColumn = document.createElement('div');
        const fallTrack = document.createElement('div');

        fallColumn.classList.add('fallColumn');
        fallTrack.classList.add('fallTrack');

        for (let round = 0; round < FALL_ROUND; round++) {
            for (let i = index; i < fallPeople.length; i += FALL_COLUMN) {
                fallTrack.appendChild(makeFallCard(fallPeople[i]));
            }
        }

        fallColumn.appendChild(fallTrack);
        fallDiv.appendChild(fallColumn);
    }
}

function makeFallCard(person) {
    const fallCard = document.createElement('div');
    const fallPhoto = document.createElement('img');
    const fallName = document.createElement('div');
    const fallJob = document.createElement('div');
    const fallTag = document.createElement('span');

    fallCard.classList.add('fallCard');
    fallPhoto.classList.add('fallPhoto');
    fallPhoto.src = PEOPLE_PHOTO[person[0]] + PHOTO_SIZE;
    fallPhoto.alt = '';
    fallName.classList.add('fallName');
    fallName.textContent = person[1];
    fallJob.classList.add('fallJob');
    fallJob.textContent = person[2];
    fallTag.classList.add('fallTag');
    fallTag.classList.add(person[4]);
    fallTag.textContent = person[3];

    fallCard.appendChild(fallPhoto);
    fallCard.appendChild(fallName);
    fallCard.appendChild(fallJob);
    fallCard.appendChild(fallTag);
    return fallCard;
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

function revealOnScroll() {
    const allRevealItem = document.querySelectorAll('.revealItem');

    for (let index = 0; index < allRevealItem.length; index++) {
        const itemTop = allRevealItem[index].getBoundingClientRect().top;

        if (itemTop < window.innerHeight - REVEAL_OFFSET) {
            allRevealItem[index].classList.add('showItem');
        }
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
        const angle = (index - (allArcTag.length - 1) / 2) * arcStep;
        allArcTag[index].setAttribute('data-angle', angle);

        if (smallScreen) {
            allArcTag[index].style.transform = '';
        }
        else {
            allArcTag[index].style.transform = `translate(-50%, -50%) rotate(${angle}deg) translateY(-${tagRadius}px)`;
        }
    }

    if (smallScreen) {
        const tagHeight = document.querySelector('.arcTagDiv').offsetHeight;
        document.querySelector('.arcDiv').style.height = `${outerSize / 2 + tagHeight + 50}px`;
    }
    else {
        document.querySelector('.arcDiv').style.height = `${tagRadius + 70}px`;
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
        if (allArcTag[index].getAttribute('data-interest') === interestName) {
            allArcTag[index].classList.add('activeArc');
        }
        else {
            allArcTag[index].classList.remove('activeArc');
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
        avatar.style.animationDelay = `${index * 0.08}s`;

        const avatarImage = document.createElement('img');
        avatarImage.classList.add('avatarImage');
        avatarImage.src = PEOPLE_PHOTO[interest.people[index]] + PHOTO_SIZE;
        avatarImage.alt = '';
        avatar.appendChild(avatarImage);
        avatarDiv.appendChild(avatar);
    }

    const pilihInfo = document.querySelector('.pilihInfo');
    pilihInfo.classList.remove('changeInfo');
    setTimeout(() => {
        pilihInfo.classList.add('changeInfo');
    }, 10);

    moveDot();
}

startWebsite();
