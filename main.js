const showbtn = document.querySelector(`.show-btn`)
const hidebtn = document.querySelector(`.hide-btn`)
const modalContainer = document.querySelector(`.modal-container`)


showbtn.addEventListener(`click`, () => {
    modalContainer.classList.remove(`hide`)
})
hidebtn.addEventListener(`click`, () => {
    modalContainer.classList.add(`hide`)
})
modalContainer.addEventListener(`click`, (e) => {
    if (e.target.classList == "modal-container") {
        modalContainer.classList.add(`hide`)
    }
})

const render = () =>{
    tbody.innerHTML =""
    userData.forEach((item,index)=>{
        tbody.innerHTML+=`
        <tr>
        <td>${index + 1}</td>
        <td>${item.username}</td>
        <td>${item.password}</td>
        <td><button> Delete<button/></td>

        `
    })
}


const tbody = document.querySelector(`tbody`)
const userData = [
    {
        username:`Malika`,
        password:123456
    }
]

const myForm = document.querySelector(`.my-form`)
myForm.addEventListener(`submit`, (a) => {
    a.preventDefault()
    const user = myForm.username.value
    const parol1 = myForm.Password1.value
    const parol2 = myForm.Password2.value
    console.log(user);
    
    if (parol1 === parol2) {
        const newuser = {
            username:user,
            password:parol1
        }
        userData.push(newuser)
        render()
         modalContainer.classList.add(`hide`)
    }
    else {
        alert("parol mos emas")
    }


})



render()



