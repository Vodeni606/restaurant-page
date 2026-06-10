import pastaImg from './assets/pasta.jpg'
import steakImg from './assets/steak.jpg'
import saladImg from './assets/salad.jpg'



export function loadMenu() {
    const content = document.getElementById('content')
    content.innerHTML = '';

    const h1 = document.createElement('h1');
    h1.textContent = 'Menu'

    const div = document.createElement('div');
    div.classList.add('menu-page');
    
    const menus = document.createElement('div');
    menus.classList.add('menu-container')

    const menuItems = [
        {name: 'Pasta', description: 'Delicous homeade pasta', price: "$12", img: pastaImg},
        {name: 'Steak', description: 'Grilled to perfection', price: "$25", img: steakImg},
        {name: 'Salad', description: 'Fresh garden Salad', price: "$8", img: saladImg},

    ];

    menuItems.forEach(item=>{
        const menuCard = document.createElement('div');
        menuCard.classList.add('menu-card');

        const h2 = document.createElement('h2');
        h2.textContent = item.name;

        const p = document.createElement ('p');
        p.textContent = item.description;

        const price = document.createElement ('p');
        price.textContent = item.price

        const img = document.createElement ('img');
        img.src = item.img;
        img.alt = item.name;

        menuCard.appendChild(img);
        menuCard.appendChild(h2)
        menuCard.appendChild(p)
        menuCard.appendChild(price)
        menus.appendChild(menuCard)
    })

    
    div.appendChild(h1)
    div.appendChild(menus)
    content.appendChild(div);

}