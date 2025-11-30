const list = document.getElementById('todo-list')
const itemCountSpan = document.getElementById('item-count')
const uncheckedCountSpan = document.getElementById('unchecked-count')
// Локальне зберігання
// Завантаження збережених тодо
function loadTodos() {
  const saved = localStorage.getItem("todos")
  return saved ? JSON.parse(saved) : []
}
// Збереження todo в LocalStorage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos))
}
// Дані списку
let todos = loadTodos()
// Генератор унікальних id
function getId() {
  return todos.length ? Math.max(...todos.map(t => t.id)) + 1 : 1
}
// Функції тодо
// Додавання нового тодо
function newTodo() {
  const text = prompt("Введіть назву нової справи:")
  if (!text) return
  const todo = {
    id: getId(),
    text,
    done: false
  }
  todos.push(todo)
  saveTodos()
  render(todos)
  updateCounter()
}
// Генерація HTML для одного елемента
function renderTodo(todo) {
  return `
    <li class="list-group-item">
      <input 
        type="checkbox" 
        class="form-check-input me-2" 
        id="${todo.id}" 
        ${todo.done ? "checked" : ""}
        onclick="checkTodo(${todo.id})"
      />
      <label for="${todo.id}">
        <span class="${todo.done ? "text-success text-decoration-line-through" : ""}">
          ${todo.text}
        </span>
      </label>
      <button 
        class="btn btn-danger btn-sm float-end"
        onclick="deleteTodo(${todo.id})"
      >
        delete
      </button>
    </li>
  `
}
// Рендер всього списку
function render(todos) {
  list.innerHTML = todos.map(renderTodo).join("")
}
// Оновлення лічильників
function updateCounter() {
  itemCountSpan.textContent = todos.length
  uncheckedCountSpan.textContent = todos.filter(t => !t.done).length
}
// Видалення тодо
function deleteTodo(id) {
  todos = todos.filter(t => t.id !== id)
  saveTodos()
  render(todos)
  updateCounter()
}
// Перемикає стан виконання
function checkTodo(id) {
  const todo = todos.find(t => t.id === id)
  todo.done = !todo.done
  saveTodos()
  render(todos)
  updateCounter()
}
// Стартовий рендер
render(todos)
updateCounter()
