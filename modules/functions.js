import {
	postToDo,
	patchToDo,
	deleteToDo as deleteToDoFromServer,
} from './requests.js'
import { URL, getToDosFromServer } from '../script.js'

export const fillToDos = arr => {
	const ul = document.querySelector('ul')
	ul.innerHTML = ''
	arr.forEach((el, i) => {
		ul.insertAdjacentHTML(
			`beforeend`,
			`
			<li id='${el.id}' class="priority${el.priority}">
				<div class="button checkDone ${el.done ? 'done' : ''}"></div>
				<div class="textCont">
					<div class="title title${el.id}">${el.title}</div>
					<div class="description description${el.id}">${el.description}</div>
					<div class="date">${el.date}</div>
				</div>
					<div class="button edit"></div>
					<div class="button delete"></div>
			</li>
			`
		)
	})
	const checkDoneButtons = document.querySelectorAll('.checkDone')
	const deleteButtons = document.querySelectorAll('.delete')
	const editButtons = document.querySelectorAll('.edit')
	checkDoneButtons.forEach(el =>
		el.addEventListener('click', () => {
			toggleDone(el)
		})
	)
	deleteButtons.forEach(el =>
		el.addEventListener('click', () => {
			deleteToDoF(el)
		})
	)
	editButtons.forEach(el =>
		el.addEventListener('click', () => {
			editToDo(el)
		})
	)
}

const toggleDone = el => {
	const id = el.parentElement.id
	const data = { done: !el.classList.contains('done') }
	el.classList.toggle('done')
	patchToDo(URL, id, data)
}
const deleteToDoF = async el => {
	const id = el.parentElement.id
	await deleteToDoFromServer(URL, id)
	fillToDos(await getToDosFromServer())
}
const editToDo = el => {
	const id = el.parentElement.id
	const titleBlock = document.querySelector(`.title${id}`)
	const descBlock = document.querySelector(`.description${id}`)

	if (titleBlock.children.length) return

	titleBlock.innerHTML = `<input type='text' class='titleInput${id}' name="title" value ='${titleBlock.innerText}'>`
	descBlock.innerHTML = `<input type='text' class='descInput${id}' name="title" value ='${descBlock.innerText}'>`

	const confirmButton = document.createElement('div')
	confirmButton.classList.add('save')
	confirmButton.innerText = 'Сохранить'
	el.parentElement.append(confirmButton)

	confirmButton.addEventListener('click', () => {
		const titleInput = document.querySelector(`.titleInput${id}`)
		const descInput = document.querySelector(`.descInput${id}`)
		if (titleInput.value.length && descInput.value.length) {
			titleBlock.innerText = titleInput.value
			descBlock.innerText = descInput.value
			confirmButton.remove()
			const data = {
				title: titleBlock.innerText,
				description: descBlock.innerText,
			}
			patchToDo(URL, id, data)
		} else alert('Поля не должны быть пустыми!')
	})
}
const saveNewToDo = async () => {
	const createToDo = document.querySelector('.createToDo')
	const titleInput = document.querySelector('.newTitle')
	const descInput = document.querySelector('.newDescription')
	const pr1 = document.querySelector('.pr1')
	const pr2 = document.querySelector('.pr2')
	const pr3 = document.querySelector('.pr3')
	let pr
	if (titleInput.value.length && descInput.value.length) {
		if (pr1.checked) pr = '1'
		if (pr2.checked) pr = '2'
		if (pr3.checked) pr = '3'
		const today = new Date()
		const date = `${today.getDate()}/${
			today.getMonth() + 1
		}/${today.getFullYear()}`
		const todo = {
			id: String(Math.floor(Math.random() * 9999 + 1)),
			title: titleInput.value,
			description: descInput.value,
			done: false,
			priority: pr,
			date: date,
		}
		await postToDo(URL, todo)
		createToDo.remove()
		fillToDos(await getToDosFromServer())
	} else alert('Поля не должны быть пустыми!')
}
export const createToDo = () => {
	const toDoBlock = document.createElement('div')
	toDoBlock.classList.add('createToDo')
	toDoBlock.innerHTML = `
		<input type='text' name='title' class='newTitle' placeholder="title">
		<textarea class='newDescription' placeholder="description"></textarea>
		<div class="pr">
		<input type='radio' name="priority" id='r1' class='pr1' checked="true">
		<label for='r1'>Очень важно</label>
		<input type='radio' name="priority" id='r2' class='pr2'>
		<label for='r2'>Важно</label>
		<input type='radio' name="priority" id='r3' class='pr3'>
		<label for='r3'>Неважно</label></div>`
	const saveButton = document.createElement('div')
	saveButton.innerText = 'Сохранить'
	toDoBlock.append(saveButton)
	saveButton.classList.add('saveButton')
	const container = document.querySelector('.container')
	container.append(toDoBlock)
	saveButton.addEventListener('click', saveNewToDo)
}

export const sortByDateF = async () => {
	let arr = await getToDosFromServer()
	arr.sort((el1, el2) => {
		const a = el1.date
		const b = el2.date
		if (a.slice(6, 10) != b.slice(6, 10))
			return +b.slice(6, 10) - +a.slice(6, 10)
		if (a.slice(3, 5) != b.slice(3, 5)) return +b.slice(3, 5) - +a.slice(3, 5)
		return +b.slice(0, 2) - +a.slice(0, 2)
	})
	fillToDos(arr)
}

export const sortByImportanceF = async () => {
	let arr = await getToDosFromServer()
	arr.sort((a, b) => +a.priority - +b.priority)
	fillToDos(arr)
}

export const sortByDoneF = async () => {
	let arr = await getToDosFromServer()
	arr.sort((a, b) => b.done - a.done)
	fillToDos(arr)
}
