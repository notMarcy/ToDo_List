import { getToDos } from './modules/requests.js'
import {
	fillToDos,
	createToDo,
	sortByDateF,
	sortByDoneF,
	sortByImportanceF,
} from './modules/functions.js'

export const URL = 'http://localhost:3000/TODOS'

export const getToDosFromServer = async () => {
	try {
		const todos = await getToDos(URL)
		console.log(todos)
		return todos
	} catch (error) {
		console.error('Ошибка получения данных: ', error)
	}
}

const startFunc = async () => {
	fillToDos(await getToDosFromServer())

	const newButton = document.querySelector('.new')
	const sortDateButton = document.querySelector('.sortByDate')
	const sortDoneButton = document.querySelector('.sortByDone')
	const sortImportanceButton = document.querySelector('.sortByImportance')

	newButton.addEventListener('click', createToDo)
	sortDateButton.addEventListener('click', sortByDateF)
	sortDoneButton.addEventListener('click', sortByDoneF)
	sortImportanceButton.addEventListener('click', sortByImportanceF)
}
startFunc()
