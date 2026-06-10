export function loadContact (){
    const content = document.getElementById('content');
    content.innerHTML = '';

    const contactPage = document.createElement('div');
    contactPage.classList.add('contact-container')

    const h1 = document.createElement('h1');
    h1.textContent = 'Contact';

    const contactCard = document.createElement('div');
    contactCard.classList.add('contact-card');

    const adddress = document.createElement('h2')
    adddress.textContent = "Alije Izetbegovica 2"

    const phoneNumber = document.createElement('h2')
    phoneNumber.textContent = "033-235-754"


    contactPage.appendChild(h1);
    contactCard.appendChild(adddress);
    contactCard.appendChild(phoneNumber)
    contactPage.appendChild(contactCard)
    content.appendChild(contactPage)
    

}