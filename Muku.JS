let photoLink = document.getElementById('photoLink');
let photoTitle = document.getElementById('photoTitle');
let btn = document.getElementById('btn');
let result = document.getElementById('result');

btn.addEventListener('click', function () {

    if (photoLink.value === '' || photoTitle.value === '') {
        alert('Поле пустое');
        return;
    }

    result.innerHTML = `
        <img src="${photoLink.value}" alt="">
        <h2>${photoTitle.value}</h2>
    `;
});