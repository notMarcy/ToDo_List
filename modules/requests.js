export const getToDos = url => {
	return new Promise((res, rej) =>
		fetch(url)
			.then(resp => resp.json())
			.then(data => res(data))
			.catch(error => rej(error))
	)
}

export const postToDo = (url, data) => {
	return new Promise((res, rej) =>
		fetch(url, {
			method: 'POST',
			body: JSON.stringify(data),
			headers: { 'Content-type': 'application/json; charset=UTF-8' },
		})
			.then(resp => resp.json())
			.then(data => res(data))
			.catch(error => rej(error))
	)
}

export const patchToDo = (url, id, data) => {
	return new Promise((res, rej) =>
		fetch(`${url}/${id}`, {
			method: 'PATCH',
			body: JSON.stringify(data),
			headers: { 'Content-type': 'application/json; charset=UTF-8' },
		})
			.then(resp => resp.json())
			.then(data => res(data))
			.catch(error => rej(error))
	)
}
export const deleteToDo = (url, id) => {
	return new Promise((res, rej) =>
		fetch(`${url}/${id}`, {
			method: 'DELETE',
		})
			.then(resp => resp.json())
			.then(data => res(data))
			.catch(error => rej(error))
	)
}
