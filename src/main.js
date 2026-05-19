import Swal from 'sweetalert2'
const button = document.querySelector('#button')
const title = document.querySelector('#title')
const subtitle = document.querySelector('#subtitle')
const alertButton = document.querySelector('#alert')
const form = document.querySelector('#form')
const inputname = document.querySelector('#name')

form.style.display = 'none'

button.addEventListener('click', () => {
    alert('Haz presionado el boton')
    title.textContent = 'Has presionado el boton'
    title.style.color = 'red'
    subtitle.textContent = 'Hoy si con todo en la DOM de JS'
    subtitle.style.color = 'blue'
    subtitle.style.fontSize = '20px'
  })
alertButton.addEventListener('click', () => {
    // alert('Haz presionado el boton de alerta')
    form.style.display = 'block'
    
  })
form.addEventListener('submit', (event) => {
  event.preventDefault()
  // alert(`Hola ${inputname.value}, te has registrado exitosamente`)
  const name = inputname.value
  // alert('Hola '+ name + ', te has registrado exitosamente')
  Swal.fire({
  title: 'Operacion exitosa',
  text: 'Hola ' + name + ', te has registrado exitosamente',
  icon: 'success',
  confirmButtonText: 'Cool'
  })
})