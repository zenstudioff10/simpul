const REVEAL_OFFSET = 80;
const NAV_OFFSET = 40;
const FALL_COLUMN = 6;
const FALL_ROUND = 2;
const FALL_SHIFT = 3;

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
    ['DS', 'Dimas Saputra', 'Manajer bank', 'Jakarta', '0812 3345 1100', 'golf', 'paperCard'],
    ['RA', 'Rina Anggraini', 'Dokter gigi', 'Jakarta', '0813 2210 4477', 'liburan', 'blueCard'],
    ['MK', 'Michael Kurniawan', 'Pemilik showroom mobil', 'Surabaya', '0811 3030 5521', 'pemilik usaha', 'paperCard'],
    ['YT', 'Yuliana Tan', 'Pemilik agen travel', 'Bandung', '0822 1100 9087', 'liburan', 'inkCard'],
    ['BW', 'Bagus Wicaksono', 'Chef dan pemilik resto', 'Yogyakarta', '0857 4412 3001', 'kuliner', 'paperCard'],
    ['LH', 'Lestari Hapsari', 'Agen properti', 'Tangerang', '0878 6650 2234', 'properti', 'redCard'],
    ['HG', 'Hendra Gunawan', 'Direktur pabrik garmen', 'Bandung', '0812 9090 1212', 'liburan', 'paperCard'],
    ['SM', 'Sinta Maharani', 'Food blogger', 'Jakarta', '0819 4545 7788', 'kuliner', 'blueCard'],
    ['AW', 'Andreas Wijaya', 'Pemilik klinik fisioterapi', 'Semarang', '0815 7788 3321', 'kesehatan', 'paperCard'],
    ['FN', 'Fajar Nugroho', 'Developer perumahan', 'Malang', '0813 1122 6655', 'properti', 'inkCard'],
];

function startWebsite() {
    const allScrollButton = document.querySelectorAll('[data-target]');
    for (let index = 0; index < allScrollButton.length; index++) {
        allScrollButton[index].addEventListener('click', scrollToSection);
    }

    document.querySelector('.menuButton').addEventListener('click', toggleMenu);
    window.addEventListener('scroll', revealOnScroll);
    window.addEventListener('scroll', shadeNav);

    makeFall();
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
            for (let i = 0; i < fallPeople.length; i++) {
                fallTrack.appendChild(makeFallCard(fallPeople[(i + index * FALL_SHIFT) % fallPeople.length]));
            }
        }

        fallColumn.appendChild(fallTrack);
        fallDiv.appendChild(fallColumn);
    }
}

function makeFallCard(person) {
    const fallCard = document.createElement('div');
    const cardTop = document.createElement('div');
    const fallPhoto = document.createElement('img');
    const fallTag = document.createElement('span');
    const fallName = document.createElement('div');
    const fallJob = document.createElement('div');
    const cardBottom = document.createElement('div');
    const fallPhone = document.createElement('span');
    const fallCity = document.createElement('span');

    fallCard.classList.add('fallCard');
    fallCard.classList.add(person[6]);
    cardTop.classList.add('cardTop');
    fallPhoto.classList.add('fallPhoto');
    fallPhoto.src = PEOPLE_PHOTO[person[0]] + PHOTO_SIZE;
    fallPhoto.alt = '';
    fallTag.classList.add('fallTag');
    fallTag.textContent = person[5];
    fallName.classList.add('fallName');
    fallName.textContent = person[1];
    fallJob.classList.add('fallJob');
    fallJob.textContent = person[2];
    cardBottom.classList.add('cardBottom');
    fallPhone.textContent = person[4];
    fallCity.textContent = person[3];

    cardTop.appendChild(fallPhoto);
    cardTop.appendChild(fallTag);
    cardBottom.appendChild(fallPhone);
    cardBottom.appendChild(fallCity);
    fallCard.appendChild(cardTop);
    fallCard.appendChild(fallName);
    fallCard.appendChild(fallJob);
    fallCard.appendChild(cardBottom);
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

startWebsite();
