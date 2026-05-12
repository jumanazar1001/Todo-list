// Kerakli Html taglarga ulanish

const form = document.querySelector('.content_form')
const input = document.querySelector('.form_input')
const todolist = document.querySelector('.todo_list')

form.addEventListener('submit', function (e) {
    e.preventDefault()

    // Проверка на пустой input
    if (!input.value.trim()) {
        return
    }

    // Создаём блок todo
    const list_item = document.createElement('div')
    list_item.classList.add('list_item')

    list_item.innerHTML = `
        <div class="list_info">
            <input type="checkbox" class="checkbox">
            <p class="todo">${input.value.trim()}</p>
        </div>

        <button class="remove_btn">
            <img src="./img/trash.svg" width="20" height="20" alt="">
        </button>
    `

    // Добавляем в список
    todolist.appendChild(list_item)

    // Кнопка удаления
    const removeBtn = list_item.querySelector('.remove_btn')

    removeBtn.addEventListener('click', function () {
        list_item.remove()
    })
    const checkbox = list_item.querySelector('.checkbox')
    const todoText = list_item.querySelector('.todo')

    checkbox.addEventListener('change', function () {
        todoText.classList.toggle('done')
    })

    // Очистка input
    input.value = ''
})


